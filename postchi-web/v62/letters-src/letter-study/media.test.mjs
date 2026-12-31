import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createStudy} from './model.mjs';
import {exhibition} from './receipt.mjs';
import {printForm,lakeExamples} from './samples.mjs';
const midnight=Date.parse('2027-01-01T00:00:00+09:00');
const id='lake';
function fixture(){
 let now=midnight-1;
 const db=createStudy(()=>now),api=exhibition(db);
 function send(name,slot,from=0){
  const p=db.draft(from,{to:1-from,slot,art:'later',title:'湖',body:'星',note:''});
  db.approve(from,p);
  return db.commit(from,name,p).ok;
 }
 assert.ok(send(id,'A'));db.deliver(0,id);
 const get=()=>api.get(1,id);
 const late=()=>{for(const e of ['arrive','attach'])db.picture(0,id,e,db.version())};
 return {db,api,get,late,send,newYear:()=>{now=midnight}};
}
test('only exact fixture + explicit choice; free text and notes never disappear',()=>{
 assert.deepEqual(lakeExamples.map(([,,body])=>printForm({body,art:'now'})),Array.from('HABCDEFGI'));
 for(const [form,,body] of lakeExamples){
   const letter={body,art:'now'};
   assert.equal(printForm({...letter,art:'none'}),null);
   assert.equal(printForm({...letter,art:'later'}),'H');
   assert.equal(printForm({...letter,note:'  わたしの一言。'}),'DEF'.includes(form)?form:'H');
   assert.equal(printForm({...letter,body:body+' '}),'H');
 }
 assert.equal(printForm({body:'  <ticket> ',art:'sticker'}),null);
});
test('duplicate callbacks during review and after refusal cannot reveal art',()=>{
 const {api,db,late,get}=fixture();
 for(const event of ['arrive','arrive','fail'])db.picture(0,id,event,db.version());
 assert.equal(db.feed(0)[0].picture,'preview');
 assert.equal(get().picture,'none');assert.equal(get().late,false);
 db.picture(0,id,'skip',db.version());late();
 assert.equal(api.get(1,id).work,null);
});
test('PETDEV-94 body → late → reread → actual art, or art first',()=>{
 for(const read of [true,false]){
  const {db,api,get,late}=fixture();
  if(read)api.readBody(1,id);
  assert.equal(get().work,null);
  late();assert.equal(get().artUnseen,true);
  if(read)for(let i=0;i<5;i++)api.readBody(1,id);
  const m=get();assert.equal(m.artUnseen,true);
  assert.equal(api.see(1,m.work),true);
  for(let i=0;i<5;i++){late();db.deliver(0,id)}
  assert.equal(api,exhibition(db));
  assert.deepEqual(get(),{...m,artUnseen:false,unread:!read});
 }
});
test('wrong viewer, unrelated db, made-up target, obsolete version and wrong id',()=>{
 const {api,get,db,late}=fixture();late();
 const t=get().work,copy=fixture();copy.late();
 assert.equal(api.get(0,id),null);
 for(const bad of [undefined,null,copy.get().work,{...t},{...t,memoryId:'other'}])assert.equal(api.see(1,bad),false);
 assert.equal(api.see(0,t),false);
 const event=(name,v)=>api.redeliver(0,id,name,v,db.version());
 assert.equal(event('lake-art',2),true);
 assert.equal(api.see(1,t),false);
 const second=get().work;
 assert.equal(event('lake-proof',2),false);
 assert.equal(event('lake-proof',4),true);
 assert.equal(event('lake-art',3),false);
 assert.equal(event('lake-proof',4),true);
 assert.equal(api.see(1,second),false);
 assert.equal(get().artUnseen,true);
 assert.equal(api.see(1,get().work),true);
 assert.equal(event('lake-proof',4),true);assert.equal(get().artUnseen,false);
 assert.equal(event('lake-proof',5),true);assert.equal(get().artUnseen,true);
});
test('multiple receipts, directions and late artworks have independent state',()=>{
 const {api,get,db,late,send}=fixture();late();
 for(const [from,name] of [[0,'b'],[1,'c']]){
  send(name,'D',from);db.deliver(from,name);
  for(const e of ['arrive','attach'])db.picture(from,name,e,db.version());
  assert.equal(api.get(1-from,name).artUnseen,true);
 }
 api.see(1,get().work);
 assert.equal(api.get(1,'b').artUnseen,true);
 assert.equal(api.get(0,'c').artUnseen,true);
 assert.equal(api.see(1,api.get(0,'c').work),false);
 assert.equal(api.get(0,'c').unread,true);
});
test('JST rollover, three slots, duplicate bursts, replies and read-only annual adapter',()=>{
 const {api,get,db,late,send,newYear}=fixture();
 send('b','C');send('c','D');assert.equal(send('four','A'),false);
 newYear();assert.equal(db.remaining(0).length,3);send('jan','A');db.deliver(0,'jan');
 for(let i=0;i<80;i++){
  db.act(1,id,'heart',true,'h',db.version());db.act(1,id,'reply','うん','r',db.version());
  db.act(0,id,'note','追記','n',db.version());db.deliver(0,id);late();
 }
 const before=get();
 for(let i=0;i<30;i++){
  const [dec]=api.entries(1,'2026'),[jan]=api.entries(1,2027);
  assert.equal(jan.id,'jan');assert.equal(dec.id,id);assert.equal(dec.date,'2026-12-31');
  const r=dec;
  assert.deepEqual([r.slot,r.replies.length,r.hearts,r.notes.length,r.unread,r.artUnseen],['A',1,1,1,true,true]);
  assert.equal(dec.late,true);
 }
 assert.equal(db.feed(1).length,2);assert.deepEqual(get(),before);
 assert.equal(db.remaining(0,'2026-12-31').length,0);assert.equal(db.remaining(0).length,2);
});
test('review and skip never expose pending samples, stale grants fail closed',()=>{
 for(const who of [0,1])for(const value of ['off','unknown','restricted','revoked']){
  const {api,get,db,late}=fixture();
  db.picture(0,id,'arrive',db.version());assert.equal(get().work,null);
  assert.equal(api.redeliver(0,id,'lake-art',2,db.version()),false);
  late();const t=get().work;
  db.configure(who,'share',value);
  assert.equal(api.see(1,t),false);assert.equal(get(),null);assert.deepEqual(api.entries(1,2026),[]);
  db.configure(who,'share','on');assert.equal(api.see(1,t),false);
  if(value!=='revoked')assert.equal(get().artUnseen,true);else assert.equal(get(),null);
 }
 const {db,late,get}=fixture();
 for(const e of ['arrive','skip'])db.picture(0,id,e,db.version());
 late();assert.equal(get().work,null);
});

import {watchExposure} from './exposure.mjs';
test('PAUSE: hidden, cancellation, quick swaps and frame stalls cannot accumulate dwell',()=>{
 const events=new Map();
 let fn,visible=true,seen=0;
 globalThis.window={addEventListener:(e,f)=>events.set(e,f),removeEventListener:e=>events.delete(e)};
 globalThis.requestAnimationFrame=f=>{fn=f;return 1};
 globalThis.cancelAnimationFrame=()=>{fn=null};
 try{
  const mount=()=>watchExposure(()=>visible,()=>seen++);
  const ticks=(t,n)=>{for(let i=0;i<n;i++)fn(t+i*100)};
  const stop=mount();ticks(0,6);events.get('visibilitychange')();ticks(600,6);
  visible=false;ticks(1200,1);visible=true;ticks(1300,6);
  ticks(2600,6);events.get('pointercancel')();ticks(3200,6);
  stop();assert.equal(fn,null);assert.equal(events.size,0);assert.equal(seen,0);
  const {api,get,late,db}=fixture();late();
  const t=get().work;
  watchExposure(()=>api.matches(t)?true:null,()=>api.see(1,t));
  ticks(4000,7);
  api.redeliver(0,id,'lake-proof',2,db.version());ticks(4700,1);
  assert.equal(get().artUnseen,true);assert.equal(fn,null);
  mount();ticks(5000,8);assert.equal(seen,1);assert.equal(fn,null);
 } finally{
  delete globalThis.requestAnimationFrame;delete globalThis.cancelAnimationFrame;delete globalThis.window;
 }
});

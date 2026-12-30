import assert from 'node:assert/strict';
import {dateJST,createStudy} from './model.mjs';
import {test} from 'node:test';
const midnight=Date.parse('2027-01-01T00:00:00+09:00');
const ex={title:'紙飛行機',body:'紙を折ったよ',note:'　ひとこと✈️\n。 ',art:'later',slot:'A',to:1};
const study=()=>createStudy(()=>midnight-1);
function prepare(db,data=ex){
 const p=db.draft(0,data); assert.equal(db.approve(0,p),true);return p;
}
function sent(){
 const db=study(),p=prepare(db);db.commit(0,'first',p);db.deliver(0,'first');return db;
}
test('confirmation and editing never issue receipts',()=>{
 const db=study(),p=db.draft(0,ex);
 assert.equal(db.commit(0,'a',p).reason,'review');
 db.approve(0,p);assert.deepEqual(db.feed(0),[]);
 for(const diff of [{body:'a'},{note:'b'},{art:'now'},{title:'c'},{slot:'D'}])
  assert.equal(db.commit(0,'b',db.draft(0,{...ex,...diff})).ok,false);
 assert.equal(db.draft(0,{...ex,to:0}).ok,false);
 assert.equal(db.draft(0,{...ex,to:10}).ok,false);
 assert.equal(db.commit(1,'a',p).ok,false);
 assert.equal(db.remaining(0).length,3);
});
test('manual and auto bypass only review, not permission',()=>{
 for(const m of ['manual','auto']){
  const db=study();db.configure(0,'mode',m);
  const p=db.draft(0,{...ex,note:'  '});
  assert.equal(db.commit(0,'one',p).ok,true);assert.equal(db.feed(0)[0].note,'');
  db.configure(1,'share','off');assert.equal(db.deliver(0,'one').ok,false);
 }
});
test('different revisions and subjects cannot recover older content',()=>{
 const db=study(),p=prepare(db);db.configure(1,'mode','auto');
 assert.equal(db.commit(0,'one',p).ok,false);
 assert.equal(db.commit(0,'one',{...p}).ok,false);
 assert.equal(db.draft(0,{...ex,body:' '}).ok,false);
 assert.equal(db.remaining(0).length,3);
});
test('three per sender, month rollover JST and retry across year',()=>{
 let now=midnight-1;const db=createStudy(()=>now);
 assert.equal(dateJST(now),'2026-12-31');
 for(const slot of ['A','C','D']){
  const p=prepare(db,{...ex,slot});assert.equal(db.commit(0,slot,p).ok,true);
  assert.equal(db.commit(0,slot,p).ok,true);
 }
 assert.equal(db.remaining(0).length,0);assert.equal(db.remaining(1).length,3);
 assert.equal(db.commit(0,'four',prepare(db)).ok,false);
 assert.equal(db.commit(0,'A',prepare(db)).reason,'conflict');
 now++;assert.equal(db.today(),'2027-01-01');db.deliver(0,'A');db.deliver(0,'A');
 assert.equal(db.feed(1).length,1);assert.equal(db.feed(1)[0].date,'2026-12-31');
 assert.equal(db.remaining(0).length,3);assert.equal(db.remaining(1).length,3);
});
test('two pending confirmations compete for the last stamp',async()=>{
 const db=study();
 for(const slot of ['A','C'])db.commit(0,slot,prepare(db,{...ex,slot}));
 const intents=[1,2].map(n=>prepare(db,{...ex,slot:'D',body:'紙'+n}));
 const results=await Promise.all(intents.map(async (p,i)=>db.commit(0,'x'+i,p)));
 assert.equal(results.filter(x=>x.ok).length,1);assert.equal(db.feed(0).length,3);
});
test('failed attempts, duplicates, cancel, late receipt and distinct reader',()=>{
 const db=study();db.commit(0,'a',prepare(db));db.deliver(0,'a',true);
 assert.deepEqual(db.feed(1),[]);assert.equal(db.read(1,'a').ok,false);
 db.deliver(0,'a');db.deliver(0,'a');db.deliver(0,'a',true);
 assert.equal(db.feed(1).length,1);assert.equal(db.feed(1)[0].unread,true);
 assert.equal(db.feed(1)[0].note,ex.note);assert.equal(db.read(0,'a').ok,false);
 assert.equal(db.feed(1)[0].unread,true);db.read(1,'a');db.read(1,'a');
 assert.equal(db.feed(1)[0].unread,false);
 db.commit(0,'b',prepare(db,{...ex,slot:'C'}));db.cancel(0,'b');
 assert.equal(db.deliver(0,'b').ok,false);assert.equal(db.feed(1).length,1);
 assert.equal(db.remaining(0).length,1);
});
test('reaction idempotency, late image retry, no re-notification',()=>{
 const db=sent(),v=db.version();db.read(1,'first');
 for(let i=0;i<3;i++){
  db.act(1,'first','reply','お返事','1',v);
  db.act(0,'first','note','追伸','2',v);
  db.act(1,'first','heart',true,'3',v);
 }
 db.picture(0,'first','fail',v);assert.equal(db.feed(1)[0].picture,'none');
 db.picture(0,'first','arrive',v);assert.equal(db.feed(1)[0].picture,'none');
 assert.equal(db.picture(1,'first','attach',v).ok,false);
 db.picture(0,'first','attach',v);db.picture(0,'first','arrive',v);
 const [m]=db.feed(1); assert.deepEqual([m.replies.length,m.notes.length,m.hearts,m.picture,m.unread],[1,1,1,'visible',false]);
 db.act(1,'first','heart',false,'4',v);db.act(1,'first','heart',true,'3',v);
 assert.equal(db.feed(1)[0].hearts,0);
 assert.equal(db.remaining(0).length,2);assert.equal(db.remaining(1).length,3);
});
test('art choice and automatic mode respect the same letter',()=>{
 const db=sent(),v=db.version();db.picture(0,'first','arrive',v);
 db.picture(0,'first','skip',v);db.picture(0,'first','arrive',v);
 assert.equal(db.feed(1)[0].picture,'none');
 const other=sent();other.configure(0,'mode','auto');
 other.picture(0,'first','arrive',other.version());
 assert.equal(other.feed(1)[0].picture,'visible');
});
for(const state of ['off','unknown','restricted','revoked','bad'])
 test('block at origin or destination: '+state,()=>{
  for(const who of [0,1]){
   const db=sent(),v=db.version(),p=prepare(db,{...ex,slot:'D'});
   db.picture(0,'first','arrive',v);db.configure(who,'share',state);
   assert.equal(db.draft(0,ex).ok,false);assert.equal(db.commit(0,'b',p).ok,false);
   assert.equal(db.deliver(0,'first').ok,false);assert.equal(db.read(1,'first').ok,false);
   assert.equal(db.act(1,'first','reply','hi','o',v).ok,false);
   assert.equal(db.picture(0,'first','attach',v).ok,false);
   for(const w of [0,1])assert.deepEqual(db.feed(w),[]);
   db.configure(who,'share','on');
   assert.equal(db.picture(0,'first','attach',v).ok,false);
   assert.equal(db.commit(0,'b',p).ok,false);
   if(state==='revoked')for(const w of [0,1])assert.deepEqual(db.feed(w),[]);
   assert.equal(db.remaining(0).length,2);
  }
 });

// Fictional, in-memory simulator. No transport, account, storage or real authority.
const tokyo = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'});
export const dateJST = instant => tokyo.format(instant);
export const people = ['Nebula','モコ'];
const valid = who => Number.isInteger(who) && who>=0 && who<people.length;
const deny = reason => ({ok:false, reason});
const success = id => ({ok:true,id});
const text = x => typeof x==='string' && !!x.trim();
export function createStudy(clock=Date.now) {
  const prefs = people.map(()=>({mode:'review',share:'on',rev:0,epoch:0}));
  const letters = new Map(), spent = new Map(), receipts = new Map();
  const key = (id,to) => id+':'+to;
  const today = () => dateJST(clock());
  const slots = ['A','C','D'];
  const remaining = (who,date=today()) => slots.filter(s=>!spent.has([who,date.slice(0,7),s].join('/')));
  const allowed = (from,to) => valid(from)&&valid(to)&&from!==to &&
    [from,to].every(w=>prefs[w].share==='on');
  const active = m => !!m && allowed(m.from,m.to) &&
    m.epochs.every((v,i)=>v===prefs[i].epoch);
  const owner = (m,who)=>active(m) && m.from===who;
  const viewable = (m,who)=>active(m) && (who===m.from || (who===m.to && receipts.has(key(m.id,who))));
  const version = ()=>prefs.map(p=>p.rev).join('.');
  const settings = who => ({...prefs[who]});
  function configure(who,field,value) {
    if(!valid(who))return deny('identity');
    const p=prefs[who];
    if(field==='mode' && ['manual','review','auto'].includes(value))p.mode=value;
    else if(field==='share'){
      p.share=['on','off','unknown','restricted','revoked'].includes(value)?value:'unknown';
      // A revoked grant never revives, even when a new one is given.
      if(p.share==='revoked')p.epoch++;
    } else return deny('invalid');
    p.rev++;
    return success(who);
  }
  function prepare(who,data) {
    if(!allowed(who,data.to))return deny('blocked');
    if(!text(data.title)||!text(data.body)||typeof data.note!=='string'||
       !slots.includes(data.slot)||!['none','now','later'].includes(data.art))return deny('input');
    const {to,title,body,note,art,slot}=data;
    return Object.freeze({ok:true,from:who,to,title,body,note:note.trim()?note:'',art,slot,
      rev:version(),mode:prefs[who].mode});
  }
  // A sheet's confirmation belongs to its exact immutable preview object.
  const approved=new WeakSet(), issued=new WeakSet();
  function draft(who,data){const p=prepare(who,data);if(p.ok)issued.add(p);return p}
  function approve(who,p){
    if(!issued.has(p)||p.from!==who||p.rev!==version()||!allowed(who,p.to))return false;
    approved.add(p);return true;
  }
  function commit(who,id,p) {
    if(!issued.has(p)||p.from!==who||!text(id)||!allowed(who,p.to))return deny('blocked');
    if(version()!==p.rev || (prefs[who].mode==='review'&&!approved.has(p)))return deny('review');
    // Only a repeat of this exact intent can reuse the result.
    if(letters.has(id))return letters.get(id).intent===p?success(id):deny('conflict');
    const date=today();
    if(!remaining(who,date).includes(p.slot))return deny('spent');
    const entry={...p,id,date,intent:p,epochs:prefs.map(x=>x.epoch),notes:[],replies:[],
      hearts:new Set(),actions:new Set(),status:'queued',picture:p.art==='now'?'visible':p.art==='later'?'waiting':'none'};
    // Single synchronous commit; transport retries never call this debit again.
    spent.set([who,date.slice(0,7),p.slot].join('/'),id);
    letters.set(id,entry);
    return success(id);
  }
  function deliver(who,id,fail=false){
    const m=letters.get(id);
    if(!owner(m,who)||m.status==='cancelled')return deny('blocked');
    const k=key(id,m.to);
    if(receipts.has(k))return success(id);
    if(fail){m.status='failed';return deny('offline')}
    receipts.set(k,{received:clock(),read:null});
    m.status='received';return success(id);
  }
  function cancel(who,id){
    const m=letters.get(id);
    if(!owner(m,who)||m.status==='received')return deny('blocked');
    m.status='cancelled';return success(id);
  }
  function read(who,id){
    const m=letters.get(id),r=receipts.get(key(id,who));
    if(!r||!viewable(m,who)||m.to!==who)return deny('blocked');
    r.read??=clock();return success(id);
  }
  function act(who,id,type,value,action,rev){
    const m=letters.get(id);
    if(!viewable(m,who)||m.status!=='received'||rev!==version()||!text(action))return deny('blocked');
    const k=[who,type,action].join('/');
    if(m.actions.has(k))return success(id);
    if(type==='heart' && who===m.to && typeof value==='boolean'){
      if(value)m.hearts.add(who);else m.hearts.delete(who);
    }else if((type==='note'?who===m.from:type==='reply'&&who===m.to)&&text(value)){
      (type==='note'?m.notes:m.replies).push({who,body:value,date:today()});
    }else return deny('invalid');
    m.actions.add(k);return success(id);
  }
  // Late artwork is a fixed sample selected when writing. Review is per owner setting.
  function picture(who,id,event,rev){
    const m=letters.get(id);
    if(!owner(m,who)||m.status!=='received'||m.art!=='later'||rev!==version())return deny('blocked');
    if(['visible','skipped'].includes(m.picture))return success(id);
    if(m.picture==='preview' && ['arrive','fail'].includes(event))return success(id);
    if(event==='fail')m.picture='failed';
    else if(event==='arrive')m.picture=prefs[who].mode==='review'?'preview':'visible';
    else if(m.picture==='preview'&&(event==='attach'||event==='skip'))m.picture=event==='attach'?'visible':'skipped';
    else return deny('invalid');
    return success(id);
  }
  function feed(who){
    return [...letters.values()].filter(m=>viewable(m,who)&&m.status!=='cancelled').reverse().map(m=>{
      const mine=m.from===who,r=receipts.get(key(m.id,who));
      const {id,from,to,date,title,body,note,slot,status}=m;
      return {id,from,to,date,title,body,note,slot,status,mine,unread:!!r&&r.read===null,
        hearts:m.hearts.size,liked:m.hearts.has(who),notes:m.notes.map(x=>({...x})),replies:m.replies.map(x=>({...x})),
        late:m.picture==='visible'&&m.art==='later',
        picture:mine||m.picture==='visible'?m.picture:'none'};
    });
  }
  return {today,settings,configure,version,remaining,allowed,draft,approve,commit,deliver,cancel,read,act,picture,feed};
}

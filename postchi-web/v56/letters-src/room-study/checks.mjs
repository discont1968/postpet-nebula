import assert from 'node:assert/strict';
import {save,load,KEY,change,check,fresh,geometry,conflict,clone} from './model.js';
const original=fresh(),data=new Map([['points','1200'],['foreign','preserve']]);
const store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
assert.deepEqual(load(store),original);
let count=0;
for(const i of [0,1,2,3,8,9])for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 const n=change(original,i,j,k);assert.equal(check(n,true),'');assert.equal(n.placements[j].id,i);
 const m=geometry(i,j,k),nxt=geometry(i,j,(k+1)%4);assert.equal(m.width,nxt.depth);
 assert.equal(m.front[0]+nxt.front[1],0);assert.equal(m.front[1]-nxt.front[0],0);
 count++
}
assert.deepEqual(original,fresh());
for(const id of [-1,10,42,'door','post','album','pc'])assert.throws(()=>change(original,id,0));
for(const j of [-2,4,1.2,Infinity])assert.throws(()=>change(original,0,j));
for(const [x,z,reason] of [[-.1,8,'壁'],[9.5,1,'ドア'],[11.25,11.25,'ポスト'],[1.38,10.5,'思い出'],[.91,1.6,'アルバム'],[3.1,1,'通信デスク'],[10,6,'通路'],[6,6,'中央']]){
 assert.match(conflict({x,z,width:1,depth:1}),new RegExp(reason))
}
assert.match(conflict(geometry(0,0,0),[[1,4,2,2,'item']]),/item/);
assert.ok(check({...original,owned:[0,1]}));
assert.ok(check({...original,placements:Array(4).fill({id:1,turn:0})}));
const trial=change(original,2,1);
assert.throws(()=>save(store,false,original,trial,2));
assert.throws(()=>save(store,true,original,trial));
assert.throws(()=>save(store,true,original,trial,4));
assert.throws(()=>save({...store,setItem(){throw Error('full')}},true,original,trial,2));
assert.equal(data.size,2);
const purchased=save(store,true,original,trial,2);
assert.deepEqual(purchased,load(store));assert.throws(()=>save(store,true,original,trial,2));
assert.throws(()=>save(store,true,purchased,purchased,2));
const back=save(store,true,purchased,change(purchased,2,-1));
assert.ok(back.owned.includes(2)&&!back.placements[1]);
assert.deepEqual(save(store,true,back,change(back,4),4).wall,4);
const before=clone(load(store));store.setItem(KEY,'{}');assert.throws(()=>load(store));
assert.throws(()=>save(store,true,before,before));
assert.equal(data.get('points'),'1200');assert.equal(data.get('foreign'),'preserve');
console.log('PASS',count,'combinations + protection, identity, storage failure, restore, revision, entitlement, purchase isolation');

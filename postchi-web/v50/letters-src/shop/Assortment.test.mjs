import test from 'node:test';
import assert from 'node:assert/strict';
import {assortment} from './Assortment.js';
const offer={model:'AC-22',rare:true,priceBand:'high'};
test('19 display-only charms and three unchanged chain parts use distinct labels',()=>{
 const groups=assortment();
 assert.deepEqual(groups.map(g=>g.items.length),[19,3]);
 assert.deepEqual(groups[1].items.map(it=>it.type),['chain','connector','connector']);
 assert.equal(new Set(groups.flatMap(g=>g.items.map(it=>it.no))).size,22);
 assert.deepEqual(groups[0].items.map(it=>it.no),Array.from({length:19},(_,i)=>String(i+10)));
 assert.deepEqual(groups[1].items.map(it=>it.no),['04','05','06']);
 assert.equal(groups[0].items[12].en,'Pixel Bolt');
 assert.equal(groups[0].items[17].en,'Nebula Tail');
 assert.ok(groups[0].items.every(it=>it.x>0&&it.x<1&&it.y>0&&it.y<1&&!it.chain&&it.type==='charm'));
 assert.ok(!groups.some(g=>g.feature));
 assert.ok(groups.every(g=>g.items.every(it=>!('price' in it)&&!('owned' in it)&&!('rare' in it)&&!('priceBand' in it))));
});
test('a showcase requires explicit rare and high flags and a matching model',()=>{
 for(const config of [null,{},{...offer,model:'AC-03'}, {...offer,priceBand:'regular'}, {...offer,rare:false}, {...offer,model:'AC-92'}, {...offer,rare:1}]){
  assert.equal(assortment(config).filter(g=>g.feature).length,0);
 }
 for(const model of ['AC-22','AC-04']){
  const all=assortment({...offer,model}),[chosen]=all.filter(g=>g.feature);
  assert.equal(all.filter(g=>g.feature).length,1);
  assert.equal('AC-'+chosen.items[0].no,model);
  assert.equal(chosen.items[0],chosen.feature);
 }
 assert.equal(assortment()[0].items[0].no,'10');
});

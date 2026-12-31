import assert from 'node:assert/strict';
import {test} from 'node:test';
import {catalog, storefront, createStore, shellColor, shopKey, startingBalance} from './Catalog.js';

const previousKey = 'postpet.letters.shell.v1';
function browser(legacy) {
  const values = new Map([[previousKey, legacy], ['other-feature', 'untouched']]);
  const events = new EventTarget();
  events.localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
  return events;
}

test('six colours and six original patterns have unique item and model IDs', () => {
  assert.equal(catalog.length, 12);
  assert.equal(catalog.filter(item => item.pattern).length, 6);
  for (const field of ['id', 'model', 'key', 'name']) {
    assert.equal(new Set(catalog.map(item => item[field])).size, 12);
  }
  assert.deepEqual(storefront.map(item => item.id), ['01','02','03','04','05','06','07','09','10','11']);
  assert.equal(catalog.indexOf(storefront.find(item => item.id === '10')), 9);
  for (const item of storefront) {
    const store = createStore(browser());
    if (!store.state().owned.includes(item.id)) assert.ok(store.buy(item.id).ok);
    assert.ok(store.equip(item.id).ok);
    assert.equal(shellColor(store.state().equipped), item.key);
    assert.equal(shellColor(store.state().equipped, 0), item.key);
    assert.deepEqual([1, 2, 3].map(i => shellColor(store.state().equipped, i)), ['rose', 'mint', 'violet']);
  }
});

test('migrates all five previous colours while keeping the demo gifts', () => {
  for (const key of ['ice', 'rose', 'violet', 'mint', 'dusk']) {
    const store = createStore(browser(key));
    const {owned, equipped, balance} = store.state();
    assert.equal(shellColor(equipped), key);
    assert.deepEqual(owned, [...new Set(['01', '03', equipped])]);
    assert.equal(balance, startingBalance);
  }
});

test('viewing leaves the account unchanged, purchasing and wearing are separate', () => {
  const host = browser();
  const store = createStore(host);
  const initial = store.state();
  const events = [];
  const stop = store.subscribe(state => events.push(state));
  store.state().owned.push('09');
  assert.equal(store.equip('09').reason, 'unowned');
  assert.equal(store.buy(9).reason, 'invalid');
  assert.equal(store.equip('99').reason, 'invalid');
  assert.deepEqual(store.state(), initial);
  assert.equal(host.localStorage.getItem(shopKey), null);
  assert.ok(store.buy('09').ok);
  assert.equal(store.buy('09').reason, 'owned');
  assert.deepEqual(events, [{...initial, owned: ['01', '03', '09'], balance: 900}]);
  stop();
  assert.ok(store.equip('09').ok);
  assert.equal(events.length, 1);
  assert.deepEqual(createStore(host).state(), {...events[0], equipped: '09'});
});

test('a stale tab checks ownership and balance again before spending', () => {
  const host = browser();
  const a = createStore(host), b = createStore(host);
  assert.ok(a.buy('02').ok);
  assert.equal(b.buy('02').reason, 'owned');
  assert.ok(b.buy('10').ok);
  assert.equal(a.buy('05').reason, 'insufficient');
  assert.equal(a.state().balance, 0);
  assert.ok(a.equip('10').ok);
  host.dispatchEvent(Object.assign(new Event('storage'), {key: shopKey}));
  assert.deepEqual(a.state(), b.state());
});

test('reset restores the original choice and only writes the shop demo key', () => {
  const host = browser('dusk');
  const store = createStore(host);
  const original = store.state();
  store.buy('04');
  store.equip('04');
  store.reset();
  assert.deepEqual(createStore(host).state(), original);
  assert.equal(host.localStorage.getItem(previousKey), 'dusk');
  assert.equal(host.localStorage.getItem('other-feature'), 'untouched');
});

test('corrupt or denied storage cannot break the mock or permit an unowned skin', () => {
  const host = browser('unknown');
  for (const raw of ['{','{"owned":["01","03"],"equipped":"04","balance":0}']) {
    host.localStorage.setItem(shopKey, raw);
    assert.deepEqual(createStore(host).state(), createStore(browser()).state());
  }
  host.localStorage.setItem = () => { throw new Error('full'); };
  const store = createStore(host);
  assert.ok(store.buy('10').ok);
  assert.equal(store.state().persistent, false);
  assert.ok(store.equip('10').ok);
  assert.equal(store.state().balance, 600);
  Object.defineProperty(host, 'localStorage', {get() {throw new Error('blocked');}});
  const memory = createStore(host);
  assert.equal(memory.state().persistent, false);
  assert.ok(memory.equip('03').ok);
});

test('retired prints are not sold or listed and remain valid in existing saves', () => {
  for (const [id, key] of [['08', 'checker'], ['12', 'love']]) {
    const host = browser();
    const fresh = createStore(host);
    assert.equal(fresh.buy(id).ok, false);
    assert.equal(fresh.equip(id).ok, false);
    assert.equal(host.localStorage.getItem(shopKey), null);
    const saved = {owned: ['01','03',id], equipped: id, balance: 600};
    host.localStorage.setItem(shopKey, JSON.stringify(saved));
    const store = createStore(host);
    assert.equal(shellColor(store.state().equipped), key);
    assert.deepEqual(store.state(), {...saved, persistent: true});
    assert.equal(store.buy(id).ok, false);
    assert.equal(host.localStorage.getItem(shopKey), JSON.stringify(saved));
    assert.ok(store.buy('10').ok);
    assert.ok(store.equip('10').ok);
    assert.deepEqual(createStore(host).state(), {
      owned: [...saved.owned, '10'], equipped: '10', balance: 0, persistent: true
    });
  }
});

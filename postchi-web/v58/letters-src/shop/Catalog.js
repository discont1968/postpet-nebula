// Web prototype only. IDs match the original shop artwork, including its patterns.
export const catalog = [
  ['01', 'アイスブルー',       'ice',      false],
  ['02', 'チェリーピクニック', 'cherry',   true],
  ['03', 'ミントグリーン',     'mint',     false],
  ['04', 'ほしぞら',           'stars',    true],
  ['05', 'ラベンダー',         'violet',   false],
  ['06', 'デイジー',           'daisy',    true],
  ['07', 'サクラピンク',       'rose',     false],
  ['08', 'チェッカー',         'checker',  true],
  ['09', 'マンダリン',         'mandarin', false],
  ['10', 'わたぐも',           'cloud',    true],
  ['11', 'ミッドナイト',       'dusk',     false],
  ['12', 'ラブレター',         'love',     true],
].map(([id, name, key, pattern]) => ({
  id, name, key, pattern, model: 'PP-' + id, price: pattern ? 600 : 300
}));

// Keep the original artwork indices and saved IDs, even for retired designs.
const retired = new Set(['08', '12']);
export const storefront = catalog.filter(item => !retired.has(item.id));

const byId = new Map(catalog.map(item => [item.id, item]));
const familyColors = ['ice', 'rose', 'mint', 'violet'];
export function shellColor(equipped, visitor = 0) {
  return visitor ? familyColors[visitor] : byId.get(equipped).key;
}

const legacyKey = 'postpet.letters.shell.v1';
export const shopKey = 'postpet.letters.shop.demo.v1';
export const startingBalance = 1200;

const legacyColors = ['ice', 'mint', 'violet', 'rose', 'dusk'];
function initial(legacy) {
  const equipped = legacyColors.includes(legacy) ? catalog.find(item => item.key === legacy).id : '01';
  return {owned: [...new Set(['01', '03', equipped])], equipped, balance: startingBalance};
}

// Keep ownership and balance in the same write. A damaged record must not
// equip a product that cannot be rendered or allow the same purchase twice.
function restore(raw, fallback) {
  if (!raw) return fallback;
  try {
    const {owned, equipped, balance} = JSON.parse(raw);
    if (Array.isArray(owned) && owned.every(id => byId.has(id)) &&
        owned.includes(equipped) && owned.includes('01') && owned.includes('03') &&
        Number.isSafeInteger(balance) && balance >= 0 && balance <= startingBalance) {
      return {owned: [...new Set(owned)], equipped, balance};
    }
  } catch {}
  return fallback;
}

export function createStore(host) {
  let storage, legacy;
  try {
    storage = host.localStorage;
    legacy = storage.getItem(legacyKey);
  } catch {
    storage = null;
  }
  const start = initial(legacy);
  const listeners = new Set();
  let data = start;

  function refresh() {
    if (!storage) return;
    try {
      data = restore(storage.getItem(shopKey), start);
    } catch {
      storage = null;
    }
  }
  function state() {
    return {...data, owned: [...data.owned], persistent: !!storage};
  }
  function notify() {
    listeners.forEach(fn => fn(state()));
  }
  function commit(next) {
    data = next;
    try {
      storage?.setItem(shopKey, JSON.stringify(data));
    } catch {
      storage = null; // Browsers may permit reads while rejecting writes.
    }
    notify();
    return {ok: true, reason: 'ok'};
  }
  refresh();
  host.addEventListener('storage', event => {
    if (storage && (event.key === shopKey || event.key === null)) {
      refresh();
      notify();
    }
  });
  return {
    state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    buy(id) {
      refresh();
      const item = byId.get(id);
      if (!item || retired.has(id)) return {ok: false, reason: 'invalid'};
      if (data.owned.includes(id)) return {ok: false, reason: 'owned'};
      if (item.price > data.balance) return {ok: false, reason: 'insufficient'};
      return commit({...data, owned: [...data.owned, id], balance: data.balance - item.price});
    },
    equip(id) {
      refresh();
      if (!byId.has(id)) return {ok: false, reason: 'invalid'};
      if (!data.owned.includes(id)) return {ok: false, reason: 'unowned'};
      return commit({...data, equipped: id});
    },
    reset() {
      return commit(start);
    }
  };
}

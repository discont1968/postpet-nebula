// One fixture adapter per M02 database. The database owns receipt, permission,
// body read, reactions and stamps. No second feed and no mutation on snapshot.
const owners = new WeakMap();
export function exhibition(db) {
  if (owners.has(db)) return owners.get(db);
  const editions = new Map(), seen = new Set(), issued = new WeakSet();
  const current = (viewer,id) => db.feed(viewer).find(m =>
    m.id === id && m.to === viewer && m.status === 'received');
  const key = t => JSON.stringify([t.viewer,t.memoryId,t.workId,t.version]);
  function target(viewer,id) {
    if (current(viewer,id)?.picture !== 'visible') return null;
    const edition = editions.get(id) ?? {workId:'lake-art',version:1};
    const t = Object.freeze({memoryId:id, viewer, ...edition, grant:db.version()});
    issued.add(t);
    return t;
  }
  function matches(t) {
    if (!issued.has(t) || t.grant !== db.version()) return false;
    const latest = target(t.viewer,t.memoryId);
    return !!latest && key(latest) === key(t);
  }
  function get(viewer,id) {
    const m = current(viewer,id);
    if (!m) return null;
    const work = target(viewer,id);
    return {...m,work,artUnseen:!!work && !seen.has(key(work))};
  }
  // Fixture redelivery of the SAME approved local image. No URLs, payloads
  // or approvals accepted. A changed illustration needs its own upstream gate.
  function redeliver(sender,id,workId,version,grant) {
    const m = db.feed(sender).find(x => x.id === id && x.mine);
    if (grant !== db.version() || !m || !['lake-art','lake-proof'].includes(workId) ||
        !Number.isSafeInteger(version) || version < 1) return false;
    const old = target(m.to,id);
    if (!old || version < old.version) return false;
    if (version === old.version) return workId === old.workId;
    editions.set(id,{workId,version});
    return true;
  }
  function see(viewer,t) {
    if (!matches(t) || t.viewer !== viewer) return false;
    seen.add(key(t));
    return true;
  }
  const api = Object.freeze({get,matches,redeliver,see,
    readBody:(viewer,id)=>db.read(viewer,id),
    entries:(viewer,year)=>db.feed(viewer).filter(m=>m.to===viewer && m.date.slice(0,4)===String(year))
      .reverse().map(m=>get(viewer,m.id)).sort((a,b)=>a.date.localeCompare(b.date))});
  owners.set(db,api);
  return api;
}

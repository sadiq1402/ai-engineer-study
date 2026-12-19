// Mirrors tracked localStorage keys to /api/progress. Newest per-key timestamp wins; local storage stays the working copy.
(() => {
  const PREFIXES = ['dash2:', 'teach2:'], TS = 'sync:t:', ls = localStorage;
  const tracked = k => PREFIXES.some(p => k.startsWith(p));
  const rawSet = Storage.prototype.setItem;
  // a value saved before sync existed counts as older than anything real
  const stamp = k => +ls.getItem(TS + k) || (ls.getItem(k) === null ? 0 : 1);
  const dirty = new Set();
  let timer;

  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this !== ls || !tracked(k)) return;
    rawSet.call(ls, TS + k, Date.now());
    dirty.add(k);
    clearTimeout(timer);
    timer = setTimeout(push, 400);
  };

  async function push() {
    for (const k of [...dirty]) {
      try {
        const r = await fetch('/api/progress', {
          method: 'PUT', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ key: k, v: ls.getItem(k), t: stamp(k) }),
        });
        if (r.ok) dirty.delete(k);
      } catch (e) {}
    }
  }

  async function reconcile() {
    try {
      const r = await fetch('/api/progress');
      if (!r.ok) return;
      const { items } = await r.json();
      const remote = new Map(items.map(i => [i.key, i.t]));
      let changed = false;
      for (const i of items) {
        if (i.t <= stamp(i.key)) continue;
        rawSet.call(ls, i.key, i.v);
        rawSet.call(ls, TS + i.key, i.t);
        changed = true;
      }
      for (let n = 0; n < ls.length; n++) {
        const k = ls.key(n);
        if (tracked(k) && stamp(k) > (remote.get(k) ?? 0)) dirty.add(k);
      }
      push();
      // pages read storage once at load, so show the pulled state with one reload
      if (changed && !sessionStorage.getItem('sync:reloaded') && document.querySelector('[data-plan], ul.check')) {
        sessionStorage.setItem('sync:reloaded', '1');
        location.reload();
      } else if (!changed) sessionStorage.removeItem('sync:reloaded');
    } catch (e) {}
  }

  reconcile();
  addEventListener('online', reconcile);
})();

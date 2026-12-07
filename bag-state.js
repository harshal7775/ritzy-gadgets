/* The storefront and file preview share the same bag interface. */
(() => {
  const key = "ritzy.shopping-bag.v1";
  const fileMode = location.protocol === "file:";
  const folder = new URL(".", location.href).pathname;
  const tabPrefix = "ritzy-bag:" + folder + "|";
  const subscribers = new Set();
  let state = {updated: 0, items: []};

  function validId(id) {
    return typeof id === "string" && /^[a-z0-9][a-z0-9-]{0,199}$/.test(id);
  }

  function quantity(value) {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(99, Math.max(0, Math.floor(n))) : 0;
  }

  function accept(raw) {
    if (!raw) return;
    try {
      const candidate = JSON.parse(raw);
      if (!Number.isSafeInteger(candidate.updated) || candidate.updated <= state.updated ||
          !Array.isArray(candidate.items)) return;
      const products = new Map();
      for (const row of candidate.items.slice(0, 500)) {
        if (row && validId(row.id) && quantity(row.quantity)) {
          products.set(row.id, quantity(row.quantity));
        }
      }
      state = {
        updated: candidate.updated,
        items: Array.from(products, ([id, quantity]) => ({id, quantity}))
      };
    } catch { /* A corrupt saved bag can be replaced by the next valid snapshot. */ }
  }

  function restore() {
    try { accept(localStorage.getItem(key)); } catch {}
    if (fileMode && window.name.startsWith(tabPrefix)) accept(window.name.slice(tabPrefix.length));
  }

  function save() {
    const raw = JSON.stringify(state);
    try { localStorage.setItem(key, raw); } catch {}
    if (fileMode && (!window.name || window.name.startsWith(tabPrefix))) window.name = tabPrefix + raw;
  }

  function publish() {
    subscribers.forEach(fn => fn());
    window.dispatchEvent(new Event("ritzy:bag"));
  }

  function set(id, value) {
    if (!validId(id)) return false;
    restore();
    const amount = quantity(value);
    const existing = state.items.find(row => row.id === id);
    if ((existing?.quantity || 0) === amount) return true;
    if (!amount) state.items = state.items.filter(row => row.id !== id);
    else if (existing) existing.quantity = amount;
    else state.items.push({id, quantity:amount});
    state.updated = Math.max(Date.now(), state.updated + 1);
    save();
    publish();
    return true;
  }

  restore();
  // Browsers may isolate localStorage for each file. Internal links carry a bag
  // snapshot for that case and discard the parameter once it has been read.
  if (fileMode) {
    const url = new URL(location.href);
    if (url.searchParams.has("_bag")) {
      accept(url.searchParams.get("_bag"));
      save();
      url.searchParams.delete("_bag");
      try { history.replaceState(history.state, "", url.href); } catch {}
    }
    const handoff = event => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const dest = new URL(link.href, location.href);
      if (dest.protocol !== "file:" || new URL(".",dest).pathname !== folder ||
          !dest.pathname.endsWith(".html") || dest.pathname === location.pathname) return;
      restore();
      if (state.updated) {
        dest.searchParams.set("_bag", JSON.stringify(state));
        link.href = dest.href;
      }
    };
    document.addEventListener("click", handoff, true);
    document.addEventListener("auxclick", handoff, true);
  }

  window.RitzyBag = {
    add(id, amount = 1) {
      restore();
      const row = state.items.find(item => item.id === id);
      return set(id, (row?.quantity || 0) + quantity(amount));
    },
    set,
    remove: id => set(id, 0),
    entries: () => state.items.map(row => ({...row})),
    count: () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    subscribe(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    }
  };
  window.addEventListener("pageshow", () => {
    const previous = state.updated;
    restore();
    if (state.updated !== previous) publish();
  });
  window.addEventListener("storage", event => {
    if (event.key !== key) return;
    const previous = state.updated;
    accept(event.newValue);
    if (state.updated !== previous) publish();
  });
})();

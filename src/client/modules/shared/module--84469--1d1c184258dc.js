// Webpack 84469
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { N: () => r });
  let r = {
    menus: (0, n(83102).eU)("open menus", []),
    getOpenMenus(e) {
      return e ? this.menus.get().filter((t) => t.endsWith("-" + e)) : this.menus.get();
    },
    addOpenMenu(e, t = "") {
      let n = t ? `${e}-${t}` : e,
        r = new Set(this.menus.get());
      r.has(n) || (r.add(n), this.menus.set([...r]));
    },
    deleteOpenMenu(e, t = "") {
      let n = t ? `${e}-${t}` : e,
        r = new Set(this.menus.get());
      r.has(n) && (r.delete(n), this.menus.set([...r]));
    },
    clearOpenMenus(e) {
      this.menus.set(e ? this.menus.get().filter((t) => !t.endsWith("-" + e)) : []);
    },
    _hiddenMenus: [],
    hideOpenMenus(e) {
      if (((this._hiddenMenus = [...this.getOpenMenus(e)]), 0 !== this._hiddenMenus.length))
        for (let e of this._hiddenMenus) this.deleteOpenMenu(e);
    },
    showOpenMenus(e) {
      if (0 === this._hiddenMenus.length) return;
      let t = [];
      for (let n of this._hiddenMenus) !e || n.endsWith("-" + e) ? this.addOpenMenu(n) : t.push(n);
      this._hiddenMenus = t;
    },
    isMenuOpen(e, t) {
      return this.getOpenMenus(t).includes(t ? `${e}-${t}` : e);
    },
    hasOpenMenus(e) {
      return this.getOpenMenus(e).length > 0;
    },
    hasAnyOpenMenus() {
      return this.getOpenMenus().length > 0;
    },
    forContext(e) {
      return {
        getOpenMenus: () => this.getOpenMenus(e),
        addOpenMenu: (t) => this.addOpenMenu(t, e),
        deleteOpenMenu: (t) => this.deleteOpenMenu(t, e),
        clearOpenMenus: () => this.clearOpenMenus(e),
        isMenuOpen: (t) => this.isMenuOpen(t, e),
        hasOpenMenus: () => this.hasOpenMenus(e),
        hasAnyOpenMenus: () => this.hasAnyOpenMenus(),
      };
    },
  };
};
export default factory;

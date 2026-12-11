// Webpack 61307
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Q: () => l });
  var r = n(83102),
    i = n(24167),
    o = Object.defineProperty,
    s = Object.getOwnPropertyDescriptor,
    a = (e, t, n, r) => {
      for (var i, a = r > 1 ? void 0 : r ? s(t, n) : t, l = e.length - 1; l >= 0; l--)
        (i = e[l]) && (a = (r ? i(t, n, a) : i(a)) || a);
      return (r && a && o(t, n, a), a);
    };
  class l {
    constructor(e) {
      this.editor = e;
    }
    editor;
    _overlayUtils = new Map();
    registerUtil(e) {
      let t = e.constructor.type;
      if (!t)
        throw Error(`Overlay util ${e.constructor.name} is missing a static 'type' property.`);
      if (this._overlayUtils.has(t)) throw Error(`Duplicate overlay util type: "${t}"`);
      this._overlayUtils.set(t, e);
    }
    dispose() {
      for (let e of this._overlayUtils.values()) e.dispose();
    }
    getOverlayUtil(e) {
      let t = "string" == typeof e ? e : e.type,
        n = this._overlayUtils.get(t);
      if (!n) throw Error(`No overlay util found for type: "${t}"`);
      return n;
    }
    getOverlayUtilsInZOrder() {
      return Array.from(this._overlayUtils.values())
        .map((e, t) => ({ util: e, i: t, z: e.options.zIndex ?? 0 }))
        .sort((e, t) => e.z - t.z || e.i - t.i)
        .map((e) => e.util);
    }
    getActiveOverlayEntries() {
      let e = [];
      for (let t of this.getOverlayUtilsInZOrder())
        t.isActive() && e.push({ util: t, overlays: t.getOverlays() });
      return e;
    }
    getCurrentOverlays() {
      let e = [];
      for (let { overlays: t } of this.getActiveOverlayEntries()) e.push(...t);
      return e;
    }
    _geometryCache = new i.l();
    getOverlayGeometry(e) {
      return this._geometryCache.get(e, (e) => this.getOverlayUtil(e).getGeometry(e));
    }
    _hoveredOverlayId = (0, r.eU)("hoveredOverlayId", null);
    getHoveredOverlayId() {
      return this._hoveredOverlayId.get();
    }
    getHoveredOverlay() {
      let e = this._hoveredOverlayId.get();
      return e ? (this.getCurrentOverlays().find((t) => t.id === e) ?? null) : null;
    }
    setHoveredOverlay(e) {
      e !== this._hoveredOverlayId.get() && this._hoveredOverlayId.set(e);
    }
    getOverlayAtPoint(e, t = 0) {
      let n = this.getActiveOverlayEntries();
      for (let r = n.length - 1; r >= 0; r--) {
        let { overlays: i } = n[r];
        for (let n of i) {
          let r = this.getOverlayGeometry(n);
          if (r && r.hitTestPoint(e, r.isFilled ? 0 : t, !0)) return n;
        }
      }
      return null;
    }
  }
  (a([r.EW], l.prototype, "getOverlayUtilsInZOrder", 1),
    a([r.EW], l.prototype, "getActiveOverlayEntries", 1),
    a([r.EW], l.prototype, "getCurrentOverlays", 1));
};
export default factory;

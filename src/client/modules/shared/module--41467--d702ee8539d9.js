// Webpack 41467
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "serverPatchReducer", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let n = r(29453),
    a = r(74616),
    u = r(17144),
    l = r(12506),
    o = r(92512),
    i = r(54522);
  function s(e, t) {
    let r = t.mpa,
      s = new URL(t.url, location.origin),
      c = t.seed,
      f = t.navigateType;
    if (r || null === c) return (0, u.completeHardNavigation)(e, s, f);
    let d = new URL(e.canonicalUrl, location.origin),
      p = e.renderedSearch;
    if (t.previousTree !== e.tree) return (0, o.refreshReducer)(e, { type: a.ACTION_REFRESH });
    let h = (0, n.createHrefFromUrl)(s),
      y = t.nextUrl,
      g = a.ScrollBehavior.Default,
      _ = (0, i.getCurrentNavigationLock)(),
      v = Date.now();
    return (0, u.navigateToKnownRoute)(
      v,
      e,
      s,
      h,
      c,
      d,
      p,
      e.root,
      t.freshnessPolicy,
      y,
      g,
      f,
      _,
      l.segmentCacheMap,
      null,
      null,
      void 0,
    );
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

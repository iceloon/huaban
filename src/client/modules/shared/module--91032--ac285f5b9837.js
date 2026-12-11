// Webpack 91032
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    prefetch: function () {
      return p;
    },
    prefetchRoute: function () {
      return d;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(74616),
    l = r(28720),
    o = r(70156),
    i = r(145),
    s = r(26452),
    c = r(57705),
    f = r(77565);
  function d(e, t) {
    let r;
    if ((0, i.isJavaScriptURLString)(e))
      throw Error("Next.js has blocked a javascript: URL as a security precaution.");
    let n = (0, o.getCurrentAppRouterState)();
    if (null === n)
      throw Error("Internal Next.js error: Router action dispatched before initialization.");
    switch (t?.kind ?? u.PrefetchKind.AUTO) {
      case u.PrefetchKind.AUTO:
        r = f.FetchStrategy.PPR;
        break;
      case u.PrefetchKind.FULL:
        r = f.FetchStrategy.Full;
        break;
      default:
        r = f.FetchStrategy.PPR;
    }
    p(e, n.nextUrl, n.root, r, t?.onInvalidate ?? null);
  }
  function p(e, t, r, n, a) {
    let u = (0, l.createPrefetchURL)(e);
    if (null === u) return;
    let o = (0, s.createCacheKey)(u.href, t);
    (0, c.schedulePrefetchTask)(o, r, n, f.PrefetchPriority.Default, a, null);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

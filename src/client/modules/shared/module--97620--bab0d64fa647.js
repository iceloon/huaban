// Webpack 97620
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    hmrRefresh: function () {
      return P;
    },
    navigate: function () {
      return y;
    },
    push: function () {
      return g;
    },
    refresh: function () {
      return b;
    },
    replace: function () {
      return _;
    },
    restore: function () {
      return m;
    },
    traverse: function () {
      return v;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(12115),
    l = r(74616),
    o = r(55437),
    i = r(70156),
    s = r(24972),
    c = r(94062),
    f = r(70127),
    d = r(28720),
    p = r(145);
  function h() {
    let e = (0, i.getCurrentAppRouterState)();
    if (null === e)
      throw Error("Internal Next.js error: Router action dispatched before initialization.");
    return e;
  }
  function y(e, t, r, n, a, i) {
    if ((0, p.isJavaScriptURLString)(e))
      throw Error("Next.js has blocked a javascript: URL as a security precaution.");
    (0, u.startTransition)(() => {
      if (a) for (let e of a) (0, u.addTransitionType)(e);
      let p = new URL((0, f.addBasePath)(e), location.href);
      ((0, s.setLinkForCurrentNavigation)(n),
        (0, c.startRouterTransition)(e, t, h().tree, i),
        (0, o.dispatchAppRouterAction)({
          type: l.ACTION_NAVIGATE,
          url: p,
          isExternalUrl: (0, d.isExternalURL)(p),
          locationSearch: location.search,
          scrollBehavior: r,
          navigateType: t,
        }));
    });
  }
  function g(e, t) {
    y(
      e,
      "push",
      t?.scroll === !1 ? l.ScrollBehavior.NoScroll : l.ScrollBehavior.Default,
      null,
      t?.transitionTypes,
      null,
    );
  }
  function _(e, t) {
    y(
      e,
      "replace",
      t?.scroll === !1 ? l.ScrollBehavior.NoScroll : l.ScrollBehavior.Default,
      null,
      t?.transitionTypes,
      null,
    );
  }
  function v(e, t) {
    (0, u.startTransition)(() => {
      ((0, c.startRouterTransition)(e, "traverse", h().tree, null), m(new URL(e), t));
    });
  }
  function m(e, t) {
    (0, u.startTransition)(() => {
      (0, o.dispatchAppRouterAction)({ type: l.ACTION_RESTORE, url: e, historyState: t });
    });
  }
  function b() {
    (0, u.startTransition)(() => {
      (0, o.dispatchAppRouterAction)({ type: l.ACTION_REFRESH });
    });
  }
  function P() {
    throw Error("hmrRefresh can only be used in development mode. Please use refresh instead.");
  }
  (r(68378),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;

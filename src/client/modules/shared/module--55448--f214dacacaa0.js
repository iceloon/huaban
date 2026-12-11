// Webpack 55448
const factory = (e, t, r) => {
  "use strict";
  let n, a, u, l;
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "hydrate", {
      enumerable: !0,
      get: function () {
        return H;
      },
    }));
  let o = r(73623),
    i = r(95155);
  r(50980);
  let s = o._(r(12669)),
    c = o._(r(12115)),
    f = r(77197),
    d = r(75368),
    p = r(26672),
    h = r(51309),
    y = r(77304),
    g = r(4060),
    _ = r(70156),
    v = o._(r(74036)),
    m = r(32025);
  r(22909);
  let b = r(4103),
    P = r(53887),
    S = r(97797),
    R = r(94062),
    E = f.createFromReadableStream,
    T = f.createFromFetch,
    O = document,
    j = self.__next_instant_test ? self.__next_instant_test : void 0,
    w = new TextEncoder(),
    A = !1,
    C = !1,
    M = null;
  function x(e) {
    if (0 === e[0]) u = [];
    else if (1 === e[0]) {
      if (!u) throw Error("Unexpected server data: missing bootstrap script.");
      l ? l.enqueue(w.encode(e[1])) : u.push(e[1]);
    } else if (2 === e[0]) M = e[1];
    else if (3 === e[0]) {
      if (!u) throw Error("Unexpected server data: missing bootstrap script.");
      let r = atob(e[1]),
        n = new Uint8Array(r.length);
      for (var t = 0; t < r.length; t++) n[t] = r.charCodeAt(t);
      l ? l.enqueue(n) : u.push(n);
    }
  }
  let N = function () {
    (l && !C && (l.close(), (C = !0), (u = void 0)), (A = !0));
  };
  "loading" === document.readyState
    ? document.addEventListener("DOMContentLoaded", N, !1)
    : setTimeout(N);
  let I = (self.__next_f = self.__next_f || []);
  (I.forEach(x), (I.length = 0), (I.push = x));
  let F = new ReadableStream({
    start(e) {
      (u &&
        (u.forEach((t) => {
          e.enqueue("string" == typeof t ? w.encode(t) : t);
        }),
        A && !C) &&
        (null === e.desiredSize || e.desiredSize < 0
          ? j ||
            e.error(
              Error(
                "The connection to the page was unexpectedly closed, possibly due to the stop button being clicked, loss of Wi-Fi, or an unstable internet connection.",
              ),
            )
          : e.close(),
        (C = !0),
        (u = void 0)),
        (l = e));
    },
  });
  if (j)
    a = Promise.resolve(
      T(j, {
        callServer: y.callServer,
        findSourceMapURL: g.findSourceMapURL,
        debugChannel: n,
        unstable_allowPartialStream: !0,
      }),
    ).then(async (e) => (0, b.createInitialRSCPayloadFromFallbackPrerender)(await j, e));
  else if (window.__NEXT_CLIENT_RESUME) {
    let e = window.__NEXT_CLIENT_RESUME;
    a = Promise.resolve(
      T(e, { callServer: y.callServer, findSourceMapURL: g.findSourceMapURL, debugChannel: n }),
    ).then(async (t) => (0, b.createInitialRSCPayloadFromFallbackPrerender)(await e, t));
  } else
    a = E(F, {
      callServer: y.callServer,
      findSourceMapURL: g.findSourceMapURL,
      debugChannel: n,
      startTime: 0,
    });
  function L({ initialRSCPayload: e, actionQueue: t, webSocket: r, staticIndicatorState: n }) {
    return (0, i.jsx)(v.default, {
      actionQueue: t,
      globalErrorState: e.G,
      webSocket: r,
      staticIndicatorState: n,
    });
  }
  let D = c.default.StrictMode;
  function U({ children: e }) {
    return e;
  }
  let k = {
    onDefaultTransitionIndicator: function () {
      return () => {};
    },
    onRecoverableError: p.onRecoverableError,
    onCaughtError: h.onCaughtError,
    onUncaughtError: h.onUncaughtError,
  };
  async function H(e, t) {
    let r,
      n,
      u = await a;
    (u.b ? (0, S.setNavigationBuildId)(u.b) : (0, S.setNavigationBuildId)((0, P.getDeploymentId)()),
      (0, R.initializeRouterTransitionModules)(e));
    let l = Date.now(),
      o = (0, _.createMutableActionQueue)(
        (0, m.createInitialRouterState)({
          navigatedAt: l,
          initialRSCPayload: u,
          initialFlightStreamForCache: null,
          location: window.location,
        }),
      ),
      f = (0, i.jsx)(D, {
        children: (0, i.jsx)(d.HeadManagerContext.Provider, {
          value: { appDir: !0 },
          children: (0, i.jsx)(U, {
            children: (0, i.jsx)(L, {
              initialRSCPayload: u,
              actionQueue: o,
              webSocket: n,
              staticIndicatorState: r,
            }),
          }),
        }),
      });
    "__next_error__" === document.documentElement.id
      ? s.default.createRoot(O, k).render(f)
      : c.default.startTransition(() => {
          s.default.hydrateRoot(O, f, { ...k, formState: M });
        });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

// Webpack 28796
const factory = (e, t, r) => {
  "use strict";
  let n;
  Object.defineProperty(t, "__esModule", { value: !0 });
  var a = {
    createFetch: function () {
      return A;
    },
    createFromNextReadableStream: function () {
      return C;
    },
    decodeBufferedStage: function () {
      return w;
    },
    decodeStageUntilBoundary: function () {
      return j;
    },
    fetchServerResponse: function () {
      return R;
    },
    processFetch: function () {
      return E;
    },
    resolveShellStageResponse: function () {
      return O;
    },
  };
  for (var u in a) Object.defineProperty(t, u, { enumerable: !0, get: a[u] });
  let l = r(77197);
  r(72299);
  let o = r(11132),
    i = r(15563),
    s = r(77304),
    c = r(4060),
    f = r(4103),
    d = r(32071),
    p = r(84536),
    h = r(53887),
    y = r(97797),
    g = r(7103),
    _ = r(12506),
    v = r(80882),
    m = l.createFromReadableStream,
    b = l.createFromFetch;
  function P(e) {
    return (0, p.urlToUrlWithoutFlightMarker)(new URL(e, location.origin)).toString();
  }
  let S = !1;
  async function R(e, t) {
    let { flightRouterState: r, nextUrl: n } = t,
      a = {
        [i.RSC_HEADER]: "1",
        [i.NEXT_ROUTER_STATE_TREE_HEADER]: (0, f.prepareFlightRouterStateForRequest)(
          r,
          t.isHmrRefresh,
        ),
      };
    n && (a[i.NEXT_URL] = n);
    try {
      let r = await A(e, a, "auto", !0, t.signal),
        n = (0, p.urlToUrlWithoutFlightMarker)(new URL(r.url)),
        u = r.redirected ? n : e,
        l = r.headers.get("content-type") || "",
        o = !!r.headers.get("vary")?.includes(i.NEXT_URL),
        s = !!r.headers.get(i.NEXT_DID_POSTPONE_HEADER);
      if (!l.startsWith(i.RSC_CONTENT_TYPE_HEADER) || !r.ok || !r.body)
        return (e.hash && (n.hash = e.hash), P(n.toString()));
      let c = r.flightResponsePromise,
        [f, d] = await Promise.all([c, r.cacheData]);
      if ((r.headers.get(g.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? f.b) !== (0, y.getNavigationBuildId)())
        return P(r.url);
      if (void 0 !== f.n) return P(f.n);
      let h = null !== d ? await T(d, f, a) : null;
      return {
        transportData: f.t ?? null,
        canonicalUrl: u,
        renderedSearch: f.q,
        couldBeIntercepted: o,
        supportsPerSegmentPrefetching: f.S,
        postponed: s,
        dynamicStaleTime: f.d ?? v.UnknownDynamicStaleTime,
        isResponsePartial: null !== d && d.isResponsePartial,
        staticStageResponse: h,
        runtimePrefetchStream: f.p ?? null,
        responseHeaders: r.headers,
        debugInfo: c._debugInfo ?? null,
        revealAfter: f._revealAfter ?? null,
      };
    } catch (r) {
      if (t.signal?.aborted) throw r;
      return (
        S ||
          console.error(
            `Failed to fetch RSC payload for ${e}. Falling back to browser navigation.`,
            r,
          ),
        e.toString()
      );
    }
  }
  async function E(e) {
    return { response: e, cacheData: null };
  }
  async function T(e, t, r) {
    let { isResponsePartial: n, staticBodyClone: a } = e;
    if (a) {
      if (!n) return (a.cancel(), t);
      if (void 0 !== t.l) {
        let e = await t.l;
        return 0 === e ? (a.cancel(), null) : j(a, e, r);
      }
      a.cancel();
    }
    return null;
  }
  async function O(e, t, r) {
    let { shellBodyClone: n } = e;
    if (!n) return null;
    if (void 0 === t.a) return (n.cancel(), null);
    let a = await t.a;
    return 0 === a ? (n.cancel(), null) : null === a ? (n.cancel(), t) : j(n, a, r);
  }
  async function j(e, t, r) {
    try {
      let n = await (0, _.bufferPrefetchResponseBody)(e, t),
        a = w(n, r);
      return await new Promise((e) => {
        let t = setTimeout(() => e(null), 0);
        a.then(
          (r) => {
            (clearTimeout(t), e(r));
          },
          () => {
            (clearTimeout(t), e(null));
          },
        );
      });
    } catch {
      return null;
    }
  }
  function w(e, t) {
    return C(
      new ReadableStream({
        start(t) {
          (t.enqueue(e), t.close());
        },
      }),
      t,
      { allowPartialStream: !0 },
    );
  }
  async function A(e, t, r, n, a) {
    let u = (0, h.getDeploymentId)();
    u && (t["x-deployment-id"] = u);
    let l = { credentials: "same-origin", headers: t, priority: r || void 0, signal: a },
      s = new URL(e);
    await (0, d.setCacheBustingSearchParam)(s, t);
    let c = (0, o.fetch)(s, l).then(E),
      f = c.then(({ response: e }) => e),
      p = n ? M(f, t) : null,
      y = await f,
      g = y.redirected;
    for (let e = 0; e < 20 && y.redirected; e++) {
      let e = new URL(y.url, s);
      if (
        e.origin !== s.origin ||
        e.searchParams.get(i.NEXT_RSC_UNION_QUERY) === s.searchParams.get(i.NEXT_RSC_UNION_QUERY)
      )
        break;
      ((s = new URL(e)),
        await (0, d.setCacheBustingSearchParam)(s, t),
        (f = (c = (0, o.fetch)(s, l).then(E)).then(({ response: e }) => e)),
        (p = n ? M(f, t) : null),
        (y = await f),
        (g = !0));
    }
    let _ = new URL(y.url, s);
    return (
      _.searchParams.delete(i.NEXT_RSC_UNION_QUERY),
      {
        url: _.href,
        redirected: g,
        ok: y.ok,
        headers: y.headers,
        body: y.body,
        status: y.status,
        flightResponsePromise: p,
        cacheData: c.then(({ cacheData: e }) => e),
      }
    );
  }
  function C(e, t, r) {
    return m(e, {
      callServer: s.callServer,
      findSourceMapURL: c.findSourceMapURL,
      debugChannel: n && n(t),
      unstable_allowPartialStream: r?.allowPartialStream,
    });
  }
  function M(e, t) {
    return b(e, {
      callServer: s.callServer,
      findSourceMapURL: c.findSourceMapURL,
      debugChannel: n && n(t),
    });
  }
  (window.addEventListener("pagehide", () => {
    S = !0;
  }),
    window.addEventListener("pageshow", () => {
      S = !1;
    }),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;

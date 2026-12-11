// Webpack 87491
const factory = (e, t, r) => {
  "use strict";
  let n;
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "serverActionReducer", {
      enumerable: !0,
      get: function () {
        return I;
      },
    }));
  let a = r(77304),
    u = r(4060),
    l = r(15563),
    o = r(94454),
    i = r(11132),
    s = r(77197),
    c = r(74616),
    f = r(67841),
    d = r(29453),
    p = r(60398),
    h = r(4103),
    y = r(23159),
    g = r(95888),
    _ = r(48512),
    v = r(1262),
    m = r(12506),
    b = r(57705),
    P = r(53887),
    S = r(97797),
    R = r(7103),
    E = r(17144),
    T = r(95134),
    O = r(68378),
    j = r(61840),
    w = r(28720),
    A = r(54522),
    C = r(28796),
    M = r(80882),
    x = s.createFromFetch;
  async function N(e, t, r) {
    let c,
      d,
      p,
      y,
      g,
      { actionId: _, actionArgs: m } = r,
      b = (0, s.createTemporaryReferenceSet)(),
      E = (0, v.extractInfoFromServerReferenceId)(_),
      T = (0, v.omitUnusedArgs)(m, E),
      O = await (0, s.encodeReply)(T, { temporaryReferences: b }),
      w = {
        Accept: l.RSC_CONTENT_TYPE_HEADER,
        [l.ACTION_HEADER]: _,
        [l.NEXT_ROUTER_STATE_TREE_HEADER]: (0, h.prepareFlightRouterStateForRequest)(e.tree),
      },
      A = (0, P.getDeploymentId)();
    (A && (w["x-deployment-id"] = A), t && (w[l.NEXT_URL] = t));
    try {
      c = await (0, i.fetch)(e.canonicalUrl, { method: "POST", headers: w, body: O });
    } catch (e) {
      throw e;
    }
    if ("1" === c.headers.get(l.NEXT_ACTION_NOT_FOUND_HEADER))
      throw new o.UnrecognizedActionError(`Server Action "${_}" was not found on the server. 
Read more: https://nextjs.org/docs/messages/failed-to-find-server-action`);
    let M = c.headers.get("x-action-redirect"),
      [N, I] = M?.split(";") || [];
    switch (I) {
      case "push":
        d = "push";
        break;
      case "replace":
        d = "replace";
        break;
      default:
        d = void 0;
    }
    let F = !!c.headers.get(l.NEXT_IS_PRERENDER_HEADER),
      L = j.ActionDidNotRevalidate;
    try {
      let e = c.headers.get("x-action-revalidated");
      if (e) {
        let t = JSON.parse(e);
        (t === j.ActionDidRevalidateStaticAndDynamic || t === j.ActionDidRevalidateDynamicOnly) &&
          (L = t);
      }
    } catch {}
    let D = N ? (0, f.assignLocation)(N, new URL(e.canonicalUrl, window.location.href)) : void 0,
      U = c.headers.get("content-type"),
      k = !!(U && U.startsWith(l.RSC_CONTENT_TYPE_HEADER));
    if (!k && !D)
      throw Error(
        c.status >= 400 && "text/plain" === U
          ? await c.text()
          : "An unexpected response was received from the server.",
      );
    let H = !1;
    if (k) {
      let e = D ? (0, C.processFetch)(c).then(({ response: e }) => e) : Promise.resolve(c),
        t = await x(e, {
          callServer: a.callServer,
          findSourceMapURL: u.findSourceMapURL,
          temporaryReferences: b,
          debugChannel: n && n(w),
        });
      ((p = D ? void 0 : t.a), (H = t.i));
      let r = c.headers.get(R.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? t.b;
      (void 0 !== r && r !== (0, S.getNavigationBuildId)()) ||
        (void 0 !== t.t ? ((y = t.t), (g = t.q)) : void 0 !== t.n && (y = t.n));
    } else ((p = void 0), (y = void 0), (g = void 0));
    return {
      actionResult: p,
      actionFlightData: y,
      actionFlightDataRenderedSearch: g,
      redirectLocation: D,
      redirectType: d,
      revalidationKind: L,
      isPrerender: F,
      couldBeIntercepted: H,
    };
  }
  function I(e, t) {
    let { resolve: r, reject: n } = t,
      a =
        (e.previousNextUrl || e.nextUrl) && (0, p.hasInterceptionRouteInCurrentTree)(e.tree)
          ? e.previousNextUrl || e.nextUrl
          : null;
    return N(e, a, t).then(
      async ({
        revalidationKind: u,
        actionResult: l,
        actionFlightData: o,
        actionFlightDataRenderedSearch: i,
        redirectLocation: s,
        redirectType: f,
        isPrerender: p,
        couldBeIntercepted: h,
      }) => {
        u !== j.ActionDidNotRevalidate &&
          ((0, M.invalidateBfCache)(),
          (t.didRevalidate = !0),
          u === j.ActionDidRevalidateStaticAndDynamic &&
            (0, m.invalidateEntirePrefetchCache)(a, e.root),
          (0, b.startRevalidationCooldown)());
        let y = f || "push";
        if (void 0 !== s)
          if ((0, w.isExternalURL)(s))
            return (n(F(s.href, y)), (0, E.completeHardNavigation)(e, s, y));
          else {
            let e = (0, d.createHrefFromUrl)(s, !1);
            n(F((0, _.hasBasePath)(e) ? (0, g.removeBasePath)(e) : e, y));
          }
        else r(l);
        if (void 0 === s && u === j.ActionDidNotRevalidate && void 0 === o) return e;
        if (void 0 === o && void 0 !== s) return (0, E.completeHardNavigation)(e, s, y);
        if ("string" == typeof o)
          return (0, E.completeHardNavigation)(e, new URL(o, location.origin), y);
        let v = new URL(e.canonicalUrl, location.origin),
          P = e.renderedSearch,
          S = void 0 !== s ? s : v,
          R = e.tree,
          C = c.ScrollBehavior.Default,
          x =
            u === j.ActionDidNotRevalidate
              ? A.FreshnessPolicy.Default
              : A.FreshnessPolicy.RefreshAll;
        if (void 0 !== o && void 0 !== i) {
          let t = (0, d.createHrefFromUrl)(S),
            r = Date.now(),
            n = (0, T.createNavigationSeed)(
              r,
              R,
              o,
              null,
              !0,
              null,
              i,
              null,
              M.UnknownDynamicStaleTime,
            );
          (0, O.discoverKnownRoute)(
            r,
            S.pathname,
            S.search,
            a,
            null,
            n.root,
            h,
            t,
            n.renderedSearch,
            p,
            !1,
          );
          let u = (0, A.getCurrentNavigationLock)();
          return (0, E.navigateToKnownRoute)(
            r,
            e,
            S,
            t,
            n,
            v,
            P,
            e.root,
            x,
            a,
            C,
            y,
            u,
            m.segmentCacheMap,
            null,
            null,
            void 0,
          );
        }
        return (0, E.navigate)(e, S, v, P, e.root, R, a, x, C, y);
      },
      (t) => (n(t), e),
    );
  }
  function F(e, t) {
    let r = (0, y.getRedirectError)(e, t);
    return ((r.handled = !0), r);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

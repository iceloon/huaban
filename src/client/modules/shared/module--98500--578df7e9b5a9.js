// Webpack 98500
const factory = (e, t, r) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    default: function () {
      return m;
    },
    useLinkStatus: function () {
      return b;
    },
  };
  for (var o in n) Object.defineProperty(t, o, { enumerable: !0, get: n[o] });
  let a = r(66388),
    u = r(95155),
    i = a._(r(12115)),
    c = r(20091),
    l = r(22909),
    s = r(21172),
    f = r(10857),
    p = r(70127),
    d = r(74616),
    h = r(24972),
    g = r(69470),
    y = r(77565);
  function m(e) {
    var t;
    let n,
      o,
      a,
      [m, b] = (0, i.useOptimistic)(h.IDLE_LINK_STATUS),
      E = (0, i.useRef)(null),
      {
        href: P,
        as: S,
        children: C,
        prefetch: _ = null,
        passHref: N,
        replace: T,
        shallow: L,
        scroll: j,
        onClick: x,
        onMouseEnter: O,
        onTouchStart: k,
        legacyBehavior: w = !1,
        onNavigate: $,
        transitionTypes: I,
        ref: U,
        unstable_dynamicOnHover: A,
        ...R
      } = e;
    ((n = C),
      w &&
        ("string" == typeof n || "number" == typeof n) &&
        (n = (0, u.jsx)("a", { children: n })));
    let M = i.default.useContext(l.AppRouterContext),
      F = !1 !== _,
      B = !1 === _ ? "none" : !0 === _ ? "full" : "auto",
      D =
        "none" !== B
          ? "auto" === B
            ? y.FetchStrategy.PPR
            : y.FetchStrategy.Full
          : y.FetchStrategy.PPR,
      K = "string" == typeof (t = S || P) ? t : (0, c.formatUrl)(t);
    if (w) {
      if (n?.$$typeof === Symbol.for("react.lazy"))
        throw Error(
          "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.",
        );
      o = i.default.Children.only(n);
    }
    let z = w ? o && "object" == typeof o && o.ref : U,
      W,
      q = i.default.useCallback(
        (e) => (
          null !== M && (E.current = (0, h.mountLinkInstance)(e, K, M, D, F, b, W)),
          () => {
            (E.current && ((0, h.unmountLinkForCurrentNavigation)(E.current), (E.current = null)),
              (0, h.unmountPrefetchableInstance)(e));
          }
        ),
        [F, K, M, D, b, W],
      ),
      J = {
        ref: (0, s.useMergedRef)(q, z),
        onClick(e) {
          (w || "function" != typeof x || x(e),
            w && o.props && "function" == typeof o.props.onClick && o.props.onClick(e),
            !M ||
              e.defaultPrevented ||
              (function (e, t, n, o, a, u, i, c = "none") {
                {
                  let l,
                    { nodeName: s } = e.currentTarget;
                  if (
                    ("A" === s.toUpperCase() &&
                      (((l = e.currentTarget.getAttribute("target")) && "_self" !== l) ||
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        (e.nativeEvent && 2 === e.nativeEvent.which))) ||
                    e.currentTarget.hasAttribute("download")
                  )
                    return;
                  if (!(0, g.isLocalURL)(t)) {
                    o && (e.preventDefault(), location.replace(t));
                    return;
                  }
                  if ((e.preventDefault(), u)) {
                    let e = !1;
                    if (
                      (u({
                        preventDefault: () => {
                          e = !0;
                        },
                      }),
                      e)
                    )
                      return;
                  }
                  let { navigate: f } = r(77668);
                  f(
                    t,
                    o ? "replace" : "push",
                    !1 === a ? d.ScrollBehavior.NoScroll : d.ScrollBehavior.Default,
                    n.current,
                    i,
                    c,
                  );
                }
              })(e, K, E, T, j, $, I, B));
        },
        onMouseEnter(e) {
          (w || "function" != typeof O || O(e),
            w && o.props && "function" == typeof o.props.onMouseEnter && o.props.onMouseEnter(e),
            M && F && (0, h.onNavigationIntent)(e.currentTarget, !0 === A));
        },
        onTouchStart: function (e) {
          (w || "function" != typeof k || k(e),
            w && o.props && "function" == typeof o.props.onTouchStart && o.props.onTouchStart(e),
            M && F && (0, h.onNavigationIntent)(e.currentTarget, !0 === A));
        },
      };
    return (
      (0, f.isAbsoluteUrl)(K)
        ? (J.href = K)
        : (w && !N && ("a" !== o.type || "href" in o.props)) || (J.href = (0, p.addBasePath)(K)),
      (a = w ? i.default.cloneElement(o, J) : (0, u.jsx)("a", { ...R, ...J, children: n })),
      (0, u.jsx)(v.Provider, { value: m, children: a })
    );
  }
  let v = (0, i.createContext)(h.IDLE_LINK_STATUS),
    b = () => (0, i.useContext)(v);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

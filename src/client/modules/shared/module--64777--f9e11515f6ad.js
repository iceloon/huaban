// Webpack 64777
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "HTTPAccessFallbackBoundary", {
      enumerable: !0,
      get: function () {
        return c;
      },
    }));
  let n = r(66388),
    a = r(95155),
    u = n._(r(12115)),
    l = r(53095),
    o = r(87016),
    i = r(22909);
  class s extends u.default.Component {
    constructor(e) {
      (super(e), (this.state = { triggeredStatus: void 0, previousPathname: e.pathname }));
    }
    componentDidCatch() {}
    static getDerivedStateFromError(e) {
      if ((0, o.isHTTPAccessFallbackError)(e))
        return { triggeredStatus: (0, o.getAccessFallbackHTTPStatus)(e) };
      throw e;
    }
    static getDerivedStateFromProps(e, t) {
      return e.pathname !== t.previousPathname && t.triggeredStatus
        ? { triggeredStatus: void 0, previousPathname: e.pathname }
        : { triggeredStatus: t.triggeredStatus, previousPathname: e.pathname };
    }
    render() {
      let { notFound: e, forbidden: t, unauthorized: r, children: n } = this.props,
        { triggeredStatus: u } = this.state,
        l = {
          [o.HTTPAccessErrorStatus.NOT_FOUND]: e,
          [o.HTTPAccessErrorStatus.FORBIDDEN]: t,
          [o.HTTPAccessErrorStatus.UNAUTHORIZED]: r,
        };
      if (u) {
        let i = u === o.HTTPAccessErrorStatus.NOT_FOUND && e,
          s = u === o.HTTPAccessErrorStatus.FORBIDDEN && t,
          c = u === o.HTTPAccessErrorStatus.UNAUTHORIZED && r;
        return i || s || c
          ? (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsx)("meta", { name: "robots", content: "noindex" }), !1, l[u]],
            })
          : n;
      }
      return n;
    }
  }
  function c({ notFound: e, forbidden: t, unauthorized: r, children: n }) {
    let o = (0, l.useUntrackedPathname)(),
      f = (0, u.useContext)(i.MissingSlotContext);
    return e || t || r
      ? (0, a.jsx)(s, {
          pathname: o,
          notFound: e,
          forbidden: t,
          unauthorized: r,
          missingSlots: f,
          children: n,
        })
      : (0, a.jsx)(a.Fragment, { children: n });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

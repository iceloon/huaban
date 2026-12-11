// Webpack 15563
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    ACTION_HEADER: function () {
      return u;
    },
    FLIGHT_HEADERS: function () {
      return p;
    },
    NEXT_ACTION_NOT_FOUND_HEADER: function () {
      return b;
    },
    NEXT_ACTION_REVALIDATED_HEADER: function () {
      return R;
    },
    NEXT_DID_POSTPONE_HEADER: function () {
      return g;
    },
    NEXT_HMR_REFRESH_HEADER: function () {
      return s;
    },
    NEXT_HTML_REQUEST_ID_HEADER: function () {
      return S;
    },
    NEXT_INSTANT_TEST_COOKIE: function () {
      return d;
    },
    NEXT_IS_PRERENDER_HEADER: function () {
      return m;
    },
    NEXT_REQUEST_ID_HEADER: function () {
      return P;
    },
    NEXT_REWRITTEN_PATH_HEADER: function () {
      return _;
    },
    NEXT_REWRITTEN_QUERY_HEADER: function () {
      return v;
    },
    NEXT_ROUTER_PREFETCH_HEADER: function () {
      return o;
    },
    NEXT_ROUTER_SEGMENT_PREFETCH_HEADER: function () {
      return i;
    },
    NEXT_ROUTER_STALE_TIME_HEADER: function () {
      return y;
    },
    NEXT_ROUTER_STATE_TREE_HEADER: function () {
      return l;
    },
    NEXT_RSC_UNION_QUERY: function () {
      return h;
    },
    NEXT_URL: function () {
      return c;
    },
    RSC_CONTENT_TYPE_HEADER: function () {
      return f;
    },
    RSC_HEADER: function () {
      return a;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = "rsc",
    u = "next-action",
    l = "next-router-state-tree",
    o = "next-router-prefetch",
    i = "next-router-segment-prefetch",
    s = "next-hmr-refresh",
    c = "next-url",
    f = "text/x-component",
    d = "next-instant-navigation-testing",
    p = [a, l, o, s, i],
    h = "_rsc",
    y = "x-nextjs-stale-time",
    g = "x-nextjs-postponed",
    _ = "x-nextjs-rewritten-path",
    v = "x-nextjs-rewritten-query",
    m = "x-nextjs-prerender",
    b = "x-nextjs-action-not-found",
    P = "x-nextjs-request-id",
    S = "x-nextjs-html-request-id",
    R = "x-action-revalidated";
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

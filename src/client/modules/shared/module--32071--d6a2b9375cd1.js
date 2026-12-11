// Webpack 32071
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    setCacheBustingSearchParam: function () {
      return i;
    },
    setCacheBustingSearchParamWithHash: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(36132),
    l = r(15563);
  async function o(e) {
    return "function" == typeof globalThis.crypto?.subtle?.digest
      ? (0, u.computeCacheBustingSearchParam)(
          e[l.NEXT_ROUTER_PREFETCH_HEADER],
          e[l.NEXT_ROUTER_SEGMENT_PREFETCH_HEADER],
          e[l.NEXT_ROUTER_STATE_TREE_HEADER],
          e[l.NEXT_URL],
        )
      : (0, u.computeLegacyCacheBustingSearchParam)(
          e[l.NEXT_ROUTER_PREFETCH_HEADER],
          e[l.NEXT_ROUTER_SEGMENT_PREFETCH_HEADER],
          e[l.NEXT_ROUTER_STATE_TREE_HEADER],
          e[l.NEXT_URL],
        );
  }
  let i = async (e, t) => {
      s(e, await o(t));
    },
    s = (e, t) => {
      let r = e.search,
        n = (r.startsWith("?") ? r.slice(1) : r)
          .split("&")
          .filter((e) => e && !e.startsWith(`${l.NEXT_RSC_UNION_QUERY}=`));
      (t.length > 0
        ? n.push(`${l.NEXT_RSC_UNION_QUERY}=${t}`)
        : n.push(`${l.NEXT_RSC_UNION_QUERY}`),
        (e.search = n.length ? `?${n.join("&")}` : ""));
    };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

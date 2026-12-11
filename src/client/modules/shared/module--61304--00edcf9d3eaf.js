// Webpack 61304
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "ClientPageRoot", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let n = r(95155),
    a = r(22909),
    u = r(12115),
    l = r(84536),
    o = r(37788),
    i = r(58956);
  function s({ Component: e, serverProvidedParams: t }) {
    let r, c;
    if (null !== t) ((r = t.searchParams), (c = t.params));
    else {
      let e = (0, u.use)(a.LayoutRouterContext);
      ((c = null !== e ? e.parentParams : {}),
        (r = (0, l.urlSearchParamsToParsedUrlQuery)((0, u.use)(o.SearchParamsContext))));
    }
    let f = (0, i.createClientSearchParams)(r),
      d = (0, i.createClientParams)(c);
    return (0, n.jsx)(e, { params: d, searchParams: f });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

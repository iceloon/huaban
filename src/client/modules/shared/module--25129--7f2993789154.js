// Webpack 25129
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { U: () => f });
  var n = r(29570),
    i = r(9101),
    a = r(52227);
  function o(e) {
    return "symbol" == typeof e ? 1 : null === e ? 2 : void 0 === e ? 3 : 4 * (e != e);
  }
  let l = (e, t, r) => {
    if (e !== t) {
      let n = o(e),
        i = o(t);
      if (n === i && 0 === n) {
        if (e < t) return "desc" === r ? 1 : -1;
        if (e > t) return "desc" === r ? -1 : 1;
      }
      return "desc" === r ? i - n : n - i;
    }
    return 0;
  };
  var u = r(64280);
  let c = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    s = /^\w*$/;
  function f(e, ...t) {
    let r = t.length;
    return (
      r > 1 && (0, n.g)(e, t[0], t[1])
        ? (t = [])
        : r > 2 && (0, n.g)(t[0], t[1], t[2]) && (t = [t[0]]),
      (function (e, t, r) {
        if (null == e) return [];
        (Array.isArray(e) || (e = (0, i.X)(e) ? Array.from(e) : Object.values(e)),
          Array.isArray(t) || (t = null == t ? [null] : [t]),
          0 === t.length && (t = [null]),
          Array.isArray(r) || (r = null == r ? [] : [r]),
          (r = r.map((e) => String(e))));
        let n = (e, t) => {
            let r = e,
              n = 0;
            for (; n < t.length && null != r; ++n) r = r[t[n]];
            return n > 0 && n === t.length ? r : void 0;
          },
          o = t.map((e) => {
            var t;
            return (Array.isArray(e) && 1 === e.length && (e = e[0]),
            null == e ||
              "function" == typeof e ||
              Array.isArray(e) ||
              (!Array.isArray((t = e)) &&
                ("number" == typeof t ||
                  "boolean" == typeof t ||
                  null == t ||
                  (0, u.B)(t) ||
                  ("string" == typeof t && (s.test(t) || !c.test(t))) ||
                  0)))
              ? e
              : { key: e, path: (0, a.b)(e) };
          });
        return e
          .map((e) => ({
            original: e,
            criteria: o.map((t) =>
              ((e, t) => {
                if (null == e) return t;
                if (null != t)
                  return "object" == typeof e && "key" in e
                    ? Object.hasOwn(t, e.key)
                      ? t[e.key]
                      : n(t, e.path)
                    : "function" == typeof e
                      ? e(t)
                      : Array.isArray(e)
                        ? n(t, e)
                        : t[e];
              })(t, e),
            ),
          }))
          .slice()
          .sort((e, t) => {
            for (let n = 0; n < o.length; n++) {
              let i = l(e.criteria[n], t.criteria[n], r[n]);
              if (0 !== i) return i;
            }
            return 0;
          })
          .map((e) => e.original);
      })(
        e,
        (function (e, t = 1) {
          let r = [],
            n = Math.floor(t),
            i = (e, t) => {
              for (let a = 0; a < e.length; a++) {
                let o = e[a];
                Array.isArray(o) && t < n ? i(o, t + 1) : r.push(o);
              }
            };
          return (i(e, 0), r);
        })(t),
        ["asc"],
      )
    );
  }
};
export default factory;

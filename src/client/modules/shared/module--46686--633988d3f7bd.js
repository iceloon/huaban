// Webpack 46686
const factory = (e, t, r) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    default: function () {
      return m;
    },
    defaultHead: function () {
      return c;
    },
  };
  for (var i in n) Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
  let o = r(73623),
    l = r(66388),
    a = r(95155),
    s = l._(r(12115)),
    u = o._(r(76899)),
    d = r(75368);
  function c() {
    return [
      (0, a.jsx)("meta", { charSet: "utf-8" }, "charset"),
      (0, a.jsx)("meta", { name: "viewport", content: "width=device-width" }, "viewport"),
    ];
  }
  function f(e, t) {
    return "string" == typeof t || "number" == typeof t
      ? e
      : t.type === s.default.Fragment
        ? e.concat(
            s.default.Children.toArray(t.props.children).reduce(
              (e, t) => ("string" == typeof t || "number" == typeof t ? e : e.concat(t)),
              [],
            ),
          )
        : e.concat(t);
  }
  let p = ["name", "httpEquiv", "charSet", "itemProp"];
  function g(e) {
    let t, r, n, i;
    return e
      .reduce(f, [])
      .reverse()
      .concat(c().reverse())
      .filter(
        ((t = new Set()),
        (r = new Set()),
        (n = new Set()),
        (i = {}),
        (e) => {
          let o = !0,
            l = !1;
          if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
            l = !0;
            let r = e.key.slice(e.key.indexOf("$") + 1);
            t.has(r) ? (o = !1) : t.add(r);
          }
          switch (e.type) {
            case "title":
            case "base":
              r.has(e.type) ? (o = !1) : r.add(e.type);
              break;
            case "meta":
              for (let t = 0, r = p.length; t < r; t++) {
                let r = p[t];
                if (e.props.hasOwnProperty(r))
                  if ("charSet" === r) n.has(r) ? (o = !1) : n.add(r);
                  else {
                    let t = e.props[r],
                      n = i[r] || new Set();
                    ("name" !== r || !l) && n.has(t) ? (o = !1) : (n.add(t), (i[r] = n));
                  }
              }
          }
          return o;
        }),
      )
      .reverse()
      .map((e, t) => {
        let r = e.key || t;
        return s.default.cloneElement(e, { key: r });
      });
  }
  let m = function ({ children: e }) {
    let t = (0, s.useContext)(d.HeadManagerContext);
    return (0, a.jsx)(u.default, { reduceComponentsToState: g, headManager: t, children: e });
  };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

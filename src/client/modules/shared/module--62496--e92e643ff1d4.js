// Webpack 62496
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    computeChangedPath: function () {
      return p;
    },
    extractPathFromFlightRouterState: function () {
      return f;
    },
    extractSourcePageFromFlightRouterState: function () {
      return d;
    },
    getSelectedParams: function () {
      return function e(t, r = {}) {
        for (let n of Object.values(t[1])) {
          let t = n[0],
            a = Array.isArray(t),
            u = a ? t[1] : t;
          u &&
            u !== l.PAGE_SEGMENT_KEY &&
            (a && ("c" === t[2] || "oc" === t[2])
              ? (r[t[0]] = t[1].split("/"))
              : a && (r[t[0]] = t[1]),
            (r = e(n, r)));
        }
        return r;
      };
    },
    segmentToSourcePagePathname: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(56469),
    l = r(78237),
    o = (e) => ("/" === e[0] ? e.slice(1) : e),
    i = (e) => ("string" == typeof e ? ("children" === e ? "" : e) : e[1]),
    s = (e) => {
      if ("string" == typeof e)
        return "children" === e ? "" : e === l.PAGE_SEGMENT_KEY ? "page" : e;
      let [t, , r] = e;
      switch (r) {
        case "c":
          return `[...${t}]`;
        case "ci(..)(..)":
          return `(..)(..)[...${t}]`;
        case "ci(.)":
          return `(.)[...${t}]`;
        case "ci(..)":
          return `(..)[...${t}]`;
        case "ci(...)":
          return `(...)[...${t}]`;
        case "oc":
          return `[[...${t}]]`;
        case "d":
        default:
          return `[${t}]`;
        case "di(..)(..)":
          return `(..)(..)[${t}]`;
        case "di(.)":
          return `(.)[${t}]`;
        case "di(..)":
          return `(..)[${t}]`;
        case "di(...)":
          return `(...)[${t}]`;
      }
    };
  function c(e) {
    return (
      e.reduce((e, t) => ("" === (t = o(t)) || (0, l.isGroupSegment)(t) ? e : `${e}/${t}`), "") ||
      "/"
    );
  }
  function f(e) {
    let t = Array.isArray(e[0]) ? e[0][1] : e[0];
    if (t === l.DEFAULT_SEGMENT_KEY || u.INTERCEPTION_ROUTE_MARKERS.some((e) => t.startsWith(e)))
      return;
    if (t === l.PAGE_SEGMENT_KEY) return "";
    let r = [i(t)],
      n = e[1] ?? {},
      a = n.children ? f(n.children) : void 0;
    if (void 0 !== a) r.push(a);
    else
      for (let [e, t] of Object.entries(n)) {
        if ("children" === e) continue;
        let n = f(t);
        void 0 !== n && r.push(n);
      }
    return c(r);
  }
  function d(e) {
    let t = (function e(t) {
      let r = s(t[0]);
      if (r === l.DEFAULT_SEGMENT_KEY) return;
      if ("page" === r) return [r];
      let n = t[1] ?? {},
        a = n.children ? e(n.children) : void 0;
      if (void 0 !== a) return "" === r ? a : [o(r), ...a];
      for (let [t, a] of Object.entries(n)) {
        if ("children" === t) continue;
        let n = e(a);
        if (void 0 !== n) return "" === r ? n : [o(r), ...n];
      }
    })(e);
    return t ? `/${t.join("/")}` : void 0;
  }
  function p(e, t) {
    let r = (function e(t, r) {
      let [n, a] = t,
        [o, s] = r,
        c = i(n),
        d = i(o);
      if (u.INTERCEPTION_ROUTE_MARKERS.some((e) => c.startsWith(e) || d.startsWith(e))) return "";
      if (
        ("string" == typeof n || "string" == typeof o ? n !== o : n[0] !== o[0] || n[1] !== o[1]) ||
        (n === l.PAGE_SEGMENT_KEY && t[5] !== r[5])
      )
        return f(r) ?? "";
      for (let t in a)
        if (s[t]) {
          let r = e(a[t], s[t]);
          if (null !== r) return `${i(o)}/${r}`;
        }
      return null;
    })(e, t);
    return null == r || "/" === r ? r : c(r.split("/"));
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

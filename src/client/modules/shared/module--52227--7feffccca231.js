// Webpack 52227
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { b: () => a });
  var n = r(62381),
    i = r(64280);
  function a(e) {
    var t;
    if (Array.isArray(e)) return e.map(n.f);
    if ("symbol" == typeof e) return [e];
    e =
      null == (t = e)
        ? ""
        : (function e(t) {
            if ("string" == typeof t) return t;
            if (Array.isArray(t)) return t.map(e).join(",");
            if ((0, i.B)(t)) return t.toString();
            let r = t + "";
            return "0" === r && Object.is(Number(t), -0) ? "-0" : r;
          })(t);
    let r = [],
      a = e.length;
    if (0 === a) return r;
    let o = 0,
      l = "",
      u = "",
      c = !1,
      s = !1,
      f = /^-?\d+(?:\.\d+)?$/;
    for (46 === e.charCodeAt(0) && r.push(""); o < a; ) {
      let t = e[o];
      if (u) "\\" === t && o + 1 < a ? (l += e[++o]) : t === u ? (u = "") : (l += t);
      else if (c)
        if ('"' === t || "'" === t) ((u = t), (s = !0));
        else if ("]" === t) {
          if (((c = !1), !s && l.includes(".") && !f.test(l))) {
            let e = l.split(".");
            for (let t = 0; t < e.length; t++) "" !== e[t] && r.push(e[t]);
          } else r.push(l);
          l = "";
        } else l += t;
      else if ("[" === t) ((c = !0), (s = !1), l && (r.push(l), (l = "")));
      else if ("." === t) {
        l && (r.push(l), (l = ""));
        let t = e[o + 1];
        (void 0 === t || "." === t) && r.push("");
      } else l += t;
      o++;
    }
    return (l && r.push(l), r);
  }
};
export default factory;

// Webpack 15483
const factory = (e, t, r) => {
  r.d(t, { Dp: () => u, u: () => d, Md: () => c, yg: () => a, T: () => s });
  var n = r(12115);
  function l(e) {
    if (null == e) return "";
    if ("string" == typeof e) return e;
    try {
      return JSON.stringify(e);
    } catch {
      return String(e);
    }
  }
  var o = r(95155);
  function i(e) {
    var t;
    return "object" == typeof (t = e?.[0]) && null != t && Array.isArray(t.items);
  }
  function u(e) {
    if (!Array.isArray(e)) return null != e && "null" in e;
    if (i(e)) {
      for (let t of e)
        for (let e of t.items) if (e && null == e.value && null != e.label) return !0;
      return !1;
    }
    for (let t of e) if (t && null == t.value && null != t.label) return !0;
    return !1;
  }
  function a(e, t) {
    if (t && null != e) return t(e) ?? "";
    if (e && "object" == typeof e) {
      if ("label" in e && null != e.label) return String(e.label);
      if ("value" in e) return String(e.value);
    }
    return l(e);
  }
  function s(e, t) {
    return t && null != e
      ? (t(e) ?? "")
      : e && "object" == typeof e && "value" in e && "label" in e
        ? l(e.value)
        : l(e);
  }
  function c(e, t, r) {
    if (r && null != e) return r(e);
    if (e && "object" == typeof e && "label" in e && null != e.label) return e.label;
    if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? a(e, r);
    if (Array.isArray(t)) {
      let n = i(t) ? t.flatMap((e) => e.items) : t;
      if (null == e || "object" != typeof e) {
        let t = n.find((t) => t.value === e);
        return t && null != t.label ? t.label : a(e, r);
      }
      if ("value" in e) {
        let t = n.find((t) => t && t.value === e.value);
        if (t && null != t.label) return t.label;
      }
    }
    return a(e, r);
  }
  function d(e, t, r) {
    return e.reduce(
      (e, l, i) => (
        i > 0 && e.push(", "),
        e.push((0, o.jsx)(n.Fragment, { children: c(l, t, r) }, i)),
        e
      ),
      [],
    );
  }
};
export default factory;

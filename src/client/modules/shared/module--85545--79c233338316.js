// Webpack 85545
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { h8: () => m, qY: () => w });
  var n = r(12115),
    i = r(97921),
    a = r(11058),
    o = r(39168),
    l = r(92191),
    u = r(55359),
    c = r(10483),
    s = r(51531),
    f = r(74254),
    d = ["valueAccessor"],
    h = ["dataKey", "clockWise", "id", "textBreakAll", "zIndex"];
  function p() {
    return (p = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function v(e, t) {
    if (null == e) return {};
    var r,
      n,
      i = (function (e, t) {
        if (null == e) return {};
        var r = {};
        for (var n in e)
          if ({}.hasOwnProperty.call(e, n)) {
            if (-1 !== t.indexOf(n)) continue;
            r[n] = e[n];
          }
        return r;
      })(e, t);
    if (Object.getOwnPropertySymbols) {
      var a = Object.getOwnPropertySymbols(e);
      for (n = 0; n < a.length; n++)
        ((r = a[n]), -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]));
    }
    return i;
  }
  var y = (e) => {
      var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
      if ((0, f.Gt)(t)) return t;
    },
    g = (0, n.createContext)(void 0),
    m = g.Provider,
    b = (0, n.createContext)(void 0);
  function x(e) {
    var t = e.valueAccessor,
      r = void 0 === t ? y : t,
      f = v(e, d),
      m = f.dataKey,
      x = (f.clockWise, f.id),
      w = f.textBreakAll,
      O = f.zIndex,
      A = v(f, h),
      j = (0, n.useContext)(g),
      E = (0, n.useContext)(b),
      M = j || E;
    return M && M.length
      ? n.createElement(
          c.g,
          { zIndex: null != O ? O : s.I.label },
          n.createElement(
            a.W,
            { className: "recharts-label-list" },
            M.map((e, t) => {
              var a,
                c = (0, l.uy)(m) ? r(e, t) : (0, o.kr)(e.payload, m),
                s = (0, l.uy)(x) ? {} : { id: "".concat(x, "-").concat(t) };
              return n.createElement(
                i.JU,
                p({ key: "label-".concat(t) }, (0, u.a)(e), A, s, {
                  fill: null != (a = f.fill) ? a : e.fill,
                  parentViewBox: e.parentViewBox,
                  value: c,
                  textBreakAll: w,
                  viewBox: e.viewBox,
                  index: t,
                  zIndex: 0,
                }),
              );
            }),
          ),
        )
      : null;
  }
  function w(e) {
    var t = e.label;
    return t
      ? !0 === t
        ? n.createElement(x, { key: "labelList-implicit" })
        : n.isValidElement(t) || (0, i.ZY)(t)
          ? n.createElement(x, { key: "labelList-implicit", content: t })
          : "object" == typeof t
            ? n.createElement(x, p({ key: "labelList-implicit" }, t, { type: String(t.type) }))
            : null
      : null;
  }
  (b.Provider, (x.displayName = "LabelList"));
};
export default factory;

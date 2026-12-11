// Webpack 89045
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { I: () => c, U: () => s });
  var n = r(12115),
    i = r(34268),
    a = r(45992),
    o = r(60106),
    l = r(4607);
  function u(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function c(e, t) {
    var r,
      i =
        (function (e) {
          if (Array.isArray(e)) return e;
        })((r = (0, n.useState)(!1))) ||
        (function (e) {
          var t = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
          if (null != t) {
            var r,
              n,
              i,
              a,
              o = [],
              l = !0,
              u = !1;
            try {
              ((i = (t = t.call(e)).next), !1);
              for (; !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length); l = !0);
            } catch (e) {
              ((u = !0), (n = e));
            } finally {
              try {
                if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
              } finally {
                if (u) throw n;
              }
            }
            return o;
          }
        })(r) ||
        (function (e) {
          if (e) {
            if ("string" == typeof e) return u(e, 2);
            var t = {}.toString.call(e).slice(8, -1);
            return (
              "Object" === t && e.constructor && (t = e.constructor.name),
              "Map" === t || "Set" === t
                ? Array.from(e)
                : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                  ? u(e, 2)
                  : void 0
            );
          }
        })(r) ||
        (function () {
          throw TypeError(
            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        })(),
      a = i[0],
      o = i[1];
    return {
      isAnimating: a,
      handleAnimationStart: (0, n.useCallback)(() => {
        ("function" == typeof e && e(), o(!0));
      }, [e]),
      handleAnimationEnd: (0, n.useCallback)(() => {
        ("function" == typeof t && t(), o(!1));
      }, [t]),
    };
  }
  function s(e) {
    var t,
      r = e.animationInput,
      u = e.animationIdPrefix,
      c = e.items,
      s = e.previousItemsRef,
      f = e.isAnimationActive,
      d = e.animationBegin,
      h = e.animationDuration,
      p = e.animationEasing,
      v = e.onAnimationStart,
      y = e.onAnimationEnd,
      g = e.animationInterpolateFn,
      m = e.animationMatchBy,
      b = e.shouldUpdatePreviousRef,
      x = e.children,
      w = e.layout,
      O = (0, a.n)(r, u),
      A = (0, l.U)(O, s),
      j = null != (t = A.startValue) ? t : null,
      E = (0, o.qe)(j, c, null != m ? m : o.hC);
    return n.createElement(
      i.J,
      {
        animationId: O,
        begin: d,
        duration: h,
        isActive: f,
        easing: p,
        onAnimationEnd: y,
        onAnimationStart: v,
        key: O,
      },
      (e) => {
        var t = null == c ? c : g(E, e, w),
          r = b ? b(e) : e > 0;
        return (A.syncStepValue(t, e, r), null == t) ? null : x(t, e, null == j);
      },
    );
  }
};
export default factory;

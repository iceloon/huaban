// Webpack 4607
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { U: () => i });
  var n = r(12115);
  function i(e, t) {
    var r = (0, n.useRef)(e),
      i = (0, n.useRef)(t.current),
      a = (0, n.useRef)(!0);
    r.current !== e && ((r.current = e), (i.current = t.current), (a.current = !1));
    var o = (0, n.useCallback)(
      function (e, r) {
        var n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
        if (0 === r) {
          a.current = !0;
          return;
        }
        (1 === r && (i.current = e), r > 0 && a.current && n && (t.current = e));
      },
      [t],
    );
    return { startValue: i.current, syncStepValue: o };
  }
};
export default factory;

// Webpack 11974
const factory = (e, t, n) => {
  n.d(t, { a: () => s });
  var r = n(12115),
    o = n(47650),
    u = n(99226),
    l = n(93093),
    a = n(7049),
    i = n(76175);
  function s(e, t) {
    let n = r.useRef(null);
    return {
      preFocusGuardRef: n,
      handlePreFocusGuardFocus: function (t) {
        o.flushSync(() => {
          e.setOpen(!1, (0, a.d)(i.Xn, t.nativeEvent, t.currentTarget));
        });
        let r = (0, u.bp)(n.current);
        r?.focus();
      },
      handleFocusTargetFocus: function (n) {
        let r = e.select("positionerElement");
        if (r && (0, u.Qp)(n, r)) e.context.beforeContentFocusGuardRef.current?.focus();
        else {
          o.flushSync(() => {
            e.setOpen(!1, (0, a.d)(i.Xn, n.nativeEvent, n.currentTarget));
          });
          let s = (0, u.Yu)(e.context.triggerFocusTargetRef.current || t.current);
          for (; null !== s && (0, l.gR)(r, s); ) {
            let e = s;
            if ((s = (0, u.vF)(s)) === e) break;
          }
          s?.focus();
        }
      },
    };
  }
};
export default factory;

// Webpack 9569
const factory = (e, t, n) => {
  n.d(t, { k: () => f });
  var r = n(12115),
    o = n(18813),
    u = n(64951),
    l = n(8994),
    a = n(93093),
    i = n(83323),
    s = n(17947),
    c = n(7049),
    d = n(76175);
  function f(e, t = {}) {
    let {
        enabled: n = !0,
        event: p = "click",
        toggle: g = !0,
        ignoreMouse: v = !1,
        stickIfOpen: m = !0,
        touchOpenDelay: y = 0,
        reason: h = d.Ui,
      } = t,
      x = "rootStore" in e ? e.rootStore : e,
      R = x.context.dataRef,
      b = r.useRef(void 0),
      E = (0, o.NR)(),
      S = (0, u.Z)(),
      C = r.useMemo(() => {
        function e(e, t, n, r) {
          let o = (0, c.d)(h, t, n);
          e && "touch" === r && y > 0
            ? S.start(y, () => {
                x.setOpen(!0, o);
              })
            : x.setOpen(e, o);
        }
        function t(e, t, n) {
          let r = R.current.openEvent,
            o = x.select("domReferenceElement") !== t;
          return (!!e && !!o) || !e || !g || (!!r && !!m && !n(r.type));
        }
        return {
          onPointerDown(e) {
            b.current =
              (0, s.Go)(e.pointerType, !0) && (0, s.Pg)(e.nativeEvent) ? "virtual" : e.pointerType;
          },
          onMouseDown(n) {
            let r = b.current,
              o = n.nativeEvent,
              u = x.select("open");
            if (0 !== n.button || "click" === p || ((0, s.Go)(r, !0) && v)) return;
            let l = t(u, n.currentTarget, (e) => "click" === e || "mousedown" === e),
              c = (0, a.EW)(o);
            if ((0, i.$u)(c)) return void e(l, o, c, r);
            let d = n.currentTarget;
            E.request(() => {
              e(l, o, d, r);
            });
          },
          onClick(n) {
            if ("mousedown-only" === p) return;
            let r = b.current;
            if ("mousedown" === p && r) {
              b.current = void 0;
              return;
            }
            ((0, s.Go)(r, !0) && v) ||
              e(
                t(
                  x.select("open"),
                  n.currentTarget,
                  (e) => "click" === e || "mousedown" === e || "keydown" === e || "keyup" === e,
                ),
                n.nativeEvent,
                n.currentTarget,
                r,
              );
          },
          onKeyDown() {
            b.current = void 0;
          },
        };
      }, [R, p, v, h, x, m, g, E, S, y]);
    return r.useMemo(() => (n ? { reference: C } : l.t0), [n, C]);
  }
};
export default factory;

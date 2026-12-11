// Webpack 77805
const factory = (e, t, n) => {
  n.d(t, { i: () => v });
  var r = n(12115),
    i = n(14718),
    o = n(97827),
    l = n(15495),
    u = n(12046),
    s = n(81456),
    c = n(64951),
    a = n(6791),
    f = n(74831),
    d = n(93093),
    p = n(83323),
    g = n(7049),
    h = n(76175);
  let m = o.Md && l.Fp;
  function v(e, t = {}) {
    let { enabled: n = !0, delay: o } = t,
      l = "rootStore" in e ? e.rootStore : e,
      { events: y, dataRef: b } = l.context,
      E = r.useRef(!1),
      x = r.useRef(null),
      w = r.useRef(!0),
      R = (0, c.Z)();
    (r.useEffect(() => {
      let e = l.select("domReferenceElement");
      if (!n) return;
      let t = (0, a.zk)(e);
      return (0, u.g)(
        (0, i.q)(t, "blur", function () {
          let e = l.select("domReferenceElement");
          !l.select("open") &&
            (0, a.sb)(e) &&
            e === (0, d.RS)((0, s.R)(e)) &&
            ((E.current = !0), (x.current = e));
        }),
        m &&
          (0, i.q)(
            t,
            "keydown",
            function () {
              w.current = !0;
            },
            !0,
          ),
        m &&
          (0, i.q)(
            t,
            "pointerdown",
            function () {
              w.current = !1;
            },
            !0,
          ),
      );
    }, [l, n]),
      r.useEffect(() => {
        if (n)
          return (
            y.on("openchange", e),
            () => {
              y.off("openchange", e);
            }
          );
        function e(e) {
          if (e.reason === h.Ui || e.reason === h.jv) {
            let e = l.select("domReferenceElement");
            (0, a.vq)(e) && ((x.current = e), (E.current = !0));
          }
        }
      }, [y, n, l]));
    let T = r.useMemo(() => {
      function e() {
        ((E.current = !1), (x.current = null));
      }
      return {
        onMouseLeave() {
          e();
        },
        onFocus(t) {
          let n = t.currentTarget;
          if (E.current) {
            if (x.current === n) return;
            e();
          }
          let r = (0, d.EW)(t.nativeEvent);
          if ((0, a.vq)(r)) {
            if (m && !t.relatedTarget) {
              if (!w.current && !(0, p.$u)(r)) return;
            } else if (!(0, p.em)(r)) return;
          }
          let i = (0, p.Hi)(t.relatedTarget, l.context.triggerElements),
            { nativeEvent: u, currentTarget: s } = t,
            c = "function" == typeof o ? o() : o;
          (l.select("open") && i) || 0 === c || void 0 === c
            ? l.setOpen(!0, (0, g.d)(h.F4, u, s))
            : R.start(c, () => {
                E.current || l.setOpen(!0, (0, g.d)(h.F4, u, s));
              });
        },
        onBlur(t) {
          e();
          let n = t.relatedTarget,
            r = t.nativeEvent,
            i =
              (0, a.vq)(n) &&
              n.hasAttribute((0, f.F)("focus-guard")) &&
              "outside" === n.getAttribute("data-type");
          R.start(0, () => {
            let e = l.select("domReferenceElement"),
              t = (0, d.RS)((0, s.R)(e));
            if (
              (!n && t === e) ||
              (0, d.gR)(b.current.floatingContext?.refs.floating.current, t) ||
              (0, d.gR)(e, t) ||
              i
            )
              return;
            let o = n ?? t;
            (0, p.Hi)(o, l.context.triggerElements) || l.setOpen(!1, (0, g.d)(h.F4, r));
          });
        },
      };
    }, [b, o, l, R]);
    return r.useMemo(() => (n ? { reference: T, trigger: T } : {}), [n, T]);
  }
};
export default factory;

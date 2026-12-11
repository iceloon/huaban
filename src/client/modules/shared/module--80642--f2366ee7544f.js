// Webpack 80642
const factory = (e, t, n) => {
  n.d(t, { N: () => y });
  var r = n(95155),
    a = n(12115),
    i = n(39551),
    o = n(28819),
    s = n(65239),
    l = n(15131),
    h = n(78757),
    u = n(24866);
  function c(e, t) {
    if ("function" == typeof e) return e(t);
    null != e && (e.current = t);
  }
  class d extends a.Component {
    getSnapshotBeforeUpdate(e) {
      let t = this.props.childRef.current;
      if ((0, h.s)(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
        let e = t.offsetParent,
          n = ((0, h.s)(e) && e.offsetWidth) || 0,
          r = ((0, h.s)(e) && e.offsetHeight) || 0,
          a = getComputedStyle(t),
          i = this.props.sizeRef.current;
        ((i.height = parseFloat(a.height)),
          (i.width = parseFloat(a.width)),
          (i.top = t.offsetTop),
          (i.left = t.offsetLeft),
          (i.right = n - i.width - i.left),
          (i.bottom = r - i.height - i.top),
          (i.direction = a.direction));
      }
      return null;
    }
    componentDidUpdate() {}
    render() {
      return this.props.children;
    }
  }
  function f({ children: e, isPresent: t, anchorX: n, anchorY: i, root: o, pop: s }) {
    let l = (0, a.useId)(),
      h = (0, a.useRef)(null),
      p = (0, a.useRef)({
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        direction: "ltr",
      }),
      { nonce: M } = (0, a.useContext)(u.Q),
      m = (function (...e) {
        return a.useCallback(
          (function (...e) {
            return (t) => {
              let n = !1,
                r = e.map((e) => {
                  let r = c(e, t);
                  return (n || "function" != typeof r || (n = !0), r);
                });
              if (n)
                return () => {
                  for (let t = 0; t < r.length; t++) {
                    let n = r[t];
                    "function" == typeof n ? n() : c(e[t], null);
                  }
                };
            };
          })(...e),
          e,
        );
      })(h, !1 !== s ? (e.props?.ref ?? e?.ref) : void 0);
    return (
      (0, a.useInsertionEffect)(() => {
        let { width: e, height: r, top: a, left: u, right: c, bottom: d, direction: f } = p.current;
        if (t || !1 === s || !h.current || !e || !r) return;
        let m = "rtl" === f,
          g = "left" === n ? (m ? `right: ${c}` : `left: ${u}`) : m ? `left: ${u}` : `right: ${c}`,
          v = "bottom" === i ? `bottom: ${d}` : `top: ${a}`;
        h.current.dataset.motionPopId = l;
        let y = document.createElement("style");
        M && (y.nonce = M);
        let x = o ?? document.head;
        return (
          x.appendChild(y),
          y.sheet &&
            y.sheet.insertRule(`
          [data-motion-pop-id="${l}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${r}px !important;
            ${g}px !important;
            ${v}px !important;
          }
        `),
          () => {
            (h.current?.removeAttribute("data-motion-pop-id"), x.contains(y) && x.removeChild(y));
          }
        );
      }, [t]),
      (0, r.jsx)(d, {
        isPresent: t,
        childRef: h,
        sizeRef: p,
        pop: s,
        children: !1 === s ? e : a.cloneElement(e, { ref: m }),
      })
    );
  }
  let p = ({
    children: e,
    initial: t,
    isPresent: n,
    onExitComplete: i,
    custom: h,
    presenceAffectsLayout: u,
    mode: c,
    anchorX: d,
    anchorY: p,
    root: m,
  }) => {
    let g = (0, o.M)(M),
      v = (0, a.useId)(),
      y = (0, a.useRef)(n),
      x = (0, a.useRef)(i);
    (0, s.E)(() => {
      ((y.current = n), (x.current = i));
    });
    let b = !0,
      w = (0, a.useMemo)(
        () => (
          (b = !1),
          {
            id: v,
            initial: t,
            isPresent: n,
            custom: h,
            onExitComplete: (e) => {
              for (let t of (g.set(e, !0), g.values())) if (!t) return;
              i && i();
            },
            register: (e) => (
              g.set(e, !1),
              () => {
                (g.delete(e), y.current || g.size || x.current?.());
              }
            ),
          }
        ),
        [n, g, i],
      );
    return (
      u && b && (w = { ...w }),
      (0, a.useMemo)(() => {
        g.forEach((e, t) => g.set(t, !1));
      }, [n]),
      a.useEffect(() => {
        n || g.size || !i || i();
      }, [n]),
      (e = (0, r.jsx)(f, {
        pop: "popLayout" === c,
        isPresent: n,
        anchorX: d,
        anchorY: p,
        root: m,
        children: e,
      })),
      (0, r.jsx)(l.t.Provider, { value: w, children: e })
    );
  };
  function M() {
    return new Map();
  }
  var m = n(79196);
  let g = (e) => e.key || "";
  function v(e) {
    let t = [];
    return (
      a.Children.forEach(e, (e) => {
        (0, a.isValidElement)(e) && t.push(e);
      }),
      t
    );
  }
  let y = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: l,
    presenceAffectsLayout: h = !0,
    mode: u = "sync",
    propagate: c = !1,
    anchorX: d = "left",
    anchorY: f = "top",
    root: M,
  }) => {
    let [y, x] = (0, m.xQ)(c),
      b = (0, a.useMemo)(() => v(e), [e]),
      w = c && !y ? [] : b.map(g),
      k = (0, a.useRef)(!0),
      P = (0, a.useRef)(b),
      R = (0, o.M)(() => new Map()),
      z = (0, a.useRef)(new Set()),
      [D, E] = (0, a.useState)(b),
      [I, A] = (0, a.useState)(b);
    (0, s.E)(() => {
      ((k.current = !1), (P.current = b));
      for (let e = 0; e < I.length; e++) {
        let t = g(I[e]);
        w.includes(t) ? (R.delete(t), z.current.delete(t)) : !0 !== R.get(t) && R.set(t, !1);
      }
    }, [I, w.length, w.join("-")]);
    let S = [];
    if (b !== D) {
      let e = [...b];
      for (let t = 0; t < I.length; t++) {
        let n = I[t],
          r = g(n);
        w.includes(r) || (e.splice(t, 0, n), S.push(n));
      }
      return ("wait" === u && S.length && (e = S), A(v(e)), E(b), null);
    }
    let { forceRender: C } = (0, a.useContext)(i.L);
    return (0, r.jsx)(r.Fragment, {
      children: I.map((e) => {
        let a = g(e),
          i = (!c || !!y) && (b === I || w.includes(a));
        return (0, r.jsx)(
          p,
          {
            isPresent: i,
            initial: (!k.current || !!n) && void 0,
            custom: t,
            presenceAffectsLayout: h,
            mode: u,
            root: M,
            onExitComplete: i
              ? void 0
              : () => {
                  if (z.current.has(a) || !R.has(a)) return;
                  (z.current.add(a), R.set(a, !0));
                  let e = !0;
                  (R.forEach((t) => {
                    t || (e = !1);
                  }),
                    e && (C?.(), A(P.current), c && x?.(), l && l()));
                },
            anchorX: d,
            anchorY: f,
            children: e,
          },
          a,
        );
      }),
    });
  };
};
export default factory;

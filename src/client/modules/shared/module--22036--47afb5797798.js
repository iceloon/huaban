// Webpack 22036
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Gq: () => m, u0: () => y, yp: () => f });
  var r = n(95155),
    i = n(83102),
    o = n(27394);
  n(24167);
  var s = n(12115),
    a = n(67877),
    l = n(67863),
    d = n(26065),
    c = n(54939),
    u = n(28879),
    h = n(16038),
    p = n(1015);
  let f = (0, s.memo)(function ({
      id: e,
      shape: t,
      util: n,
      index: u,
      backgroundIndex: f,
      opacity: b,
    }) {
      let x = (0, l.hG)(),
        { ShapeErrorFallback: v, ShapeWrapper: w } = (0, a.B)(),
        S = (0, s.useRef)(null),
        k = (0, s.useRef)(null);
      (0, s.useEffect)(
        () =>
          (0, i.wv)("load fonts", () => {
            let t = x.fonts.getShapeFontFaces(e);
            x.fonts.requestFonts(t);
          }),
        [x, e],
      );
      let C = (0, s.useRef)({ transform: "", clipPath: "none", width: 0, height: 0, x: 0, y: 0 });
      ((0, o.lX)(
        "set shape stuff",
        () => {
          let t = x.getShape(e);
          if (!t) return;
          let n = C.current,
            r = x.getShapeClipPath(e) ?? "none";
          r !== n.clipPath &&
            ((0, h.$h)(S.current, "clip-path", r),
            (0, h.$h)(k.current, "clip-path", r),
            (n.clipPath = r));
          let i = x.getShapePageTransform(e),
            o = c.V.toCssString(i),
            s = x.getShapeGeometry(t).bounds;
          o !== n.transform &&
            ((0, h.$h)(S.current, "transform", o),
            (0, h.$h)(k.current, "transform", o),
            (n.transform = o));
          let a = Math.max(s.width, 1),
            l = Math.max(s.height, 1);
          (a !== n.width || l !== n.height) &&
            ((0, h.$h)(S.current, "width", a + "px"),
            (0, h.$h)(S.current, "height", l + "px"),
            (0, h.$h)(k.current, "width", a + "px"),
            (0, h.$h)(k.current, "height", l + "px"),
            (n.width = a),
            (n.height = l));
        },
        [x],
      ),
        (0, s.useLayoutEffect)(() => {
          let e = S.current,
            t = k.current;
          ((0, h.$h)(e, "opacity", b),
            (0, h.$h)(t, "opacity", b),
            (0, h.$h)(e, "z-index", u),
            (0, h.$h)(t, "z-index", f));
        }, [b, u, f]));
      let { register: T, unregister: P } = (0, d.R)();
      (0, s.useLayoutEffect)(() => {
        let t = S.current;
        if (!t) return;
        let n = x.getCulledShapes().has(e);
        return (
          T(e, t, k.current, n),
          () => {
            P(e);
          }
        );
      }, [x, e, T, P]);
      let E = (0, s.useCallback)(
        (e) => x.annotateError(e, { origin: "shape", willCrashApp: !1 }),
        [x],
      );
      return t && w
        ? (0, r.jsxs)(r.Fragment, {
            children: [
              n.backgroundComponent &&
                (0, r.jsx)(w, {
                  ref: k,
                  shape: t,
                  isBackground: !0,
                  children: (0, r.jsx)(p.p, {
                    fallback: v,
                    onError: E,
                    children: (0, r.jsx)(y, { shape: t, util: n }),
                  }),
                }),
              (0, r.jsxs)(w, {
                ref: S,
                shape: t,
                isBackground: !1,
                children: [
                  (0, r.jsx)(p.p, {
                    fallback: v,
                    onError: E,
                    children: (0, r.jsx)(m, { shape: t, util: n }),
                  }),
                  n.getAppOwnedElement && (0, r.jsx)(g, { id: e, util: n }),
                ],
              }),
            ],
          })
        : null;
    }),
    g = (0, s.memo)(function ({ id: e, util: t }) {
      let n = (0, l.hG)(),
        i = (0, s.useRef)(null);
      return (
        (0, s.useLayoutEffect)(() => {
          let r = i.current;
          if (!r) return;
          let o = n.getShape(e);
          if (!o) return;
          let s = t.getAppOwnedElement?.(o);
          if (s)
            return (
              s.isConnected,
              s.parentNode !== r && (0, h.MM)(r, s),
              () => {
                let r = n.getShape(e) ?? o;
                t.onReleaseAppOwnedElement?.(r, s);
              }
            );
        }, [n, e, t]),
        (0, r.jsx)("div", { ref: i, className: "tl-content-slot", draggable: !1 })
      );
    }),
    m = (0, s.memo)(
      function ({ shape: e, util: t }) {
        return (0, o.A1)(
          "InnerShape:" + e.type,
          () => t.component(t.editor.store.unsafeGetWithoutCapture(e.id)),
          [t, e.id],
        );
      },
      (e, t) => (0, u.E)(e.shape, t.shape) && e.util === t.util,
    ),
    y = (0, s.memo)(
      function ({ shape: e, util: t }) {
        return (0, o.A1)(
          "InnerShape:" + e.type,
          () => t.backgroundComponent?.(t.editor.store.unsafeGetWithoutCapture(e.id)),
          [t, e.id],
        );
      },
      (e, t) =>
        e.shape.props === t.shape.props && e.shape.meta === t.shape.meta && e.util === t.util,
    );
};
export default factory;

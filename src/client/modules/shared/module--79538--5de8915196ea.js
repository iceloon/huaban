// Webpack 79538
const factory = (e, t, n) => {
  n.d(t, {
    UE: () => A,
    ll: () => P,
    rD: () => D,
    UU: () => I,
    jD: () => M,
    ER: () => L,
    cY: () => O,
    iD: () => S,
    BN: () => k,
    Ej: () => q,
  });
  var r = n(92681);
  function i(e, t, n) {
    let i,
      { reference: o, floating: l } = e,
      u = (0, r.TV)(t),
      s = (0, r.Dz)(t),
      c = (0, r.sq)(s),
      a = (0, r.C0)(t),
      f = o.x + o.width / 2 - l.width / 2,
      d = o.y + o.height / 2 - l.height / 2,
      p = o[c] / 2 - l[c] / 2;
    switch (a) {
      case "top":
        i = { x: f, y: o.y - l.height };
        break;
      case "bottom":
        i = { x: f, y: o.y + o.height };
        break;
      case "right":
        i = { x: o.x + o.width, y: d };
        break;
      case "left":
        i = { x: o.x - l.width, y: d };
        break;
      default:
        i = { x: o.x, y: o.y };
    }
    let g = (0, r.Sg)(t);
    return (g && (i[s] += p * ("end" === g ? 1 : -1) * (n && "y" === u ? -1 : 1)), i);
  }
  async function o(e, t) {
    var n;
    void 0 === t && (t = {});
    let { x: i, y: o, platform: l, rects: u, elements: s, strategy: c } = e,
      {
        boundary: a = "clippingAncestors",
        rootBoundary: f = "viewport",
        elementContext: d = "floating",
        altBoundary: p = !1,
        padding: g = 0,
      } = (0, r._3)(t, e),
      h = (0, r.nI)(g),
      m = s[p ? ("floating" === d ? "reference" : "floating") : d],
      v = (0, r.B1)(
        await l.getClippingRect({
          element:
            null == (n = await (null == l.isElement ? void 0 : l.isElement(m))) || n
              ? m
              : m.contextElement ||
                (await (null == l.getDocumentElement ? void 0 : l.getDocumentElement(s.floating))),
          boundary: a,
          rootBoundary: f,
          strategy: c,
        }),
      ),
      y =
        "floating" === d
          ? { x: i, y: o, width: u.floating.width, height: u.floating.height }
          : u.reference,
      b = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(s.floating)),
      E = ((await (null == l.isElement ? void 0 : l.isElement(b))) &&
        (await (null == l.getScale ? void 0 : l.getScale(b)))) || { x: 1, y: 1 },
      x = (0, r.B1)(
        l.convertOffsetParentRelativeRectToViewportRelativeRect
          ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({
              elements: s,
              rect: y,
              offsetParent: b,
              strategy: c,
            })
          : y,
      );
    return {
      top: (v.top - x.top + h.top) / E.y,
      bottom: (x.bottom - v.bottom + h.bottom) / E.y,
      left: (v.left - x.left + h.left) / E.x,
      right: (x.right - v.right + h.right) / E.x,
    };
  }
  let l = async (e, t, n) => {
    let { placement: r = "bottom", strategy: l = "absolute", middleware: u = [], platform: s } = n,
      c = s.detectOverflow ? s : { ...s, detectOverflow: o },
      a = await (null == s.isRTL ? void 0 : s.isRTL(t)),
      f = await s.getElementRects({ reference: e, floating: t, strategy: l }),
      { x: d, y: p } = i(f, r, a),
      g = r,
      h = 0,
      m = {};
    for (let n = 0; n < u.length; n++) {
      let o = u[n];
      if (!o) continue;
      let { name: v, fn: y } = o,
        {
          x: b,
          y: E,
          data: x,
          reset: w,
        } = await y({
          x: d,
          y: p,
          initialPlacement: r,
          placement: g,
          strategy: l,
          middlewareData: m,
          rects: f,
          platform: c,
          elements: { reference: e, floating: t },
        });
      ((d = null != b ? b : d),
        (p = null != E ? E : p),
        (m[v] = { ...m[v], ...x }),
        w &&
          h < 50 &&
          (h++,
          "object" == typeof w &&
            (w.placement && (g = w.placement),
            w.rects &&
              (f =
                !0 === w.rects
                  ? await s.getElementRects({ reference: e, floating: t, strategy: l })
                  : w.rects),
            ({ x: d, y: p } = i(f, g, a))),
          (n = -1)));
    }
    return { x: d, y: p, placement: g, strategy: l, middlewareData: m };
  };
  function u(e, t) {
    return {
      top: e.top - t.height,
      right: e.right - t.width,
      bottom: e.bottom - t.height,
      left: e.left - t.width,
    };
  }
  function s(e) {
    return r.r_.some((t) => e[t] >= 0);
  }
  let c = new Set(["left", "top"]);
  async function a(e, t) {
    let { placement: n, platform: i, elements: o } = e,
      l = await (null == i.isRTL ? void 0 : i.isRTL(o.floating)),
      u = (0, r.C0)(n),
      s = (0, r.Sg)(n),
      a = "y" === (0, r.TV)(n),
      f = c.has(u) ? -1 : 1,
      d = l && a ? -1 : 1,
      p = (0, r._3)(t, e),
      {
        mainAxis: g,
        crossAxis: h,
        alignmentAxis: m,
      } = "number" == typeof p
        ? { mainAxis: p, crossAxis: 0, alignmentAxis: null }
        : {
            mainAxis: p.mainAxis || 0,
            crossAxis: p.crossAxis || 0,
            alignmentAxis: p.alignmentAxis,
          };
    return (
      s && "number" == typeof m && (h = "end" === s ? -1 * m : m),
      a ? { x: h * d, y: g * f } : { x: g * f, y: h * d }
    );
  }
  var f = n(6791);
  function d(e) {
    let t = (0, f.L9)(e),
      n = parseFloat(t.width) || 0,
      i = parseFloat(t.height) || 0,
      o = (0, f.sb)(e),
      l = o ? e.offsetWidth : n,
      u = o ? e.offsetHeight : i,
      s = (0, r.LI)(n) !== l || (0, r.LI)(i) !== u;
    return (s && ((n = l), (i = u)), { width: n, height: i, $: s });
  }
  function p(e) {
    return (0, f.vq)(e) ? e : e.contextElement;
  }
  function g(e) {
    let t = p(e);
    if (!(0, f.sb)(t)) return (0, r.Jx)(1);
    let n = t.getBoundingClientRect(),
      { width: i, height: o, $: l } = d(t),
      u = (l ? (0, r.LI)(n.width) : n.width) / i,
      s = (l ? (0, r.LI)(n.height) : n.height) / o;
    return (
      (u && Number.isFinite(u)) || (u = 1),
      (s && Number.isFinite(s)) || (s = 1),
      { x: u, y: s }
    );
  }
  let h = (0, r.Jx)(0);
  function m(e) {
    let t = (0, f.zk)(e);
    return (0, f.Tc)() && t.visualViewport
      ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop }
      : h;
  }
  function v(e, t, n, i) {
    var o;
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    let l = e.getBoundingClientRect(),
      u = p(e),
      s = (0, r.Jx)(1);
    t && (i ? (0, f.vq)(i) && (s = g(i)) : (s = g(e)));
    let c = (void 0 === (o = n) && (o = !1), i && o && i === (0, f.zk)(u)) ? m(u) : (0, r.Jx)(0),
      a = (l.left + c.x) / s.x,
      d = (l.top + c.y) / s.y,
      h = l.width / s.x,
      v = l.height / s.y;
    if (u && i) {
      let e = (0, f.zk)(u),
        t = (0, f.vq)(i) ? (0, f.zk)(i) : i,
        n = e,
        r = (0, f._m)(n);
      for (; r && t !== n; ) {
        let e = g(r),
          t = r.getBoundingClientRect(),
          i = (0, f.L9)(r),
          o = t.left + (r.clientLeft + parseFloat(i.paddingLeft)) * e.x,
          l = t.top + (r.clientTop + parseFloat(i.paddingTop)) * e.y;
        ((a *= e.x),
          (d *= e.y),
          (h *= e.x),
          (v *= e.y),
          (a += o),
          (d += l),
          (n = (0, f.zk)(r)),
          (r = (0, f._m)(n)));
      }
    }
    return (0, r.B1)({ width: h, height: v, x: a, y: d });
  }
  function y(e, t) {
    let n = (0, f.CP)(e).scrollLeft;
    return t ? t.left + n : v((0, f.ep)(e)).left + n;
  }
  function b(e, t) {
    let n = e.getBoundingClientRect();
    return { x: n.left + t.scrollLeft - y(e, n), y: n.top + t.scrollTop };
  }
  function E(e, t, n) {
    var i;
    let o;
    if ("viewport" === t || "layoutViewport" === t)
      o = (function (e, t, n) {
        void 0 === n && (n = "viewport");
        let r = "layoutViewport" === n,
          i = (0, f.zk)(e),
          o = (0, f.ep)(e),
          l = i.visualViewport,
          u = o.clientWidth,
          s = o.clientHeight,
          c = 0,
          a = 0;
        if (l) {
          let e = !(0, f.Tc)() || "fixed" === t;
          r
            ? e || ((c = -l.offsetLeft), (a = -l.offsetTop))
            : ((u = l.width), (s = l.height), e && ((c = l.offsetLeft), (a = l.offsetTop)));
        }
        if (0 >= y(o)) {
          let e = o.ownerDocument,
            t = e.body,
            n = getComputedStyle(t),
            r =
              ("CSS1Compat" === e.compatMode &&
                parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
              0,
            i = Math.abs(o.clientWidth - t.clientWidth - r),
            l = "stable both-edges" === getComputedStyle(o).scrollbarGutter ? i / 2 : i;
          l <= 25 && (u -= l);
        }
        return { width: u, height: s, x: c, y: a };
      })(e, n, t);
    else if ("document" === t) {
      let t, n, l, u, s, c;
      ((i = (0, f.ep)(e)),
        (t = (0, f.CP)(i)),
        (n = i.ownerDocument.body),
        (l = (0, r.T9)(i.scrollWidth, i.clientWidth, n.scrollWidth, n.clientWidth)),
        (u = (0, r.T9)(i.scrollHeight, i.clientHeight, n.scrollHeight, n.clientHeight)),
        (s = -t.scrollLeft + y(i)),
        (c = -t.scrollTop),
        "rtl" === (0, f.L9)(n).direction && (s += (0, r.T9)(i.clientWidth, n.clientWidth) - l),
        (o = { width: l, height: u, x: s, y: c }));
    } else if ((0, f.vq)(t)) {
      let e, r, i, l, u, s;
      ((r = (e = v(t, !0, "fixed" === n)).top + t.clientTop),
        (i = e.left + t.clientLeft),
        (l = g(t)),
        (u = t.clientWidth * l.x),
        (s = t.clientHeight * l.y),
        (o = { width: u, height: s, x: i * l.x, y: r * l.y }));
    } else {
      let n = m(e);
      o = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
    }
    return (0, r.B1)(o);
  }
  function x(e) {
    return "static" === (0, f.L9)(e).position;
  }
  function w(e, t) {
    if (!(0, f.sb)(e) || "fixed" === (0, f.L9)(e).position) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return ((0, f.ep)(e) === n && (n = n.ownerDocument.body), n);
  }
  function R(e, t) {
    let n = (0, f.zk)(e);
    if ((0, f.Tf)(e)) return n;
    if (!(0, f.sb)(e)) {
      let t = (0, f.$4)(e);
      for (; t && !(0, f.eu)(t); ) {
        if ((0, f.vq)(t) && !x(t)) return t;
        t = (0, f.$4)(t);
      }
      return n;
    }
    let r = w(e, t);
    for (; r && (0, f.Lv)(r) && x(r); ) r = w(r, t);
    return r && (0, f.eu)(r) && x(r) && !(0, f.sQ)(r) ? n : r || (0, f.gJ)(e) || n;
  }
  let T = async function (e) {
      let t = this.getOffsetParent || R,
        n = this.getDimensions,
        i = await n(e.floating);
      return {
        reference: (function (e, t, n) {
          let i = (0, f.sb)(t),
            o = (0, f.ep)(t),
            l = "fixed" === n,
            u = v(e, !0, l, t),
            s = { scrollLeft: 0, scrollTop: 0 },
            c = (0, r.Jx)(0);
          if ((i || !l) && (("body" !== (0, f.mq)(t) || (0, f.ZU)(o)) && (s = (0, f.CP)(t)), i)) {
            let e = v(t, !0, l, t);
            ((c.x = e.x + t.clientLeft), (c.y = e.y + t.clientTop));
          }
          !i && o && (c.x = y(o));
          let a = !o || i || l ? (0, r.Jx)(0) : b(o, s);
          return {
            x: u.left + s.scrollLeft - c.x - a.x,
            y: u.top + s.scrollTop - c.y - a.y,
            width: u.width,
            height: u.height,
          };
        })(e.reference, await t(e.floating), e.strategy),
        floating: { x: 0, y: 0, width: i.width, height: i.height },
      };
    },
    S = {
      convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
        let { elements: t, rect: n, offsetParent: i, strategy: o } = e,
          l = "fixed" === o,
          u = (0, f.ep)(i),
          s = !!t && (0, f.Tf)(t.floating);
        if (i === u || (s && l)) return n;
        let c = { scrollLeft: 0, scrollTop: 0 },
          a = (0, r.Jx)(1),
          d = (0, r.Jx)(0),
          p = (0, f.sb)(i);
        if ((p || !l) && (("body" !== (0, f.mq)(i) || (0, f.ZU)(u)) && (c = (0, f.CP)(i)), p)) {
          let e = v(i);
          ((a = g(i)), (d.x = e.x + i.clientLeft), (d.y = e.y + i.clientTop));
        }
        let h = !u || p || l ? (0, r.Jx)(0) : b(u, c);
        return {
          width: n.width * a.x,
          height: n.height * a.y,
          x: n.x * a.x - c.scrollLeft * a.x + d.x + h.x,
          y: n.y * a.y - c.scrollTop * a.y + d.y + h.y,
        };
      },
      getDocumentElement: f.ep,
      getClippingRect: function (e) {
        let { element: t, boundary: n, rootBoundary: i, strategy: o } = e,
          l = [
            ...("clippingAncestors" === n
              ? (0, f.Tf)(t)
                ? []
                : (function (e, t) {
                    let n = t.get(e);
                    if (n) return n;
                    let r = (0, f.v9)(e, [], !1).filter(
                        (e) => (0, f.vq)(e) && "body" !== (0, f.mq)(e),
                      ),
                      i = null,
                      o = "fixed" === (0, f.L9)(e).position,
                      l = o ? (0, f.$4)(e) : e;
                    for (; (0, f.vq)(l) && !(0, f.eu)(l); ) {
                      let e = (0, f.L9)(l),
                        t = (0, f.sQ)(l),
                        n = i ? i.position : o ? "fixed" : "";
                      (t || ("fixed" !== n && ("absolute" !== n || "static" !== e.position))
                        ? (i = e)
                        : (r = r.filter((e) => e !== l)),
                        (l = (0, f.$4)(l)));
                    }
                    return (t.set(e, r), r);
                  })(t, this._c)
              : [].concat(n)),
            i,
          ],
          u = E(t, l[0], o),
          s = u.top,
          c = u.right,
          a = u.bottom,
          d = u.left;
        for (let e = 1; e < l.length; e++) {
          let n = E(t, l[e], o);
          ((s = (0, r.T9)(n.top, s)),
            (c = (0, r.jk)(n.right, c)),
            (a = (0, r.jk)(n.bottom, a)),
            (d = (0, r.T9)(n.left, d)));
        }
        return { width: c - d, height: a - s, x: d, y: s };
      },
      getOffsetParent: R,
      getElementRects: T,
      getClientRects: function (e) {
        return e.getClientRects ? Array.from(e.getClientRects()) : [];
      },
      getDimensions: function (e) {
        let { width: t, height: n } = d(e);
        return { width: t, height: n };
      },
      getScale: g,
      isElement: f.vq,
      isRTL: function (e) {
        return "rtl" === (0, f.L9)(e).direction;
      },
    };
  function C(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
  }
  function P(e, t, n, i) {
    let o;
    void 0 === i && (i = {});
    let {
        ancestorScroll: l = !0,
        ancestorResize: u = !0,
        elementResize: s = "function" == typeof ResizeObserver,
        layoutShift: c = "function" == typeof IntersectionObserver,
        animationFrame: a = !1,
      } = i,
      d = p(e),
      g = l || u ? [...(d ? (0, f.v9)(d) : []), ...(t ? (0, f.v9)(t) : [])] : [];
    g.forEach((e) => {
      (l && e.addEventListener("scroll", n), u && e.addEventListener("resize", n));
    });
    let h =
        d && c
          ? (function (e, t, n) {
              let i,
                o = null,
                l = (0, f.ep)(e);
              function u() {
                var e;
                (clearTimeout(i), null == (e = o) || e.disconnect(), (o = null));
              }
              function s(n, c) {
                (void 0 === n && (n = !1), void 0 === c && (c = 1), u());
                let a = e.getBoundingClientRect(),
                  { left: f, top: d, width: p, height: g } = a;
                if ((n || t(), !p || !g)) return;
                let h = {
                    rootMargin:
                      -(0, r.RI)(d) +
                      "px " +
                      -(0, r.RI)(l.clientWidth - (f + p)) +
                      "px " +
                      -(0, r.RI)(l.clientHeight - (d + g)) +
                      "px " +
                      -(0, r.RI)(f) +
                      "px",
                    threshold: (0, r.T9)(0, (0, r.jk)(1, c)) || 1,
                  },
                  m = !0;
                function v(t) {
                  let n = t[0].intersectionRatio;
                  if (!C(a, e.getBoundingClientRect())) return s();
                  if (n !== c) {
                    if (!m) return s();
                    n
                      ? s(!1, n)
                      : (i = setTimeout(() => {
                          s(!1, 1e-7);
                        }, 1e3));
                  }
                  m = !1;
                }
                try {
                  o = new IntersectionObserver(v, { ...h, root: l.ownerDocument });
                } catch (e) {
                  o = new IntersectionObserver(v, h);
                }
                o.observe(e);
              }
              let c = (0, f.zk)(e),
                a = () => s(n);
              return (
                c.addEventListener("resize", a),
                s(!0),
                () => {
                  (c.removeEventListener("resize", a), u());
                }
              );
            })(d, n, u)
          : null,
      m = -1,
      y = null;
    s &&
      ((y = new ResizeObserver((e) => {
        let [r] = e;
        (r &&
          r.target === d &&
          y &&
          t &&
          (y.unobserve(t),
          cancelAnimationFrame(m),
          (m = requestAnimationFrame(() => {
            var e;
            null == (e = y) || e.observe(t);
          }))),
          n());
      })),
      d && !a && y.observe(d),
      t && y.observe(t));
    let b = a ? v(e) : null;
    return (
      a &&
        (function t() {
          let r = v(e);
          (b && !C(b, r) && n(), (b = r), (o = requestAnimationFrame(t)));
        })(),
      n(),
      () => {
        var e;
        (g.forEach((e) => {
          (l && e.removeEventListener("scroll", n), u && e.removeEventListener("resize", n));
        }),
          null == h || h(),
          null == (e = y) || e.disconnect(),
          (y = null),
          a && cancelAnimationFrame(o));
      }
    );
  }
  let O = function (e) {
      return (
        void 0 === e && (e = 0),
        {
          name: "offset",
          options: e,
          async fn(t) {
            var n, r;
            let { x: i, y: o, placement: l, middlewareData: u } = t,
              s = await a(t, e);
            return l === (null == (n = u.offset) ? void 0 : n.placement) &&
              null != (r = u.arrow) &&
              r.alignmentOffset
              ? {}
              : { x: i + s.x, y: o + s.y, data: { ...s, placement: l } };
          },
        }
      );
    },
    k = function (e) {
      return (
        void 0 === e && (e = {}),
        {
          name: "shift",
          options: e,
          async fn(t) {
            let { x: n, y: i, placement: o, platform: l } = t,
              {
                mainAxis: u = !0,
                crossAxis: s = !1,
                limiter: c = {
                  fn: (e) => {
                    let { x: t, y: n } = e;
                    return { x: t, y: n };
                  },
                },
                ...a
              } = (0, r._3)(e, t),
              f = { x: n, y: i },
              d = await l.detectOverflow(t, a),
              p = (0, r.TV)(o),
              g = (0, r.PG)(p),
              h = f[g],
              m = f[p],
              v = (e, t) =>
                (0, r.qE)(
                  t + d["y" === e ? "top" : "left"],
                  t,
                  t - d["y" === e ? "bottom" : "right"],
                );
            (u && (h = v(g, h)), s && (m = v(p, m)));
            let y = c.fn({ ...t, [g]: h, [p]: m });
            return { ...y, data: { x: y.x - n, y: y.y - i, enabled: { [g]: u, [p]: s } } };
          },
        }
      );
    },
    I = function (e) {
      return (
        void 0 === e && (e = {}),
        {
          name: "flip",
          options: e,
          async fn(t) {
            var n, i, o, l, u;
            let {
                placement: s,
                middlewareData: c,
                rects: a,
                initialPlacement: f,
                platform: d,
                elements: p,
              } = t,
              {
                mainAxis: g = !0,
                crossAxis: h = !0,
                fallbackPlacements: m,
                fallbackStrategy: v = "bestFit",
                fallbackAxisSideDirection: y = "none",
                flipAlignment: b = !0,
                ...E
              } = (0, r._3)(e, t);
            if (null != (n = c.arrow) && n.alignmentOffset) return {};
            let x = (0, r.C0)(s),
              w = (0, r.TV)(f),
              R = (0, r.C0)(f) === f,
              T = await (null == d.isRTL ? void 0 : d.isRTL(p.floating)),
              S = m || (R || !b ? [(0, r.bV)(f)] : (0, r.WJ)(f)),
              C = "none" !== y;
            !m && C && S.push(...(0, r.lP)(f, b, y, T));
            let P = [f, ...S],
              O = await d.detectOverflow(t, E),
              k = [],
              I = (null == (i = c.flip) ? void 0 : i.overflows) || [];
            if ((g && k.push(O[x]), h)) {
              let e = (0, r.w7)(s, a, T);
              k.push(O[e[0]], O[e[1]]);
            }
            if (((I = [...I, { placement: s, overflows: k }]), !k.every((e) => e <= 0))) {
              let e = ((null == (o = c.flip) ? void 0 : o.index) || 0) + 1,
                t = P[e];
              if (
                t &&
                ("alignment" !== h ||
                  w === (0, r.TV)(t) ||
                  I.every((e) => (0, r.TV)(e.placement) !== w || e.overflows[0] > 0))
              )
                return { data: { index: e, overflows: I }, reset: { placement: t } };
              let n =
                null ==
                (l = I.filter((e) => e.overflows[0] <= 0).sort(
                  (e, t) => e.overflows[1] - t.overflows[1],
                )[0])
                  ? void 0
                  : l.placement;
              if (!n)
                switch (v) {
                  case "bestFit": {
                    let e =
                      null ==
                      (u = I.filter((e) => {
                        if (C) {
                          let t = (0, r.TV)(e.placement);
                          return t === w || "y" === t;
                        }
                        return !0;
                      })
                        .map((e) => [
                          e.placement,
                          e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0),
                        ])
                        .sort((e, t) => e[1] - t[1])[0])
                        ? void 0
                        : u[0];
                    e && (n = e);
                    break;
                  }
                  case "initialPlacement":
                    n = f;
                }
              if (s !== n) return { reset: { placement: n } };
            }
            return {};
          },
        }
      );
    },
    q = function (e) {
      return (
        void 0 === e && (e = {}),
        {
          name: "size",
          options: e,
          async fn(t) {
            let n,
              i,
              { placement: o, rects: l, platform: u, elements: s } = t,
              { apply: c = () => {}, ...a } = (0, r._3)(e, t),
              f = await u.detectOverflow(t, a),
              d = (0, r.C0)(o),
              p = (0, r.Sg)(o),
              g = "y" === (0, r.TV)(o),
              { width: h, height: m } = l.floating;
            "top" === d || "bottom" === d
              ? ((n = d),
                (i =
                  p === ((await (null == u.isRTL ? void 0 : u.isRTL(s.floating))) ? "start" : "end")
                    ? "left"
                    : "right"))
              : ((i = d), (n = "end" === p ? "top" : "bottom"));
            let v = m - f.top - f.bottom,
              y = h - f.left - f.right,
              b = (0, r.jk)(m - f[n], v),
              E = (0, r.jk)(h - f[i], y),
              x = t.middlewareData.shift,
              w = !x,
              R = b,
              T = E;
            (null != x && x.enabled.x && (T = y),
              null != x && x.enabled.y && (R = v),
              w &&
                !p &&
                (g
                  ? (T = h - 2 * (0, r.T9)(f.left, f.right))
                  : (R = m - 2 * (0, r.T9)(f.top, f.bottom))),
              await c({ ...t, availableWidth: T, availableHeight: R }));
            let S = await u.getDimensions(s.floating);
            return h !== S.width || m !== S.height ? { reset: { rects: !0 } } : {};
          },
        }
      );
    },
    M = function (e) {
      return (
        void 0 === e && (e = {}),
        {
          name: "hide",
          options: e,
          async fn(t) {
            let { rects: n, platform: i } = t,
              { strategy: o = "referenceHidden", ...l } = (0, r._3)(e, t);
            switch (o) {
              case "referenceHidden": {
                let e = u(
                  await i.detectOverflow(t, { ...l, elementContext: "reference" }),
                  n.reference,
                );
                return { data: { referenceHiddenOffsets: e, referenceHidden: s(e) } };
              }
              case "escaped": {
                let e = u(await i.detectOverflow(t, { ...l, altBoundary: !0 }), n.floating);
                return { data: { escapedOffsets: e, escaped: s(e) } };
              }
              default:
                return {};
            }
          },
        }
      );
    },
    A = (e) => ({
      name: "arrow",
      options: e,
      async fn(t) {
        let { x: n, y: i, placement: o, rects: l, platform: u, elements: s, middlewareData: c } = t,
          { element: a, padding: f = 0 } = (0, r._3)(e, t) || {};
        if (null == a) return {};
        let d = (0, r.nI)(f),
          p = { x: n, y: i },
          g = (0, r.Dz)(o),
          h = (0, r.sq)(g),
          m = await u.getDimensions(a),
          v = "y" === g,
          y = v ? "clientHeight" : "clientWidth",
          b = l.reference[h] + l.reference[g] - p[g] - l.floating[h],
          E = p[g] - l.reference[g],
          x = await (null == u.getOffsetParent ? void 0 : u.getOffsetParent(a)),
          w = x ? x[y] : 0;
        (w && (await (null == u.isElement ? void 0 : u.isElement(x)))) ||
          (w = s.floating[y] || l.floating[h]);
        let R = w / 2 - m[h] / 2 - 1,
          T = (0, r.jk)(d[v ? "top" : "left"], R),
          S = (0, r.jk)(d[v ? "bottom" : "right"], R),
          C = w - m[h] - S,
          P = w / 2 - m[h] / 2 + (b / 2 - E / 2),
          O = (0, r.qE)(T, P, C),
          k =
            !c.arrow &&
            null != (0, r.Sg)(o) &&
            P !== O &&
            l.reference[h] / 2 - (P < T ? T : S) - m[h] / 2 < 0,
          I = k ? (P < T ? P - T : P - C) : 0;
        return {
          [g]: p[g] + I,
          data: { [g]: O, centerOffset: P - O - I, ...(k && { alignmentOffset: I }) },
          reset: k,
        };
      },
    }),
    L = function (e) {
      return (
        void 0 === e && (e = {}),
        {
          options: e,
          fn(t) {
            var n, i, o, l;
            let { x: u, y: s, placement: a, rects: f, middlewareData: d } = t,
              { offset: p = 0, mainAxis: g = !0, crossAxis: h = !0 } = (0, r._3)(e, t),
              m = { x: u, y: s },
              v = (0, r.TV)(a),
              y = (0, r.PG)(v),
              b = m[y],
              E = m[v],
              x = (0, r._3)(p, t),
              w =
                "number" == typeof x
                  ? { mainAxis: x, crossAxis: 0 }
                  : {
                      mainAxis: null != (n = x.mainAxis) ? n : 0,
                      crossAxis: null != (i = x.crossAxis) ? i : 0,
                    };
            if (g) {
              let e = "y" === y ? "height" : "width",
                t = f.reference[y] - f.floating[e] + w.mainAxis,
                n = f.reference[y] + f.reference[e] - w.mainAxis;
              b < t ? (b = t) : b > n && (b = n);
            }
            if (h) {
              let e = "y" === y ? "width" : "height",
                t = c.has((0, r.C0)(a)),
                n =
                  f.reference[v] -
                  f.floating[e] +
                  ((t && (null == (o = d.offset) ? void 0 : o[v])) || 0) +
                  (t ? 0 : w.crossAxis),
                i =
                  f.reference[v] +
                  f.reference[e] +
                  (t ? 0 : (null == (l = d.offset) ? void 0 : l[v]) || 0) -
                  (t ? w.crossAxis : 0);
              E < n ? (E = n) : E > i && (E = i);
            }
            return { [y]: b, [v]: E };
          },
        }
      );
    },
    D = (e, t, n) => {
      let r = new Map(),
        i = null != n ? n : {},
        o = { ...S, ...i.platform, _c: r };
      return l(e, t, { ...i, platform: o });
    };
};
export default factory;

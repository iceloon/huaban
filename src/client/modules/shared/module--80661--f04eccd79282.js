// Webpack 80661
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { z: () => to });
  var s = r(69716),
    i = r(30262),
    n = r(7016),
    o = r(67886),
    a = r(97405);
  function l(e) {
    return !e.composer.canSend || (e.thread.isRunning && !e.thread.capabilities.queue);
  }
  let c = () => {
      let e,
        t,
        r,
        s,
        i,
        c,
        u,
        d = (0, n.c)(2),
        { disabled: h, send: p } =
          ((s = (0, n.c)(5)),
          (i = (0, o.v)()),
          (c = (0, a.k)(l)),
          s[0] !== i
            ? ((t = (e) => {
                i.composer().send(e);
              }),
              (s[0] = i),
              (s[1] = t))
            : (t = s[1]),
          (u = t),
          s[2] !== c || s[3] !== u
            ? ((r = { send: u, disabled: c }), (s[2] = c), (s[3] = u), (s[4] = r))
            : (r = s[4]),
          r);
      d[0] !== p ? ((e = () => p()), (d[0] = p), (d[1] = e)) : (e = d[1]);
      let g = e;
      return h ? null : g;
    },
    u = (0, i.x)("ComposerPrimitive.Send", c);
  var d = r(38349),
    h = r(1772);
  let p = (0, h.q6)(null);
  var g = r(12115),
    m = r(95155),
    f = r(70379);
  let b = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o,
      l,
      u,
      g,
      b,
      _,
      v = (0, n.c)(20);
    v[0] !== e
      ? (({ onSubmit: s, compact: r, ...i } = e), (v[0] = e), (v[1] = r), (v[2] = s), (v[3] = i))
      : ((r = v[1]), (s = v[2]), (i = v[3]));
    let y = c(),
      [S, w] = (0, h.J0)(!1);
    v[4] === Symbol.for("react.memo_cache_sentinel")
      ? ((o = { setMultiline: w }), (v[4] = o))
      : (o = v[4]);
    let x = o;
    v[5] !== r
      ? ((l = (e) =>
          !!r &&
          0 === e.composer.attachments.length &&
          null == e.composer.quote &&
          0 === e.composer.queue.length &&
          null == e.composer.dictation &&
          !e.composer.text.includes("\n")),
        (v[5] = r),
        (v[6] = l))
      : (l = v[6]);
    let I = (0, a.k)(l) && !S;
    v[7] !== y
      ? ((u = (e) => {
          (e.preventDefault(), y && y());
        }),
        (v[7] = y),
        (v[8] = u))
      : (u = v[8]);
    let E = u,
      T = r ? x : null,
      C = I ? "" : void 0;
    return (
      v[9] !== E || v[10] !== s
        ? ((g = (0, f.mK)(s, E)), (v[9] = E), (v[10] = s), (v[11] = g))
        : (g = v[11]),
      v[12] !== t || v[13] !== i || v[14] !== C || v[15] !== g
        ? ((b = (0, m.jsx)(d.s.form, { ...i, "data-compact": C, ref: t, onSubmit: g })),
          (v[12] = t),
          (v[13] = i),
          (v[14] = C),
          (v[15] = g),
          (v[16] = b))
        : (b = v[16]),
      v[17] !== T || v[18] !== b
        ? ((_ = (0, m.jsx)(p.Provider, { value: T, children: b })),
          (v[17] = T),
          (v[18] = b),
          (v[19] = _))
        : (_ = v[19]),
      _
    );
  });
  b.displayName = "ComposerPrimitive.Root";
  let _ = (0, h.q6)(null),
    v = () => (0, h.NT)(_),
    y = (e) => {
      let t,
        r,
        s,
        i,
        o,
        a,
        l,
        c = (0, n.c)(8),
        { children: u } = e;
      c[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Map()), (c[0] = t)) : (t = c[0]);
      let d = (0, h.li)(t);
      c[1] === Symbol.for("react.memo_cache_sentinel") ? ((r = []), (c[1] = r)) : (r = c[1]);
      let p = (0, h.li)(r);
      c[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => {
            let e = Array.from(d.current.entries());
            (e.sort(S), (p.current = e.map(w)));
          }),
          (c[2] = s))
        : (s = c[2]);
      let g = s;
      c[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (e, t) => {
            let r = t?.priority ?? 0;
            return (
              d.current.set(e, r),
              g(),
              () => {
                (d.current.delete(e), g());
              }
            );
          }),
          (c[3] = i))
        : (i = c[3]);
      let f = i;
      c[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = () => p.current), (c[4] = o))
        : (o = c[4]);
      let b = o;
      c[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = { register: f, getPlugins: b }), (c[5] = a))
        : (a = c[5]);
      let v = a;
      return (
        c[6] !== u
          ? ((l = (0, m.jsx)(_.Provider, { value: v, children: u })), (c[6] = u), (c[7] = l))
          : (l = c[7]),
        l
      );
    };
  function S(e, t) {
    return t[1] - e[1];
  }
  function w(e) {
    let [t] = e;
    return t;
  }
  let x = (0, h.q6)(null),
    I = (0, h.q6)(null),
    E = () => {
      let e = (0, h.NT)(x);
      if (!e)
        throw Error(
          "useTriggerPopoverRootContext must be used within ComposerPrimitive.TriggerPopoverRoot",
        );
      return e;
    },
    T = () => (0, h.NT)(x),
    C = () => {
      let e = E();
      return (0, h.rz)(e.subscribe, e.getTriggers, e.getTriggers);
    },
    A = new Map(),
    M = () => () => {},
    R = () => A,
    k = () => {
      let e = T();
      return (0, h.rz)(e ? e.subscribe : M, e ? e.getTriggers : R, e ? e.getTriggers : R);
    },
    D = () => null;
  function P() {
    let e,
      t,
      r,
      s,
      i = (0, n.c)(4);
    i[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = new Set()), (i[0] = e)) : (e = i[0]);
    let o = (0, h.li)(e);
    i[1] === Symbol.for("react.memo_cache_sentinel")
      ? ((t = () => {
          for (let e of o.current) e();
        }),
        (i[1] = t))
      : (t = i[1]);
    let a = t;
    i[2] === Symbol.for("react.memo_cache_sentinel")
      ? ((r = (e) => (
          o.current.add(e),
          () => {
            o.current.delete(e);
          }
        )),
        (i[2] = r))
      : (r = i[2]);
    let l = r;
    return (
      i[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = { notify: a, subscribe: l }), (i[3] = s))
        : (s = i[3]),
      s
    );
  }
  let O = (e) => {
      let t,
        r,
        s,
        i,
        o,
        a,
        l,
        c,
        u,
        d,
        p,
        g = (0, n.c)(21),
        { children: f } = e;
      g[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Map()), (g[0] = t)) : (t = g[0]);
      let b = (0, h.li)(t);
      g[1] === Symbol.for("react.memo_cache_sentinel") ? ((r = new Set()), (g[1] = r)) : (r = g[1]);
      let _ = (0, h.li)(r),
        { notify: v, subscribe: y } = P();
      g[2] !== v
        ? ((s = (e) => {
            let { char: t } = e;
            if (b.current.has(t)) return B;
            let r = new Map(b.current);
            for (let s of (r.set(t, e), (b.current = r), v(), _.current)) s.added(e);
            return () => {
              let e = new Map(b.current);
              for (let r of (e.delete(t), (b.current = e), v(), _.current)) r.removed(t);
            };
          }),
          (g[2] = v),
          (g[3] = s))
        : (s = g[3]);
      let S = s;
      g[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = () => b.current), (g[4] = i))
        : (i = g[4]);
      let w = i;
      g[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (e) => (
            _.current.add(e),
            () => {
              _.current.delete(e);
            }
          )),
          (g[5] = o))
        : (o = g[5]);
      let E = o,
        T = (0, h.li)(null),
        C = (0, h.li)(null),
        { notify: A, subscribe: M } = P();
      g[6] !== A
        ? ((a = (e, t) => {
            if (null === t) {
              if (C.current !== e) return;
              ((T.current = null), (C.current = null), A());
              return;
            }
            let r = T.current;
            (C.current !== e ||
              null === r ||
              r.popoverId !== t.popoverId ||
              r.highlightedItemId !== t.highlightedItemId) &&
              ((T.current = t), (C.current = e), A());
          }),
          (g[6] = A),
          (g[7] = a))
        : (a = g[7]);
      let R = a;
      g[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () => T.current), (g[8] = l))
        : (l = g[8]);
      let k = l;
      g[9] !== S || g[10] !== y || g[11] !== M
        ? ((c = {
            register: S,
            getTriggers: w,
            subscribe: y,
            subscribeLifecycle: E,
            getActiveAria: k,
            subscribeAria: M,
          }),
          (g[9] = S),
          (g[10] = y),
          (g[11] = M),
          (g[12] = c))
        : (c = g[12]);
      let D = c;
      g[13] !== R ? ((u = { setActiveAria: R }), (g[13] = R), (g[14] = u)) : (u = g[14]);
      let O = u;
      return (
        g[15] !== O || g[16] !== f
          ? ((d = (0, m.jsx)(I.Provider, { value: O, children: f })),
            (g[15] = O),
            (g[16] = f),
            (g[17] = d))
          : (d = g[17]),
        g[18] !== d || g[19] !== D
          ? ((p = (0, m.jsx)(x.Provider, { value: D, children: d })),
            (g[18] = d),
            (g[19] = D),
            (g[20] = p))
          : (p = g[20]),
        p
      );
    },
    j = (e) => {
      let t,
        r = (0, n.c)(4),
        { children: s } = e;
      if (v()) {
        let e;
        return (
          r[0] !== s ? ((e = (0, m.jsx)(O, { children: s })), (r[0] = s), (r[1] = e)) : (e = r[1]),
          e
        );
      }
      return (
        r[2] !== s
          ? ((t = (0, m.jsx)(y, { children: (0, m.jsx)(O, { children: s }) })),
            (r[2] = s),
            (r[3] = t))
          : (t = r[3]),
        t
      );
    };
  function B() {}
  j.displayName = "ComposerPrimitive.TriggerPopoverRoot";
  var N = r(97506);
  let q = () => !1,
    L = () => {};
  function V(e) {
    return e.composer.isEditing ? e.composer.text : "";
  }
  function J(e) {
    return e.thread.isDisabled || e.composer.dictation?.inputDisabled;
  }
  var F = r(47527),
    $ = r(17347),
    z = Object.defineProperty,
    U = (e, t) => z(e, "name", { value: t, configurable: !0 });
  function K(e, t = globalThis?.document) {
    let r = (0, $.c)(e);
    g.useEffect(() => {
      let e = U((e) => {
        "Escape" === e.key && r(e);
      }, "handleKeyDown");
      return (
        t.addEventListener("keydown", e, { capture: !0 }),
        () => t.removeEventListener("keydown", e, { capture: !0 })
      );
    }, [r, t]);
  }
  U(K, "useEscapeKeydown");
  var Y = r(42442);
  function Z() {
    return (Z = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var s in r) ({}).hasOwnProperty.call(r, s) && (e[s] = r[s]);
          }
          return e;
        }).apply(null, arguments);
  }
  var H = g.useLayoutEffect,
    Q = function (e) {
      var t = g.useRef(e);
      return (
        H(function () {
          t.current = e;
        }),
        t
      );
    },
    W = function (e, t) {
      "function" == typeof e ? e(t) : (e.current = t);
    },
    G = function (e, t) {
      var r = g.useRef();
      return g.useCallback(
        function (s) {
          ((e.current = s), r.current && W(r.current, null), (r.current = t), t && W(t, s));
        },
        [t],
      );
    },
    X = {
      "min-height": "0",
      "max-height": "none",
      height: "0",
      visibility: "hidden",
      overflow: "hidden",
      position: "absolute",
      "z-index": "-1000",
      top: "0",
      right: "0",
      display: "block",
    },
    ee = function (e) {
      Object.keys(X).forEach(function (t) {
        e.style.setProperty(t, X[t], "important");
      });
    },
    et = null,
    er = function (e, t) {
      var r = e.scrollHeight;
      return "border-box" === t.sizingStyle.boxSizing ? r + t.borderSize : r - t.paddingSize;
    },
    es = function () {},
    ei = [
      "borderBottomWidth",
      "borderLeftWidth",
      "borderRightWidth",
      "borderTopWidth",
      "boxSizing",
      "fontFamily",
      "fontSize",
      "fontStyle",
      "fontWeight",
      "letterSpacing",
      "lineHeight",
      "paddingBottom",
      "paddingLeft",
      "paddingRight",
      "paddingTop",
      "tabSize",
      "textIndent",
      "textRendering",
      "textTransform",
      "width",
      "wordBreak",
      "wordSpacing",
      "scrollbarGutter",
    ],
    en = !!document.documentElement.currentStyle,
    eo = function (e) {
      var t = window.getComputedStyle(e);
      if (null === t) return null;
      var r = ei.reduce(function (e, r) {
          return ((e[r] = t[r]), e);
        }, {}),
        s = r.boxSizing;
      if ("" === s) return null;
      en &&
        "border-box" === s &&
        (r.width =
          parseFloat(r.width) +
          parseFloat(r.borderRightWidth) +
          parseFloat(r.borderLeftWidth) +
          parseFloat(r.paddingRight) +
          parseFloat(r.paddingLeft) +
          "px");
      var i = parseFloat(r.paddingBottom) + parseFloat(r.paddingTop),
        n = parseFloat(r.borderBottomWidth) + parseFloat(r.borderTopWidth);
      return { sizingStyle: r, paddingSize: i, borderSize: n };
    };
  function ea(e, t, r) {
    var s = Q(r);
    g.useLayoutEffect(function () {
      var r = function (e) {
        return s.current(e);
      };
      if (e)
        return (
          e.addEventListener(t, r),
          function () {
            return e.removeEventListener(t, r);
          }
        );
    }, []);
  }
  var el = function (e, t) {
      ea(document.body, "reset", function (r) {
        e.current.form === r.target && t(r);
      });
    },
    ec = function (e) {
      ea(window, "resize", e);
    },
    eu = function (e) {
      ea(document.fonts, "loadingdone", e);
    },
    ed = ["cacheMeasurements", "maxRows", "minRows", "onChange", "onHeightChange"],
    eh = g.forwardRef(function (e, t) {
      var r = e.cacheMeasurements,
        s = e.maxRows,
        i = e.minRows,
        n = e.onChange,
        o = void 0 === n ? es : n,
        a = e.onHeightChange,
        l = void 0 === a ? es : a,
        c = (function (e, t) {
          if (null == e) return {};
          var r = {};
          for (var s in e)
            if ({}.hasOwnProperty.call(e, s)) {
              if (-1 !== t.indexOf(s)) continue;
              r[s] = e[s];
            }
          return r;
        })(e, ed),
        u = void 0 !== c.value,
        d = g.useRef(null),
        h = G(d, t),
        p = g.useRef(0),
        m = g.useRef(),
        f = function () {
          var e = d.current,
            t = r && m.current ? m.current : eo(e);
          if (t) {
            m.current = t;
            var n,
              o,
              a,
              c,
              u,
              h,
              g,
              f,
              b,
              _,
              v,
              y =
                ((n = e.value || e.placeholder || "x"),
                void 0 === (o = i) && (o = 1),
                void 0 === (a = s) && (a = 1 / 0),
                et ||
                  ((et = document.createElement("textarea")).setAttribute("tabindex", "-1"),
                  et.setAttribute("aria-hidden", "true"),
                  ee(et)),
                null === et.parentNode && document.body.appendChild(et),
                (c = t.paddingSize),
                (u = t.borderSize),
                (g = (h = t.sizingStyle).boxSizing),
                Object.keys(h).forEach(function (e) {
                  et.style[e] = h[e];
                }),
                ee(et),
                (et.value = n),
                (f = er(et, t)),
                (et.value = n),
                (f = er(et, t)),
                (et.value = "x"),
                (_ = (b = et.scrollHeight - c) * o),
                "border-box" === g && (_ = _ + c + u),
                (f = Math.max(_, f)),
                (v = b * a),
                "border-box" === g && (v = v + c + u),
                [(f = Math.min(v, f)), b]),
              S = y[0],
              w = y[1];
            p.current !== S &&
              ((p.current = S),
              e.style.setProperty("height", S + "px", "important"),
              l(S, { rowHeight: w }));
          }
        };
      return (
        g.useLayoutEffect(f),
        el(d, function () {
          if (!u) {
            var e = d.current.value;
            requestAnimationFrame(function () {
              var t = d.current;
              t && e !== t.value && f();
            });
          }
        }),
        ec(f),
        eu(f),
        g.createElement(
          "textarea",
          Z({}, c, {
            onChange: function (e) {
              (u || f(), o(e));
            },
            ref: h,
          }),
        )
      );
    }),
    ep = r(54733);
  let eg = (0, g.forwardRef)(
    (
      {
        autoFocus: e = !1,
        asChild: t,
        render: r,
        disabled: s,
        onChange: i,
        onKeyDown: l,
        onPaste: c,
        onSelect: u,
        submitOnEnter: d,
        submitMode: b,
        cancelOnEscape: _ = !0,
        unstable_focusOnRunStart: y = !0,
        unstable_focusOnScrollToBottom: S = !0,
        unstable_focusOnThreadSwitched: w = !0,
        unstable_insertNewlineOnTouchEnter: x = !1,
        addAttachmentOnPaste: I = !0,
        onHeightChange: E,
        ...C
      },
      A,
    ) => {
      var R;
      let k,
        P,
        O,
        j,
        B = (0, o.v)(),
        $ = v(),
        z = (0, h.NT)(p),
        U = b ?? (!1 === d ? "none" : "enter"),
        Z =
          ((R = x ? "(pointer: coarse) and (not (any-pointer: fine))" : null),
          (O = (0, n.c)(4))[0] !== R
            ? ((k = (e) => {
                if ("u" < typeof window || null === R || !window.matchMedia) return L;
                let t = window.matchMedia(R);
                return (t.addEventListener("change", e), () => t.removeEventListener("change", e));
              }),
              (O[0] = R),
              (O[1] = k))
            : (k = O[1]),
          (j = k),
          O[2] !== R
            ? ((P = () =>
                !("u" < typeof window) &&
                null !== R &&
                !!window.matchMedia &&
                window.matchMedia(R).matches),
              (O[2] = R),
              (O[3] = P))
            : (P = O[3]),
          (0, h.rz)(j, P, q)),
        H = x && Z && "enter" === U ? "none" : U,
        Q = (0, a.k)(V),
        W = !!(0, a.k)(J) || !!s,
        G = (0, h.li)(null),
        X = (0, F.s)(A, G),
        ee = (0, h.li)(!1);
      K((e) => {
        if (!G.current?.contains(e.target)) return;
        if ($) {
          for (let t of $.getPlugins()) if (t.handleKeyDown(e)) return;
        }
        if (!_) return;
        let t = B.composer();
        t.getState().canCancel && (t.cancel(), e.preventDefault());
      });
      let et = async (e) => {
          if (!I) return;
          let t = B.thread().getState().capabilities,
            r = Array.from(e.clipboardData?.files || []);
          if (t.attachments && r.length > 0)
            try {
              (e.preventDefault(), await Promise.all(r.map((e) => B.composer().addAttachment(e))));
            } catch (e) {
              console.error("Error adding attachment:", e);
            }
        },
        er = e && !W,
        es = (0, h.hb)(() => {
          let e = G.current;
          e &&
            er &&
            (e.focus({ preventScroll: !0 }), e.setSelectionRange(e.value.length, e.value.length));
        }, [er]);
      ((0, h.vJ)(() => es(), [es]),
        (0, N.O)(() => {
          "thread" === B.composer().getState().type && S && es();
        }),
        (0, h.vJ)(() => {
          if ("thread" === B.composer().getState().type && y) return B.on("thread.runStart", es);
        }, [y, es, B]),
        (0, h.vJ)(() => {
          if ("thread" === B.composer().getState().type && w)
            return B.on("threadListItem.switchedTo", es);
        }, [w, es, B]),
        (0, h.vJ)(() => {
          "" === Q && z?.setMultiline(!1);
        }, [Q, z]));
      let ei = (function () {
          let e,
            t,
            r = (0, n.c)(4),
            s =
              ((t = T()),
              (0, h.rz)(t ? t.subscribeAria : M, t ? t.getActiveAria : D, t ? t.getActiveAria : D));
          if (!s) {
            let e;
            return (
              r[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = {}), (r[0] = e))
                : (e = r[0]),
              e
            );
          }
          return (
            r[1] !== s.highlightedItemId || r[2] !== s.popoverId
              ? ((e = {
                  "aria-controls": s.popoverId,
                  "aria-expanded": !0,
                  "aria-haspopup": "listbox",
                  "aria-activedescendant": s.highlightedItemId,
                }),
                (r[1] = s.highlightedItemId),
                (r[2] = s.popoverId),
                (r[3] = e))
              : (e = r[3]),
            e
          );
        })(),
        en = {
          name: "input",
          value: Q,
          ...C,
          ...ei,
          ref: X,
          disabled: W,
          onChange: (0, f.mK)(i, (e) => {
            if (!B.composer().getState().isEditing) return;
            let t = !0 === e.nativeEvent.isComposing;
            ee.current && !t && (ee.current = !1);
            let r = t || ee.current;
            if (
              ((0, ep.D)(() => {
                B.composer().setText(e.target.value);
              }),
              r)
            )
              return;
            let s = e.target.selectionStart ?? e.target.value.length;
            if ($) for (let e of $.getPlugins()) e.setCursorPosition(s);
          }),
          onKeyDown: (0, f.mK)(l, (e) => {
            if (!W && !e.nativeEvent.isComposing) {
              if ($) {
                for (let t of $.getPlugins()) if (t.handleKeyDown(e)) return;
              }
              if ("Enter" === e.key) {
                let t = B.thread().getState(),
                  r = t.capabilities.queue;
                if (
                  e.shiftKey &&
                  (e.ctrlKey || e.metaKey) &&
                  r &&
                  "none" !== U &&
                  B.composer().getState().canSend
                ) {
                  (e.preventDefault(), B.composer().send({ steer: !0 }));
                  return;
                }
                if (e.shiftKey || (t.isRunning && !r)) return;
                let s = !1;
                ("ctrlEnter" === H ? (s = e.ctrlKey || e.metaKey) : "enter" === H && (s = !0),
                  s && (e.preventDefault(), G.current?.closest("form")?.requestSubmit()));
              }
            }
          }),
          onCompositionStart: (0, f.mK)(C.onCompositionStart, () => {
            ee.current = !0;
          }),
          onCompositionEnd: (0, f.mK)(C.onCompositionEnd, (e) => {
            if (((ee.current = !1), !B.composer().getState().isEditing)) return;
            let t = e.target;
            (0, ep.D)(() => {
              B.composer().setText(t.value);
            });
            let r = t.selectionStart ?? t.value.length;
            if ($) for (let e of $.getPlugins()) e.setCursorPosition(r);
          }),
          onSelect: (0, f.mK)(u, (e) => {
            if (ee.current) return;
            let t = e.target,
              r = t.selectionStart ?? t.value.length;
            if ($) for (let e of $.getPlugins()) e.setCursorPosition(r);
          }),
          onPaste: (0, f.mK)(c, et),
          ...(z
            ? {
                onHeightChange: (e, t) => {
                  if ((E?.(e, t), !z)) return;
                  let r = G.current;
                  if (!r || "" === r.value) return;
                  let s = getComputedStyle(r);
                  Math.round(
                    ("border-box" === s.boxSizing
                      ? e -
                        parseFloat(s.paddingTop) -
                        parseFloat(s.paddingBottom) -
                        parseFloat(s.borderTopWidth) -
                        parseFloat(s.borderBottomWidth)
                      : e) / t.rowHeight,
                  ) > 1 && z.setMultiline(!0);
                },
              }
            : void 0 !== E
              ? { onHeightChange: E }
              : {}),
        };
      if (r && (0, g.isValidElement)(r)) {
        let e = void 0 !== C.children ? C.children : r.props.children;
        return (0, m.jsx)(Y.bL, { ...en, children: (0, g.cloneElement)(r, void 0, e) });
      }
      return (0, m.jsx)(t ? Y.bL : eh, { ...en });
    },
  );
  function em(e) {
    return !e.composer.canCancel;
  }
  eg.displayName = "ComposerPrimitive.Input";
  let ef = (0, i.x)("ComposerPrimitive.Cancel", () => {
    let e,
      t,
      r,
      s,
      i,
      l,
      { disabled: c, cancel: u } =
        ((r = (0, n.c)(5)),
        (s = (0, o.v)()),
        (i = (0, a.k)(em)),
        r[0] !== s
          ? ((e = () => {
              s.composer().cancel();
            }),
            (r[0] = s),
            (r[1] = e))
          : (e = r[1]),
        (l = e),
        r[2] !== l || r[3] !== i
          ? ((t = { cancel: l, disabled: i }), (r[2] = l), (r[3] = i), (r[4] = t))
          : (t = r[4]),
        t);
    return c ? null : u;
  });
  function eb(e) {
    return !e.composer.isEditing;
  }
  let e_ = (0, i.x)(
    "ComposerPrimitive.AddAttachment",
    (e) => {
      let t,
        r,
        s,
        i,
        l,
        c,
        u,
        d,
        h = (0, n.c)(6);
      h[0] !== e ? ((t = void 0 === e ? {} : e), (h[0] = e), (h[1] = t)) : (t = h[1]);
      let { multiple: p } = t,
        g = void 0 === p || p,
        { disabled: m, addAttachment: f } =
          ((l = (0, n.c)(5)),
          (c = (0, o.v)()),
          (u = (0, a.k)(eb)),
          l[0] !== c
            ? ((s = (e) => c.composer().addAttachment(e)), (l[0] = c), (l[1] = s))
            : (s = l[1]),
          (d = s),
          l[2] !== d || l[3] !== u
            ? ((i = { addAttachment: d, disabled: u }), (l[2] = d), (l[3] = u), (l[4] = i))
            : (i = l[4]),
          i),
        b = (0, o.v)();
      h[2] !== f || h[3] !== b || h[4] !== g
        ? ((r = () => {
            let e = document.createElement("input");
            ((e.type = "file"), (e.multiple = g), (e.hidden = !0));
            let t = b.composer().getState().attachmentAccept;
            ("*" !== t && (e.accept = t),
              document.body.appendChild(e),
              (e.onchange = (t) => {
                let r = t.target.files;
                if (r) {
                  for (let e of r) f(e);
                  document.body.removeChild(e);
                }
              }),
              (e.oncancel = () => {
                (e.files && 0 !== e.files.length) || document.body.removeChild(e);
              }),
              e.click());
          }),
          (h[2] = f),
          (h[3] = b),
          (h[4] = g),
          (h[5] = r))
        : (r = h[5]);
      let _ = r;
      return m ? null : _;
    },
    ["multiple"],
  );
  var ev = r(52185),
    ey = r(63718);
  let eS = (e) => {
    let t,
      r,
      s,
      i = (0, n.c)(7),
      { index: a, children: l } = e;
    (i[0] !== a
      ? ((t = (0, ev.w)({
          source: "composer",
          query: { type: "index", index: a },
          get: (e) => e.composer().attachment({ index: a }),
        })),
        (i[0] = a),
        (i[1] = t))
      : (t = i[1]),
      i[2] !== t ? ((r = { attachment: t }), (i[2] = t), (i[3] = r)) : (r = i[3]));
    let c = (0, o.v)(r);
    return (
      i[4] !== c || i[5] !== l
        ? ((s = (0, m.jsx)(ey.lv, { value: c, children: l })), (i[4] = c), (i[5] = l), (i[6] = s))
        : (s = i[6]),
      s
    );
  };
  var ew = r(22784);
  let ex = (e, t) => {
      switch (t.type) {
        case "image":
          return e?.Image ?? e?.Attachment;
        case "document":
          return e?.Document ?? e?.Attachment;
        case "file":
          return e?.File ?? e?.Attachment;
        default:
          return e?.Attachment;
      }
    },
    eI = (e) => {
      let t,
        r,
        s = (0, n.c)(5),
        { components: i } = e,
        o = (0, a.k)(eA);
      if (!o) return null;
      s[0] !== o || s[1] !== i ? ((t = ex(i, o)), (s[0] = o), (s[1] = i), (s[2] = t)) : (t = s[2]);
      let l = t;
      return l
        ? (s[3] !== l ? ((r = (0, m.jsx)(l, {})), (s[3] = l), (s[4] = r)) : (r = s[4]), r)
        : null;
    },
    eE = (0, g.memo)(
      (e) => {
        let t,
          r,
          s = (0, n.c)(5),
          { index: i, components: o } = e;
        return (
          s[0] !== o
            ? ((t = (0, m.jsx)(eI, { components: o })), (s[0] = o), (s[1] = t))
            : (t = s[1]),
          s[2] !== i || s[3] !== t
            ? ((r = (0, m.jsx)(eS, { index: i, children: t })), (s[2] = i), (s[3] = t), (s[4] = r))
            : (r = s[4]),
          r
        );
      },
      (e, t) =>
        e.index === t.index &&
        e.components?.Image === t.components?.Image &&
        e.components?.Document === t.components?.Document &&
        e.components?.File === t.components?.File &&
        e.components?.Attachment === t.components?.Attachment,
    );
  eE.displayName = "ComposerPrimitive.AttachmentByIndex";
  let eT = ({ children: e }) => {
      let t = (0, a.k)((e) => e.composer.attachments.length);
      return (0, h.Kr)(
        () =>
          Array.from({ length: t }, (t, r) =>
            (0, m.jsx)(
              eS,
              {
                index: r,
                children: (0, m.jsx)(ew.L, {
                  getItemState: (e) => e.composer().attachment({ index: r }).getState(),
                  children: (t) =>
                    e({
                      get attachment() {
                        return t();
                      },
                    }),
                }),
              },
              r,
            ),
          ),
        [t, e],
      );
    },
    eC = (e) => {
      let t,
        r = (0, n.c)(4),
        { components: s, children: i } = e;
      if (s) {
        let e;
        return (
          r[0] !== s
            ? ((e = (0, m.jsx)(eT, {
                children: (e) => {
                  let { attachment: t } = e,
                    r = ex(s, t);
                  return r ? (0, m.jsx)(r, {}) : null;
                },
              })),
              (r[0] = s),
              (r[1] = e))
            : (e = r[1]),
          e
        );
      }
      return (
        r[2] !== i ? ((t = (0, m.jsx)(eT, { children: i })), (r[2] = i), (r[3] = t)) : (t = r[3]),
        t
      );
    };
  function eA(e) {
    return e.attachment;
  }
  eC.displayName = "ComposerPrimitive.Attachments";
  let eM = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      a,
      l,
      c,
      u,
      d = (0, n.c)(30),
      { disabled: p, asChild: b, render: _, children: v, ...y } = e,
      [S, w] = (0, h.J0)(!1),
      x = (0, o.v)();
    d[0] !== p
      ? ((r = (e) => {
          p || (e.preventDefault(), w(!0));
        }),
        (d[0] = p),
        (d[1] = r))
      : (r = d[1]);
    let I = r;
    d[2] !== p || d[3] !== S
      ? ((s = (e) => {
          !p && (e.preventDefault(), S || w(!0));
        }),
        (d[2] = p),
        (d[3] = S),
        (d[4] = s))
      : (s = d[4]);
    let E = s;
    d[5] !== p
      ? ((i = (e) => {
          if (p) return;
          e.preventDefault();
          let t = e.relatedTarget;
          (t && e.currentTarget.contains(t)) || w(!1);
        }),
        (d[5] = p),
        (d[6] = i))
      : (i = d[6]);
    let T = i;
    d[7] !== x || d[8] !== p
      ? ((a = async (e) => {
          if (p) return;
          (e.preventDefault(), w(!1));
          let t = Array.from(e.dataTransfer.files);
          await Promise.all(
            t.map(async (e) => {
              try {
                await x.composer().addAttachment(e);
              } catch (e) {
                console.error("Failed to add attachment:", e);
              }
            }),
          );
        }),
        (d[7] = x),
        (d[8] = p),
        (d[9] = a))
      : (a = d[9]);
    let C = a;
    d[10] !== S
      ? ((l = S ? { "data-dragging": "true" } : null), (d[10] = S), (d[11] = l))
      : (l = d[11]);
    let A = (0, f.mK)(y.onDragEnterCapture, I),
      M = (0, f.mK)(y.onDragOverCapture, E),
      R = (0, f.mK)(y.onDragLeaveCapture, T),
      k = (0, f.mK)(y.onDropCapture, C);
    d[12] !== t ||
    d[13] !== y ||
    d[14] !== k ||
    d[15] !== l ||
    d[16] !== A ||
    d[17] !== M ||
    d[18] !== R
      ? ((c = {
          ...l,
          ...y,
          onDragEnterCapture: A,
          onDragOverCapture: M,
          onDragLeaveCapture: R,
          onDropCapture: k,
          ref: t,
        }),
        (d[12] = t),
        (d[13] = y),
        (d[14] = k),
        (d[15] = l),
        (d[16] = A),
        (d[17] = M),
        (d[18] = R),
        (d[19] = c))
      : (c = d[19]);
    let D = c;
    if (_ && (0, g.isValidElement)(_)) {
      let e,
        t,
        r = void 0 !== v ? v : _.props.children;
      return (
        d[20] !== _ || d[21] !== r
          ? ((e = (0, g.cloneElement)(_, void 0, r)), (d[20] = _), (d[21] = r), (d[22] = e))
          : (e = d[22]),
        d[23] !== D || d[24] !== e
          ? ((t = (0, m.jsx)(Y.bL, { ...D, children: e })), (d[23] = D), (d[24] = e), (d[25] = t))
          : (t = d[25]),
        t
      );
    }
    let P = void 0 !== b && b ? Y.bL : "div";
    return (
      d[26] !== P || d[27] !== v || d[28] !== D
        ? ((u = (0, m.jsx)(P, { ...D, children: v })),
          (d[26] = P),
          (d[27] = v),
          (d[28] = D),
          (d[29] = u))
        : (u = d[29]),
      u
    );
  });
  function eR(e) {
    return (
      null != e.composer.dictation || !e.thread.capabilities.dictation || !e.composer.isEditing
    );
  }
  eM.displayName = "ComposerPrimitive.AttachmentDropzone";
  let ek = (0, i.x)("ComposerPrimitive.Dictate", () => {
      let e,
        t,
        r,
        s,
        i,
        l,
        { disabled: c, startDictation: u } =
          ((r = (0, n.c)(5)),
          (s = (0, o.v)()),
          (i = (0, a.k)(eR)),
          r[0] !== s
            ? ((e = () => {
                s.composer().startDictation();
              }),
              (r[0] = s),
              (r[1] = e))
            : (e = r[1]),
          (l = e),
          r[2] !== i || r[3] !== l
            ? ((t = { startDictation: l, disabled: i }), (r[2] = i), (r[3] = l), (r[4] = t))
            : (t = r[4]),
          t);
      return c ? null : u;
    }),
    eD = (0, i.x)("ComposerPrimitive.StopDictation", () => {
      let e,
        t = (0, n.c)(2),
        r = (0, o.v)(),
        s = (0, a.k)(eP);
      t[0] !== r
        ? ((e = () => {
            r.composer().stopDictation();
          }),
          (t[0] = r),
          (t[1] = e))
        : (e = t[1]);
      let i = e;
      return s ? i : null;
    });
  function eP(e) {
    return null != e.composer.dictation;
  }
  let eO = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o = (0, n.c)(7);
    o[0] !== e
      ? (({ children: r, ...s } = e), (o[0] = e), (o[1] = r), (o[2] = s))
      : ((r = o[1]), (s = o[2]));
    let l = (0, a.k)(ej);
    if (!l) return null;
    let c = r ?? l;
    return (
      o[3] !== t || o[4] !== s || o[5] !== c
        ? ((i = (0, m.jsx)(d.s.span, { ...s, ref: t, children: c })),
          (o[3] = t),
          (o[4] = s),
          (o[5] = c),
          (o[6] = i))
        : (i = o[6]),
      i
    );
  });
  function ej(e) {
    return e.composer.dictation?.transcript;
  }
  eO.displayName = "ComposerPrimitive.DictationTranscript";
  let eB = (e) => {
    var t;
    let r,
      s,
      i,
      o,
      l = (0, n.c)(3);
    return (
      l[0] !== e
        ? (({ children: r, ...s } = e), (l[0] = e), (l[1] = r), (l[2] = s))
        : ((r = l[1]), (s = l[2])),
      ((t = s),
      (o = (0, n.c)(3))[0] !== t.dictation || o[1] !== t.editing
        ? ((i = (e) => {
            if (
              (!0 === t.editing && !e.composer.isEditing) ||
              (!1 === t.editing && e.composer.isEditing)
            )
              return !1;
            let r = null != e.composer.dictation;
            return (!0 !== t.dictation || !!r) && (!1 !== t.dictation || !r);
          }),
          (o[0] = t.dictation),
          (o[1] = t.editing),
          (o[2] = i))
        : (i = o[2]),
      (0, a.k)(i))
        ? r
        : null
    );
  };
  eB.displayName = "ComposerPrimitive.If";
  let eN = (0, g.forwardRef)((e, t) => {
    let r,
      s = (0, n.c)(3);
    return (0, a.k)(eV)
      ? (s[0] !== t || s[1] !== e
          ? ((r = (0, m.jsx)(d.s.div, { ...e, ref: t })), (s[0] = t), (s[1] = e), (s[2] = r))
          : (r = s[2]),
        r)
      : null;
  });
  eN.displayName = "ComposerPrimitive.Quote";
  let eq = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o = (0, n.c)(7);
    o[0] !== e
      ? (({ children: r, ...s } = e), (o[0] = e), (o[1] = r), (o[2] = s))
      : ((r = o[1]), (s = o[2]));
    let l = (0, a.k)(eJ);
    if (!l) return null;
    let c = r ?? l;
    return (
      o[3] !== t || o[4] !== s || o[5] !== c
        ? ((i = (0, m.jsx)(d.s.span, { ...s, ref: t, children: c })),
          (o[3] = t),
          (o[4] = s),
          (o[5] = c),
          (o[6] = i))
        : (i = o[6]),
      i
    );
  });
  eq.displayName = "ComposerPrimitive.QuoteText";
  let eL = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      a,
      l,
      c = (0, n.c)(12);
    c[0] !== e
      ? (({ onClick: r, ...s } = e), (c[0] = e), (c[1] = r), (c[2] = s))
      : ((r = c[1]), (s = c[2]));
    let u = (0, o.v)();
    c[3] !== u
      ? ((i = () => {
          u.composer().setQuote(void 0);
        }),
        (c[3] = u),
        (c[4] = i))
      : (i = c[4]);
    let h = i;
    return (
      c[5] !== h || c[6] !== r
        ? ((a = (0, f.mK)(r, h)), (c[5] = h), (c[6] = r), (c[7] = a))
        : (a = c[7]),
      c[8] !== t || c[9] !== s || c[10] !== a
        ? ((l = (0, m.jsx)(d.s.button, { type: "button", ...s, ref: t, onClick: a })),
          (c[8] = t),
          (c[9] = s),
          (c[10] = a),
          (c[11] = l))
        : (l = c[11]),
      l
    );
  });
  function eV(e) {
    return e.composer.quote;
  }
  function eJ(e) {
    return e.composer.quote?.text;
  }
  eL.displayName = "ComposerPrimitive.QuoteDismiss";
  let eF = (e) => {
      let t,
        r,
        s,
        i = (0, n.c)(7),
        { index: a, children: l } = e;
      (i[0] !== a
        ? ((t = (0, ev.w)({
            source: "composer",
            query: { index: a },
            get: (e) => e.composer().queueItem({ index: a }),
          })),
          (i[0] = a),
          (i[1] = t))
        : (t = i[1]),
        i[2] !== t ? ((r = { queueItem: t }), (i[2] = t), (i[3] = r)) : (r = i[3]));
      let c = (0, o.v)(r);
      return (
        i[4] !== c || i[5] !== l
          ? ((s = (0, m.jsx)(ey.lv, { value: c, children: l })), (i[4] = c), (i[5] = l), (i[6] = s))
          : (s = i[6]),
        s
      );
    },
    e$ = (0, g.memo)(({ children: e }) => {
      let t = (0, a.k)((e) => e.composer.queue.length);
      return (0, h.Kr)(
        () =>
          Array.from({ length: t }, (t, r) =>
            (0, m.jsx)(
              eF,
              {
                index: r,
                children: (0, m.jsx)(ew.L, {
                  getItemState: (e) => e.composer().queueItem({ index: r }).getState(),
                  children: (t) =>
                    e({
                      get queueItem() {
                        return t();
                      },
                    }),
                }),
              },
              r,
            ),
          ),
        [t, e],
      );
    });
  e$.displayName = "ComposerPrimitive.Queue";
  let ez = /\s/u;
  var eU = r(19372);
  let eK = (0, eU.Z)((e) => {
      let t,
        r,
        s = (0, n.c)(7),
        { text: i, triggerChar: o } = e,
        [a, l] = (0, h.J0)(i.length),
        c = Math.min(a, i.length);
      s[0] !== c || s[1] !== i || s[2] !== o
        ? ((t = (function (e, t, r) {
            let s = e.slice(0, r);
            for (let e = s.length - 1; e >= 0; e--) {
              let r = s[e];
              if (ez.test(r)) break;
              if (s.startsWith(t, e)) {
                if (e > 0 && !ez.test(s[e - 1])) continue;
                return { query: s.slice(e + t.length), offset: e };
              }
            }
            return null;
          })(i, o, c)),
          (s[0] = c),
          (s[1] = i),
          (s[2] = o),
          (s[3] = t))
        : (t = s[3]);
      let u = t,
        d = u?.query ?? "";
      return (
        s[4] !== d || s[5] !== u
          ? ((r = { trigger: u, query: d, setCursorPosition: l }),
            (s[4] = d),
            (s[5] = u),
            (s[6] = r))
          : (r = s[6]),
        r
      );
    }),
    eY = (0, eU.Z)((e) => {
      let t,
        r,
        s,
        i,
        o,
        a,
        l,
        c = (0, n.c)(25),
        {
          navigableList: u,
          isSearchMode: d,
          activeCategoryId: p,
          query: g,
          popoverId: m,
          open: f,
          selectItem: b,
          selectCategory: _,
          goBack: v,
          close: y,
        } = e,
        [S, w] = (0, h.J0)(0);
      (c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            w(0);
          }),
          (c[0] = t))
        : (t = c[0]),
        c[1] !== u ? ((r = [u]), (c[1] = u), (c[2] = r)) : (r = c[2]),
        (0, h.vJ)(t, r),
        c[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = () => {
              w(0);
            }),
            (c[3] = s))
          : (s = c[3]),
        c[4] !== p || c[5] !== d ? ((i = [d, p]), (c[4] = p), (c[5] = d), (c[6] = i)) : (i = c[6]),
        (0, h.vJ)(s, i),
        c[7] !== S || c[8] !== u.length
          ? ((o = (e) => {
              e < 0 || e >= u.length || (e !== S && w(e));
            }),
            (c[7] = S),
            (c[8] = u.length),
            (c[9] = o))
          : (o = c[9]));
      let x = (0, h.Jt)(o);
      c[10] !== p ||
      c[11] !== y ||
      c[12] !== v ||
      c[13] !== S ||
      c[14] !== u ||
      c[15] !== f ||
      c[16] !== g ||
      c[17] !== _ ||
      c[18] !== b
        ? ((a = (e) => {
            if (!f) return !1;
            switch (e.key) {
              case "ArrowDown":
                return (
                  e.preventDefault(),
                  w((e) => {
                    let t = u.length;
                    return 0 === t ? 0 : e < t - 1 ? e + 1 : 0;
                  }),
                  !0
                );
              case "ArrowUp":
                return (
                  e.preventDefault(),
                  w((e) => {
                    let t = u.length;
                    return 0 === t ? 0 : e > 0 ? e - 1 : t - 1;
                  }),
                  !0
                );
              case "Enter":
              case "Tab": {
                if (e.shiftKey) return !1;
                e.preventDefault();
                let t = u[S];
                if (!t) return !0;
                return ("type" in t ? b(t) : _(t.id), !0);
              }
              case "Escape":
                return (e.preventDefault(), y(), !0);
              case "Backspace":
                if (p && "" === g) return (e.preventDefault(), v(), !0);
                return !1;
              default:
                return !1;
            }
          }),
          (c[10] = p),
          (c[11] = y),
          (c[12] = v),
          (c[13] = S),
          (c[14] = u),
          (c[15] = f),
          (c[16] = g),
          (c[17] = _),
          (c[18] = b),
          (c[19] = a))
        : (a = c[19]);
      let I = (0, h.Jt)(a),
        E = u[S],
        T = f && E ? `${m}-option-${E.id}` : void 0;
      return (
        c[20] !== I || c[21] !== x || c[22] !== S || c[23] !== T
          ? ((l = {
              highlightedIndex: S,
              highlightedItemId: T,
              highlightIndex: x,
              handleKeyDown: I,
            }),
            (c[20] = I),
            (c[21] = x),
            (c[22] = S),
            (c[23] = T),
            (c[24] = l))
          : (l = c[24]),
        l
      );
    });
  function eZ(e, t) {
    return (
      e.id.toLowerCase().includes(t) ||
      e.label.toLowerCase().includes(t) ||
      (e.description?.toLowerCase().includes(t) ?? !1)
    );
  }
  let eH = (0, eU.Z)((e) => {
      let t,
        r,
        s,
        i,
        o,
        a,
        l,
        c,
        u,
        d,
        p,
        g = (0, n.c)(38),
        { adapter: m, query: f, open: b } = e,
        [_, v] = (0, h.J0)(null);
      (g[0] !== b
        ? ((t = () => {
            b || v(null);
          }),
          (r = [b]),
          (g[0] = b),
          (g[1] = t),
          (g[2] = r))
        : ((t = g[1]), (r = g[2])),
        (0, h.vJ)(t, r));
      e: {
        let e;
        if (!b || !m) {
          let e;
          (g[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (g[3] = e)) : (e = g[3]),
            (s = e));
          break e;
        }
        (g[4] !== m ? ((e = m.categories()), (g[4] = m), (g[5] = e)) : (e = g[5]), (s = e));
      }
      let y = s,
        S = b ? _ : null;
      t: {
        let e;
        if (!S || !m) {
          let e;
          (g[6] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (g[6] = e)) : (e = g[6]),
            (i = e));
          break t;
        }
        (g[7] !== m || g[8] !== S
          ? ((e = m.categoryItems(S)), (g[7] = m), (g[8] = S), (g[9] = e))
          : (e = g[9]),
          (i = e));
      }
      let w = i;
      r: {
        let e;
        if (!b || !m || S || (!f && y.length > 0)) {
          o = null;
          break r;
        }
        if (m.search) {
          let e;
          (g[10] !== m || g[11] !== f
            ? ((e = m.search(f)), (g[10] = m), (g[11] = f), (g[12] = e))
            : (e = g[12]),
            (o = e));
          break r;
        }
        if (g[13] !== m || g[14] !== y || g[15] !== f) {
          e = [];
          let t = f.toLowerCase();
          for (let r of y) for (let s of m.categoryItems(r.id)) eZ(s, t) && e.push(s);
          ((g[13] = m), (g[14] = y), (g[15] = f), (g[16] = e));
        } else e = g[16];
        o = e;
      }
      let x = o,
        I = null !== x;
      s: {
        let e;
        if (I) {
          let e;
          (g[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = []), (g[17] = e))
            : (e = g[17]),
            (a = e));
          break s;
        }
        if (!f) {
          a = y;
          break s;
        }
        if (g[18] !== y || g[19] !== f) {
          let t = f.toLowerCase();
          ((e = y.filter((e) => e.label.toLowerCase().includes(t))),
            (g[18] = y),
            (g[19] = f),
            (g[20] = e));
        } else e = g[20];
        a = e;
      }
      let E = a;
      i: {
        let e;
        if (I) {
          let e;
          (g[21] !== x ? ((e = x ?? []), (g[21] = x), (g[22] = e)) : (e = g[22]), (l = e));
          break i;
        }
        if (!f) {
          l = w;
          break i;
        }
        if (g[23] !== w || g[24] !== f) {
          let t = f.toLowerCase();
          ((e = w.filter((e) => eZ(e, t))), (g[23] = w), (g[24] = f), (g[25] = e));
        } else e = g[25];
        l = e;
      }
      let T = l;
      n: {
        if (I) {
          let e;
          (g[26] !== x ? ((e = x ?? []), (g[26] = x), (g[27] = e)) : (e = g[27]), (c = e));
          break n;
        }
        if (S) {
          c = T;
          break n;
        }
        c = E;
      }
      let C = c;
      g[28] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = (e) => {
            v(e);
          }),
          (g[28] = u))
        : (u = g[28]);
      let A = (0, h.Jt)(u);
      g[29] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = () => {
            v(null);
          }),
          (g[29] = d))
        : (d = g[29]);
      let M = (0, h.Jt)(d);
      return (
        g[30] !== S ||
        g[31] !== E ||
        g[32] !== T ||
        g[33] !== M ||
        g[34] !== I ||
        g[35] !== C ||
        g[36] !== A
          ? ((p = {
              categories: E,
              items: T,
              isSearchMode: I,
              activeCategoryId: S,
              navigableList: C,
              selectCategory: A,
              goBack: M,
            }),
            (g[30] = S),
            (g[31] = E),
            (g[32] = T),
            (g[33] = M),
            (g[34] = I),
            (g[35] = C),
            (g[36] = A),
            (g[37] = p))
          : (p = g[37]),
        p
      );
    }),
    eQ = (0, eU.Z)((e) => {
      let t,
        r,
        s,
        i,
        o = (0, n.c)(15),
        {
          behavior: a,
          trigger: l,
          aui: c,
          triggerChar: u,
          setCursorPosition: d,
          onSelected: p,
        } = e,
        g = (0, h.li)(null);
      o[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => (
            (g.current = e),
            () => {
              g.current === e && (g.current = null);
            }
          )),
          (o[0] = t))
        : (t = o[0]);
      let m = (0, h.Jt)(t);
      o[1] !== c || o[2] !== a || o[3] !== p || o[4] !== l || o[5] !== u
        ? ((r = (e) => {
            if (!l || !a) return;
            if (g.current?.(e)) return void p();
            let t = c.composer().getState().text,
              r = t.slice(0, l.offset),
              s = t.slice(l.offset + u.length + l.query.length),
              i = () => {
                let t = a.formatter.serialize(e);
                c.composer().setText(r + t + (s.startsWith(" ") ? s : ` ${s}`));
              };
            ("directive" === a.kind
              ? (i(), a.onInserted?.(e))
              : (a.removeOnExecute
                  ? c.composer().setText(r + (s.startsWith(" ") ? s.slice(1) : s))
                  : i(),
                a.onExecute(e)),
              p());
          }),
          (o[1] = c),
          (o[2] = a),
          (o[3] = p),
          (o[4] = l),
          (o[5] = u),
          (o[6] = r))
        : (r = o[6]);
      let f = (0, h.Jt)(r);
      o[7] !== p || o[8] !== d || o[9] !== l
        ? ((s = () => {
            (p(), l && d(l.offset));
          }),
          (o[7] = p),
          (o[8] = d),
          (o[9] = l),
          (o[10] = s))
        : (s = o[10]);
      let b = (0, h.Jt)(s);
      return (
        o[11] !== b || o[12] !== m || o[13] !== f
          ? ((i = { selectItem: f, close: b, registerSelectItemOverride: m }),
            (o[11] = b),
            (o[12] = m),
            (o[13] = f),
            (o[14] = i))
          : (i = o[14]),
        i
      );
    });
  var eW = r(66676);
  let eG = (0, eU.Z)((e) => {
      let t,
        r,
        s,
        i,
        o,
        a,
        l = (0, n.c)(46),
        {
          adapter: c,
          text: u,
          triggerChar: d,
          behavior: p,
          aui: g,
          popoverId: m,
          isLoading: f,
        } = e;
      l[0] !== u || l[1] !== d
        ? ((t = eK({ text: u, triggerChar: d })), (l[0] = u), (l[1] = d), (l[2] = t))
        : (t = l[2]);
      let b = (0, eW.q)(t),
        _ = null !== b.trigger && void 0 !== c && void 0 !== p;
      l[3] !== c || l[4] !== b.query || l[5] !== _
        ? ((r = eH({ adapter: c, query: b.query, open: _ })),
          (l[3] = c),
          (l[4] = b.query),
          (l[5] = _),
          (l[6] = r))
        : (r = l[6]);
      let v = (0, eW.q)(r);
      l[7] !== v
        ? ((s = () => {
            v.goBack();
          }),
          (l[7] = v),
          (l[8] = s))
        : (s = l[8]);
      let y = (0, h.Jt)(s);
      l[9] !== g ||
      l[10] !== p ||
      l[11] !== b.setCursorPosition ||
      l[12] !== b.trigger ||
      l[13] !== y ||
      l[14] !== d
        ? ((i = eQ({
            behavior: p,
            trigger: b.trigger,
            aui: g,
            triggerChar: d,
            setCursorPosition: b.setCursorPosition,
            onSelected: y,
          })),
          (l[9] = g),
          (l[10] = p),
          (l[11] = b.setCursorPosition),
          (l[12] = b.trigger),
          (l[13] = y),
          (l[14] = d),
          (l[15] = i))
        : (i = l[15]);
      let S = (0, eW.q)(i);
      l[16] !== b.query ||
      l[17] !== v.activeCategoryId ||
      l[18] !== v.goBack ||
      l[19] !== v.isSearchMode ||
      l[20] !== v.navigableList ||
      l[21] !== v.selectCategory ||
      l[22] !== _ ||
      l[23] !== m ||
      l[24] !== S.close ||
      l[25] !== S.selectItem
        ? ((o = eY({
            navigableList: v.navigableList,
            isSearchMode: v.isSearchMode,
            activeCategoryId: v.activeCategoryId,
            query: b.query,
            popoverId: m,
            open: _,
            selectItem: S.selectItem,
            selectCategory: v.selectCategory,
            goBack: v.goBack,
            close: S.close,
          })),
          (l[16] = b.query),
          (l[17] = v.activeCategoryId),
          (l[18] = v.goBack),
          (l[19] = v.isSearchMode),
          (l[20] = v.navigableList),
          (l[21] = v.selectCategory),
          (l[22] = _),
          (l[23] = m),
          (l[24] = S.close),
          (l[25] = S.selectItem),
          (l[26] = o))
        : (o = l[26]);
      let w = (0, eW.q)(o);
      return (
        l[27] !== b.query ||
        l[28] !== b.setCursorPosition ||
        l[29] !== f ||
        l[30] !== w.handleKeyDown ||
        l[31] !== w.highlightIndex ||
        l[32] !== w.highlightedIndex ||
        l[33] !== w.highlightedItemId ||
        l[34] !== v.activeCategoryId ||
        l[35] !== v.categories ||
        l[36] !== v.goBack ||
        l[37] !== v.isSearchMode ||
        l[38] !== v.items ||
        l[39] !== v.selectCategory ||
        l[40] !== _ ||
        l[41] !== m ||
        l[42] !== S.close ||
        l[43] !== S.registerSelectItemOverride ||
        l[44] !== S.selectItem
          ? ((a = {
              open: _,
              query: b.query,
              activeCategoryId: v.activeCategoryId,
              categories: v.categories,
              items: v.items,
              highlightedIndex: w.highlightedIndex,
              isSearchMode: v.isSearchMode,
              isLoading: f,
              popoverId: m,
              highlightedItemId: w.highlightedItemId,
              selectCategory: v.selectCategory,
              goBack: v.goBack,
              selectItem: S.selectItem,
              close: S.close,
              highlightIndex: w.highlightIndex,
              handleKeyDown: w.handleKeyDown,
              setCursorPosition: b.setCursorPosition,
              registerSelectItemOverride: S.registerSelectItemOverride,
            }),
            (l[27] = b.query),
            (l[28] = b.setCursorPosition),
            (l[29] = f),
            (l[30] = w.handleKeyDown),
            (l[31] = w.highlightIndex),
            (l[32] = w.highlightedIndex),
            (l[33] = w.highlightedItemId),
            (l[34] = v.activeCategoryId),
            (l[35] = v.categories),
            (l[36] = v.goBack),
            (l[37] = v.isSearchMode),
            (l[38] = v.items),
            (l[39] = v.selectCategory),
            (l[40] = _),
            (l[41] = m),
            (l[42] = S.close),
            (l[43] = S.registerSelectItemOverride),
            (l[44] = S.selectItem),
            (l[45] = a))
          : (a = l[45]),
        a
      );
    }),
    eX = (0, h.q6)(null),
    e0 = () => {
      let e = (0, h.NT)(eX);
      if (!e)
        throw Error(
          "useTriggerPopoverScopeContext must be used within ComposerPrimitive.TriggerPopover",
        );
      return e;
    },
    e1 = () => (0, h.NT)(eX),
    e2 = (0, h.q6)(null),
    e3 = () => {
      let e = (0, h.NT)(e2);
      if (!e)
        throw Error(
          "TriggerPopover.Directive / TriggerPopover.Action must be rendered inside ComposerPrimitive.TriggerPopover",
        );
      return e;
    },
    e4 = (0, g.forwardRef)((e, t) => {
      let r,
        s,
        i,
        l,
        c,
        u,
        p,
        f,
        b,
        _,
        y,
        S,
        w,
        x,
        T,
        C,
        A,
        M,
        R,
        k,
        D,
        P = (0, n.c)(61);
      P[0] !== e
        ? (({ char: i, adapter: r, isLoading: u, "aria-label": s, children: l, ...c } = e),
          (P[0] = e),
          (P[1] = r),
          (P[2] = s),
          (P[3] = i),
          (P[4] = l),
          (P[5] = c),
          (P[6] = u))
        : ((r = P[1]), (s = P[2]), (i = P[3]), (l = P[4]), (c = P[5]), (u = P[6]));
      let O = void 0 !== u && u,
        j = (0, o.v)(),
        B = (0, a.k)(e5),
        N = (0, g.useId)(),
        q = (0, h.li)(null),
        [L, V] = (0, h.J0)(null),
        J = (0, h.li)(0);
      P[7] !== i
        ? ((p = (e) => (
            (J.current = J.current + 1),
            (q.current = e),
            V(e),
            () => {
              ((J.current = Math.max(0, J.current - 1)),
                q.current === e && ((q.current = null), V(null)));
            }
          )),
          (P[7] = i),
          (P[8] = p))
        : (p = P[8]);
      let F = p;
      P[9] !== F ? ((f = { register: F }), (P[9] = F), (P[10] = f)) : (f = P[10]);
      let $ = f,
        z = L ?? void 0;
      P[11] !== r ||
      P[12] !== j ||
      P[13] !== i ||
      P[14] !== O ||
      P[15] !== N ||
      P[16] !== z ||
      P[17] !== B
        ? ((b = eG({
            adapter: r,
            text: B,
            triggerChar: i,
            behavior: z,
            aui: j,
            popoverId: N,
            isLoading: O,
          })),
          (P[11] = r),
          (P[12] = j),
          (P[13] = i),
          (P[14] = O),
          (P[15] = N),
          (P[16] = z),
          (P[17] = B),
          (P[18] = b))
        : (b = P[18]);
      let U = (0, eW.q)(b);
      P[19] !== U ? ((_ = () => U), (P[19] = U), (P[20] = _)) : (_ = P[20]);
      let K = (0, h.Jt)(_),
        Y = E();
      (P[21] !== L || P[22] !== i || P[23] !== K || P[24] !== Y
        ? ((y = () => Y.register({ char: i, ...(L ? { behavior: L } : {}), resource: K() })),
          (P[21] = L),
          (P[22] = i),
          (P[23] = K),
          (P[24] = Y),
          (P[25] = y))
        : (y = P[25]),
        P[26] !== L || P[27] !== i || P[28] !== Y
          ? ((S = [Y, i, L]), (P[26] = L), (P[27] = i), (P[28] = Y), (P[29] = S))
          : (S = P[29]),
        (0, h.vJ)(y, S));
      let Z = v();
      (P[30] !== K || P[31] !== Z
        ? ((w = () => {
            if (Z) return Z.register(K());
          }),
          (P[30] = K),
          (P[31] = Z),
          (P[32] = w))
        : (w = P[32]),
        P[33] !== Z ? ((x = [Z]), (P[33] = Z), (P[34] = x)) : (x = P[34]),
        (0, h.vJ)(w, x));
      let H = null !== L && U.open,
        Q = (() => {
          let e = (0, h.NT)(I);
          if (!e)
            throw Error(
              "useTriggerPopoverAriaPublish must be used within ComposerPrimitive.TriggerPopoverRoot",
            );
          return e;
        })();
      return (
        P[35] !== Q || P[36] !== i || P[37] !== H
          ? ((T = () => {
              if (H)
                return () => {
                  Q.setActiveAria(i, null);
                };
            }),
            (C = [Q, i, H]),
            (P[35] = Q),
            (P[36] = i),
            (P[37] = H),
            (P[38] = T),
            (P[39] = C))
          : ((T = P[38]), (C = P[39])),
        (0, h.vJ)(T, C),
        P[40] !== Q || P[41] !== i || P[42] !== H || P[43] !== N || P[44] !== U.highlightedItemId
          ? ((A = () => {
              H && Q.setActiveAria(i, { popoverId: N, highlightedItemId: U.highlightedItemId });
            }),
            (M = [Q, i, N, H, U.highlightedItemId]),
            (P[40] = Q),
            (P[41] = i),
            (P[42] = H),
            (P[43] = N),
            (P[44] = U.highlightedItemId),
            (P[45] = A),
            (P[46] = M))
          : ((A = P[45]), (M = P[46])),
        (0, h.vJ)(A, M),
        P[47] !== s ||
        P[48] !== l ||
        P[49] !== t ||
        P[50] !== H ||
        P[51] !== N ||
        P[52] !== c ||
        P[53] !== U.highlightedItemId
          ? ((R = H
              ? (0, m.jsx)(d.s.div, {
                  role: "listbox",
                  id: N,
                  "aria-label": s ?? "Suggestions",
                  "aria-activedescendant": U.highlightedItemId,
                  "data-state": "open",
                  ...c,
                  ref: t,
                  children: l,
                })
              : l),
            (P[47] = s),
            (P[48] = l),
            (P[49] = t),
            (P[50] = H),
            (P[51] = N),
            (P[52] = c),
            (P[53] = U.highlightedItemId),
            (P[54] = R))
          : (R = P[54]),
        P[55] !== U || P[56] !== R
          ? ((k = (0, m.jsx)(eX.Provider, { value: U, children: R })),
            (P[55] = U),
            (P[56] = R),
            (P[57] = k))
          : (k = P[57]),
        P[58] !== $ || P[59] !== k
          ? ((D = (0, m.jsx)(e2.Provider, { value: $, children: k })),
            (P[58] = $),
            (P[59] = k),
            (P[60] = D))
          : (D = P[60]),
        D
      );
    });
  function e5(e) {
    return e.composer.text;
  }
  e4.displayName = "ComposerPrimitive.TriggerPopover";
  let e6 = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o,
      a,
      l = (0, n.c)(12);
    l[0] !== e
      ? (({ children: s, "aria-label": r, ...i } = e),
        (l[0] = e),
        (l[1] = r),
        (l[2] = s),
        (l[3] = i))
      : ((r = l[1]), (s = l[2]), (i = l[3]));
    let { categories: c, activeCategoryId: u, isSearchMode: h, open: p } = e0();
    if (!p || u || h) return null;
    let g = r ?? "Categories";
    return (
      l[4] !== c || l[5] !== s ? ((o = s(c)), (l[4] = c), (l[5] = s), (l[6] = o)) : (o = l[6]),
      l[7] !== t || l[8] !== i || l[9] !== g || l[10] !== o
        ? ((a = (0, m.jsx)(d.s.div, { role: "group", "aria-label": g, ...i, ref: t, children: o })),
          (l[7] = t),
          (l[8] = i),
          (l[9] = g),
          (l[10] = o),
          (l[11] = a))
        : (a = l[11]),
      a
    );
  });
  e6.displayName = "ComposerPrimitive.TriggerPopoverCategories";
  let e7 = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o,
      a,
      l,
      c,
      u,
      h,
      p,
      g = (0, n.c)(30);
    g[0] !== e
      ? (({ categoryId: r, onClick: s, onMouseMove: i, ...o } = e),
        (g[0] = e),
        (g[1] = r),
        (g[2] = s),
        (g[3] = i),
        (g[4] = o))
      : ((r = g[1]), (s = g[2]), (i = g[3]), (o = g[4]));
    let {
      selectCategory: b,
      highlightIndex: _,
      categories: v,
      highlightedIndex: y,
      activeCategoryId: S,
      isSearchMode: w,
      popoverId: x,
    } = e0();
    g[5] !== r || g[6] !== b
      ? ((a = () => {
          b(r);
        }),
        (g[5] = r),
        (g[6] = b),
        (g[7] = a))
      : (a = g[7]);
    let I = a;
    if (g[8] !== v || g[9] !== r) {
      let e;
      (g[11] !== r ? ((e = (e) => e.id === r), (g[11] = r), (g[12] = e)) : (e = g[12]),
        (l = v.findIndex(e)),
        (g[8] = v),
        (g[9] = r),
        (g[10] = l));
    } else l = g[10];
    let E = l,
      T = !S && !w && E === y;
    g[13] !== E || g[14] !== _
      ? ((c = () => {
          _(E);
        }),
        (g[13] = E),
        (g[14] = _),
        (g[15] = c))
      : (c = g[15]);
    let C = c,
      A = `${x}-option-${r}`,
      M = T ? "" : void 0;
    return (
      g[16] !== I || g[17] !== s
        ? ((u = (0, f.mK)(s, I)), (g[16] = I), (g[17] = s), (g[18] = u))
        : (u = g[18]),
      g[19] !== C || g[20] !== i
        ? ((h = (0, f.mK)(i, C)), (g[19] = C), (g[20] = i), (g[21] = h))
        : (h = g[21]),
      g[22] !== t ||
      g[23] !== T ||
      g[24] !== o ||
      g[25] !== A ||
      g[26] !== M ||
      g[27] !== u ||
      g[28] !== h
        ? ((p = (0, m.jsx)(d.s.button, {
            type: "button",
            role: "option",
            id: A,
            "aria-selected": T,
            "data-highlighted": M,
            ...o,
            ref: t,
            onClick: u,
            onMouseMove: h,
          })),
          (g[22] = t),
          (g[23] = T),
          (g[24] = o),
          (g[25] = A),
          (g[26] = M),
          (g[27] = u),
          (g[28] = h),
          (g[29] = p))
        : (p = g[29]),
      p
    );
  });
  e7.displayName = "ComposerPrimitive.TriggerPopoverCategoryItem";
  let e9 = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o,
      a,
      l = (0, n.c)(12);
    l[0] !== e
      ? (({ children: s, "aria-label": r, ...i } = e),
        (l[0] = e),
        (l[1] = r),
        (l[2] = s),
        (l[3] = i))
      : ((r = l[1]), (s = l[2]), (i = l[3]));
    let { items: c, activeCategoryId: u, isSearchMode: h, open: p } = e0();
    if (!p || (!u && !h)) return null;
    let g = r ?? "Items";
    return (
      l[4] !== s || l[5] !== c ? ((o = s(c)), (l[4] = s), (l[5] = c), (l[6] = o)) : (o = l[6]),
      l[7] !== t || l[8] !== i || l[9] !== g || l[10] !== o
        ? ((a = (0, m.jsx)(d.s.div, { role: "group", "aria-label": g, ...i, ref: t, children: o })),
          (l[7] = t),
          (l[8] = i),
          (l[9] = g),
          (l[10] = o),
          (l[11] = a))
        : (a = l[11]),
      a
    );
  });
  e9.displayName = "ComposerPrimitive.TriggerPopoverItems";
  let e8 = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o,
      a,
      l,
      c,
      u,
      h,
      p,
      g,
      b = (0, n.c)(30);
    b[0] !== e
      ? (({ item: s, index: r, onClick: i, onMouseMove: o, ...a } = e),
        (b[0] = e),
        (b[1] = r),
        (b[2] = s),
        (b[3] = i),
        (b[4] = o),
        (b[5] = a))
      : ((r = b[1]), (s = b[2]), (i = b[3]), (o = b[4]), (a = b[5]));
    let {
      selectItem: _,
      highlightIndex: v,
      items: y,
      highlightedIndex: S,
      activeCategoryId: w,
      isSearchMode: x,
      popoverId: I,
    } = e0();
    b[6] !== s || b[7] !== _
      ? ((l = () => {
          _(s);
        }),
        (b[6] = s),
        (b[7] = _),
        (b[8] = l))
      : (l = b[8]);
    let E = l;
    b[9] !== r || b[10] !== s.id || b[11] !== y
      ? ((c = r ?? y.findIndex((e) => e.id === s.id)),
        (b[9] = r),
        (b[10] = s.id),
        (b[11] = y),
        (b[12] = c))
      : (c = b[12]);
    let T = c,
      C = (x || null !== w) && T === S;
    b[13] !== v || b[14] !== T
      ? ((u = () => {
          v(T);
        }),
        (b[13] = v),
        (b[14] = T),
        (b[15] = u))
      : (u = b[15]);
    let A = u,
      M = `${I}-option-${s.id}`,
      R = C ? "" : void 0;
    return (
      b[16] !== E || b[17] !== i
        ? ((h = (0, f.mK)(i, E)), (b[16] = E), (b[17] = i), (b[18] = h))
        : (h = b[18]),
      b[19] !== A || b[20] !== o
        ? ((p = (0, f.mK)(o, A)), (b[19] = A), (b[20] = o), (b[21] = p))
        : (p = b[21]),
      b[22] !== t ||
      b[23] !== C ||
      b[24] !== a ||
      b[25] !== M ||
      b[26] !== R ||
      b[27] !== h ||
      b[28] !== p
        ? ((g = (0, m.jsx)(d.s.button, {
            type: "button",
            role: "option",
            id: M,
            "aria-selected": C,
            "data-highlighted": R,
            ...a,
            ref: t,
            onClick: h,
            onMouseMove: p,
          })),
          (b[22] = t),
          (b[23] = C),
          (b[24] = a),
          (b[25] = M),
          (b[26] = R),
          (b[27] = h),
          (b[28] = p),
          (b[29] = g))
        : (g = b[29]),
      g
    );
  });
  e8.displayName = "ComposerPrimitive.TriggerPopoverItem";
  let te = (0, g.forwardRef)((e, t) => {
    let r,
      s,
      i,
      o,
      a = (0, n.c)(10);
    a[0] !== e
      ? (({ onClick: r, ...s } = e), (a[0] = e), (a[1] = r), (a[2] = s))
      : ((r = a[1]), (s = a[2]));
    let { activeCategoryId: l, isSearchMode: c, goBack: u, open: h } = e0();
    return h && l && !c
      ? (a[3] !== u || a[4] !== r
          ? ((i = (0, f.mK)(r, u)), (a[3] = u), (a[4] = r), (a[5] = i))
          : (i = a[5]),
        a[6] !== t || a[7] !== s || a[8] !== i
          ? ((o = (0, m.jsx)(d.s.button, { type: "button", ...s, ref: t, onClick: i })),
            (a[6] = t),
            (a[7] = s),
            (a[8] = i),
            (a[9] = o))
          : (o = a[9]),
        o)
      : null;
  });
  te.displayName = "ComposerPrimitive.TriggerPopoverBack";
  let tt = /:([\w-]{1,64})\[([^\]\n]{1,1024})\](?:\{name=([^}\n]{1,1024})\})?/gu,
    tr = {
      serialize(e) {
        let t = e.id !== e.label ? `{name=${e.id}}` : "";
        return `:${e.type}[${e.label}]${t}`;
      },
      parse(e) {
        let t = [],
          r = 0;
        for (let s of e.matchAll(tt)) {
          s.index > r && t.push({ kind: "text", text: e.slice(r, s.index) });
          let i = s[2];
          (t.push({ kind: "mention", type: s[1], label: i, id: s[3] ?? i }),
            (r = s.index + s[0].length));
        }
        return (r < e.length && t.push({ kind: "text", text: e.slice(r) }), t);
      },
    },
    ts = ({ formatter: e, onExecute: t, removeOnExecute: r }) => {
      let { register: s } = e3(),
        i = (0, h.li)(t);
      return (
        (i.current = t),
        (0, h.vJ)(
          () =>
            s({
              kind: "action",
              formatter: e ?? tr,
              onExecute: (e) => i.current(e),
              ...(void 0 !== r ? { removeOnExecute: r } : {}),
            }),
          [s, e, r],
        ),
        null
      );
    };
  ts.displayName = "ComposerPrimitive.TriggerPopoverAction";
  let ti = ({ formatter: e, onInserted: t }) => {
    let { register: r } = e3(),
      s = (0, h.li)(t);
    return (
      (s.current = t),
      (0, h.vJ)(
        () => r({ kind: "directive", formatter: e ?? tr, onInserted: (e) => s.current?.(e) }),
        [r, e],
      ),
      null
    );
  };
  ti.displayName = "ComposerPrimitive.TriggerPopoverDirective";
  let tn = Object.assign(e4, { Directive: ti, Action: ts });
  var to = (0, s.I)({
    AddAttachment: () => e_,
    AttachmentByIndex: () => eE,
    AttachmentDropzone: () => eM,
    Attachments: () => eC,
    Cancel: () => ef,
    Dictate: () => ek,
    DictationTranscript: () => eO,
    If: () => eB,
    Input: () => eg,
    Queue: () => e$,
    Quote: () => eN,
    QuoteDismiss: () => eL,
    QuoteText: () => eq,
    Root: () => b,
    Send: () => u,
    StopDictation: () => eD,
    Unstable_TriggerPopover: () => tn,
    Unstable_TriggerPopoverBack: () => te,
    Unstable_TriggerPopoverCategories: () => e6,
    Unstable_TriggerPopoverCategoryItem: () => e7,
    Unstable_TriggerPopoverItem: () => e8,
    Unstable_TriggerPopoverItems: () => e9,
    Unstable_TriggerPopoverRoot: () => j,
    unstable_useTriggerPopoverRootContext: () => E,
    unstable_useTriggerPopoverRootContextOptional: () => T,
    unstable_useTriggerPopoverScopeContext: () => e0,
    unstable_useTriggerPopoverScopeContextOptional: () => e1,
    unstable_useTriggerPopoverTriggers: () => C,
    unstable_useTriggerPopoverTriggersOptional: () => k,
  });
};
export default factory;

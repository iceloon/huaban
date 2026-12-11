// Webpack 9376
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { hQ: () => ep });
  var s = r(69716),
    i = r(10683),
    n = r(38349),
    o = r(7016),
    a = r(12115),
    l = r(95155);
  let c = (0, a.forwardRef)((e, t) => {
    let r,
      s = (0, o.c)(3);
    return (
      s[0] !== e || s[1] !== t
        ? ((r = (0, l.jsx)(n.s.div, { ...e, ref: t })), (s[0] = e), (s[1] = t), (s[2] = r))
        : (r = s[2]),
      r
    );
  });
  c.displayName = "ThreadPrimitive.Root";
  var u = r(97405);
  let d = (e) => {
    let { children: t } = e;
    return (0, u.k)(h) ? t : null;
  };
  function h(e) {
    return e.thread.isEmpty;
  }
  d.displayName = "ThreadPrimitive.Empty";
  let p = (e) => {
    var t;
    let r,
      s,
      i,
      n,
      a = (0, o.c)(3);
    return (
      a[0] !== e
        ? (({ children: r, ...s } = e), (a[0] = e), (a[1] = r), (a[2] = s))
        : ((r = a[1]), (s = a[2])),
      ((t = s),
      (n = (0, o.c)(4))[0] !== t.disabled || n[1] !== t.empty || n[2] !== t.running
        ? ((i = (e) =>
            (!0 !== t.empty || !!e.thread.isEmpty) &&
            (!1 !== t.empty || !e.thread.isEmpty) &&
            (!0 !== t.running || !!e.thread.isRunning) &&
            (!1 !== t.running || !e.thread.isRunning) &&
            (!0 !== t.disabled || !!e.thread.isDisabled) &&
            (!1 !== t.disabled || !e.thread.isDisabled) &&
            !0),
          (n[0] = t.disabled),
          (n[1] = t.empty),
          (n[2] = t.running),
          (n[3] = i))
        : (i = n[3]),
      (0, u.k)(i))
        ? r
        : null
    );
  };
  p.displayName = "ThreadPrimitive.If";
  var g = r(71523),
    m = r(1772);
  let f = (e) => {
    let t,
      r = (0, o.c)(2),
      s = (0, m.li)(void 0);
    return (
      r[0] !== e
        ? ((t = (t) => {
            (s.current && (s.current(), (s.current = void 0)), t && (s.current = e(t)));
          }),
          (r[0] = e),
          (r[1] = t))
        : (t = r[1]),
      t
    );
  };
  var b = r(63469),
    _ = r(97506),
    v = r(17347);
  function y(e) {
    return "attributes" !== e.type || "style" !== e.attributeName;
  }
  var S = r(1939),
    w = r(67886);
  let x = a.createContext(!0);
  function I() {
    throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
  }
  let E = (e, t) => {
    let r,
      s,
      i,
      n,
      l = (0, o.c)(11),
      c = (0, w.v)(),
      u =
        ((n = a.useRef(I)),
        a.useInsertionEffect(() => {
          n.current = t;
        }, [t]),
        (...e) => (
          (() => {
            try {
              return a.use(x);
            } catch {
              return !1;
            }
          })() && I(),
          (0, n.current)(...e)
        ));
    l[0] !== e ? ((r = (0, S.l)(e)), (l[0] = e), (l[1] = r)) : (r = l[1]);
    let { scope: d, event: h } = r;
    (l[2] !== c || l[3] !== u || l[4] !== h || l[5] !== d
      ? ((s = () => c.on({ scope: d, event: h }, u)),
        (l[2] = c),
        (l[3] = u),
        (l[4] = h),
        (l[5] = d),
        (l[6] = s))
      : (s = l[6]),
      l[7] !== c || l[8] !== h || l[9] !== d
        ? ((i = [c, d, h]), (l[7] = c), (l[8] = h), (l[9] = d), (l[10] = i))
        : (i = l[10]),
      (0, m.vJ)(s, i));
  };
  var T = r(47527);
  let C = (e, t) => {
      let r,
        s = (0, o.c)(3);
      return (
        s[0] !== t || s[1] !== e
          ? ((r = (r) => {
              if (!e) return;
              let s = e(),
                i = () => {
                  let e = t ? t(r) : r.offsetHeight;
                  s.setHeight(e);
                },
                n = new ResizeObserver(i);
              return (
                n.observe(r),
                i(),
                () => {
                  (n.disconnect(), s.unregister());
                }
              );
            }),
            (s[0] = t),
            (s[1] = e),
            (s[2] = r))
          : (r = s[2]),
        f(r)
      );
    },
    A = (e, t) => {
      let r = `${t}px`;
      return e.style.height !== r && ((e.style.height = r), !0);
    },
    M = (e) => {
      let t = 0,
        r = e;
      for (; r; ) ((t += r.offsetTop), (r = r.offsetParent));
      return t;
    },
    R = ({ viewport: e, anchor: t, tallerThan: r, visibleHeight: s }) => {
      let i = ((e, t) => {
          let r = 0,
            s = e;
          for (; s && s !== t; ) ((r += s.offsetTop), (s = s.offsetParent));
          return s === t ? r : M(e) - M(t);
        })(t, e),
        n = t.offsetHeight;
      return i + Math.max(0, n - (n <= r ? n : s));
    },
    k = ({ isRunning: e, messages: t }) => {
      if (!e) return null;
      let r = t.at(-1),
        s = t.at(-2);
      return s?.role !== "user" || r?.role !== "assistant"
        ? null
        : { anchorId: s.id, targetId: r.id };
    },
    D = (0, a.forwardRef)((e, t) => {
      let r,
        s,
        i,
        a,
        c,
        d,
        h,
        p,
        S,
        w,
        x,
        I,
        M,
        D = (0, o.c)(18);
      (D[0] !== e
        ? (({
            autoScroll: r,
            scrollToBottomOnRunStart: c,
            scrollToBottomOnInitialize: a,
            scrollToBottomOnThreadSwitch: d,
            children: s,
            ...i
          } = e),
          (D[0] = e),
          (D[1] = r),
          (D[2] = s),
          (D[3] = i),
          (D[4] = a),
          (D[5] = c),
          (D[6] = d))
        : ((r = D[1]), (s = D[2]), (i = D[3]), (a = D[4]), (c = D[5]), (d = D[6])),
        D[7] !== r || D[8] !== a || D[9] !== c || D[10] !== d
          ? ((h = {
              autoScroll: r,
              scrollToBottomOnRunStart: c,
              scrollToBottomOnInitialize: a,
              scrollToBottomOnThreadSwitch: d,
            }),
            (D[7] = r),
            (D[8] = a),
            (D[9] = c),
            (D[10] = d),
            (D[11] = h))
          : (h = D[11]));
      let P = (({
          autoScroll: e,
          scrollToBottomOnRunStart: t = !0,
          scrollToBottomOnInitialize: r = !0,
          scrollToBottomOnThreadSwitch: s = !0,
        }) => {
          var i;
          let n,
            a,
            l,
            c = (0, m.li)(null),
            d = (0, u.k)((e) => e.thread.messages.length > 0),
            h = (0, m.li)(!1),
            p = (0, m.li)(null),
            S = (0, g.D0)();
          void 0 === e && (e = "top" !== S.getState().turnAnchor);
          let w = (0, m.li)(0),
            x = (0, m.li)(0),
            I = (0, m.li)(0),
            C = (0, m.li)(0),
            A = (0, m.li)(null),
            M = (0, m.hb)((e) => {
              let t = c.current;
              t && ((A.current = e), t.scrollTo({ top: t.scrollHeight, behavior: e }));
            }, []),
            R = (0, m.hb)(
              (e) => {
                ((A.current = e),
                  null !== p.current && cancelAnimationFrame(p.current),
                  (p.current = requestAnimationFrame(() => {
                    ((p.current = null), M(e));
                  })));
              },
              [M],
            );
          (0, m.Nf)(
            () => () => {
              null !== p.current && cancelAnimationFrame(p.current);
            },
            [],
          );
          let k = (0, m.hb)(() => {
              let e = S.getState();
              return (
                "top" === e.turnAnchor &&
                e.element.viewport === c.current &&
                null !== e.element.anchor
              );
            }, [S]),
            D = () => {
              let e = c.current;
              if (!e) return;
              let t = S.getState().isAtBottom,
                r =
                  1 >= Math.abs(e.scrollHeight - e.scrollTop - e.clientHeight) ||
                  e.scrollHeight <= e.clientHeight;
              ((!r && w.current < e.scrollTop) ||
                (r
                  ? e.scrollHeight > e.clientHeight + 1 && (A.current = null)
                  : w.current > e.scrollTop && x.current === e.scrollHeight && (A.current = null),
                (r || null === A.current) && r !== t && (0, b.s)(S).setState({ isAtBottom: r })),
                (w.current = e.scrollTop),
                (x.current = e.scrollHeight));
            },
            P =
              ((i = () => {
                let t = c.current;
                if (!t) return;
                let { scrollHeight: r, clientHeight: s } = t;
                if (r === I.current && s === C.current) return;
                ((I.current = r), (C.current = s));
                let i = A.current;
                (i && k()
                  ? (A.current = null)
                  : i
                    ? M(i)
                    : e && S.getState().isAtBottom && M("instant"),
                  D());
              }),
              (a = (0, o.c)(2)),
              (l = (0, v.c)(i)),
              a[0] !== l
                ? ((n = (e) => {
                    let t = new ResizeObserver(() => {
                        l();
                      }),
                      r = new MutationObserver((e) => {
                        e.some(y) && l();
                      });
                    return (
                      t.observe(e),
                      r.observe(e, {
                        childList: !0,
                        subtree: !0,
                        attributes: !0,
                        characterData: !0,
                      }),
                      () => {
                        (t.disconnect(), r.disconnect());
                      }
                    );
                  }),
                  (a[0] = l),
                  (a[1] = n))
                : (n = a[1]),
              f(n)),
            O = f((e) => {
              let t = () => {
                A.current = null;
              };
              return (
                e.addEventListener("scroll", D),
                e.addEventListener("pointerdown", t),
                () => {
                  (e.removeEventListener("scroll", D), e.removeEventListener("pointerdown", t));
                }
              );
            });
          return (
            (0, m.Nf)(() => {
              if (r) {
                if (!d) {
                  h.current = !1;
                  return;
                }
                h.current || ((h.current = !0), null === A.current && R("instant"));
              }
            }, [d, R, r]),
            (0, _.O)(({ behavior: e }) => {
              M(e);
            }),
            E("thread.runStart", () => {
              t && "top" !== S.getState().turnAnchor && R("auto");
            }),
            E("threadListItem.switchedTo", () => {
              s && R("instant");
            }),
            (0, T.s)(P, O, c)
          );
        })(h),
        N = C((0, g.qZ)(O), j),
        q = f((0, g.qZ)(B)),
        L = (0, g.D0)();
      D[12] !== L ? ((p = L.getState()), (D[12] = L), (D[13] = p)) : (p = D[13]);
      let V = "top" === p.turnAnchor;
      (((e) => {
        let t,
          r,
          s,
          i,
          n,
          a,
          l = (0, o.c)(13),
          c = (0, g.D0)();
        l[0] !== e
          ? ((t = (t) => {
              if (e) {
                let e;
                return ((e = t.thread), k(e)?.anchorId);
              }
            }),
            (l[0] = e),
            (l[1] = t))
          : (t = l[1]);
        let d = (0, u.k)(t);
        l[2] !== e
          ? ((r = (t) => {
              if (e) {
                let e;
                return ((e = t.thread), k(e)?.targetId);
              }
            }),
            (l[2] = e),
            (l[3] = r))
          : (r = l[3]);
        let h = (0, u.k)(r);
        e: {
          let e;
          if (!d || !h) {
            s = null;
            break e;
          }
          (l[4] !== d || l[5] !== h
            ? ((e = { anchorId: d, targetId: h }), (l[4] = d), (l[5] = h), (l[6] = e))
            : (e = l[6]),
            (s = e));
        }
        let p = s;
        (l[7] !== p || l[8] !== c
          ? ((i = () => {
              if (!p) return;
              let e = c.getState(),
                t = e.topAnchorTurn;
              (t?.anchorId !== p.anchorId || t.targetId !== p.targetId) && e.setTopAnchorTurn(p);
            }),
            (n = [p, c]),
            (l[7] = p),
            (l[8] = c),
            (l[9] = i),
            (l[10] = n))
          : ((i = l[9]), (n = l[10])),
          (0, m.Nf)(i, n),
          l[11] !== c
            ? ((a = () => {
                c.getState().setTopAnchorTurn(null);
              }),
              (l[11] = c),
              (l[12] = a))
            : (a = l[12]));
        let f = a;
        (E("thread.initialize", f), E("threadListItem.switchedTo", f));
      })(V),
        (I = (0, o.c)(4)),
        (M = (0, g.D0)()),
        I[0] !== V || I[1] !== M
          ? ((w = () => {
              if (V) {
                var e, t;
                let r, s, i, n, o, a, l, c, u, d, h, p;
                return (
                  (s = null),
                  (e = function () {
                    var e;
                    let t,
                      i,
                      o = M.getState(),
                      { viewport: a, anchor: l, target: c } = o.element,
                      u = o.targetConfig;
                    if ("top" !== o.turnAnchor || !a || !l || !c || !u) {
                      (h.disconnect(), s && (A(s, 0), s.remove()));
                      return;
                    }
                    if (
                      (((s ??=
                        (((t = document.createElement("div")).dataset.auiTopAnchorReserve = ""),
                        (t.style.height = "0px"),
                        (t.style.flexShrink = "0"),
                        (t.style.pointerEvents = "none"),
                        t.setAttribute("aria-hidden", "true"),
                        t)).parentElement !== c.parentElement ||
                        s.previousElementSibling !== c) &&
                        c.after(s),
                      h.target(a, l, c),
                      A(
                        s,
                        (({ viewport: e, reserve: t, ...r }) =>
                          (({ scrollHeight: e, ...t }) => {
                            let { viewport: r } = t;
                            return Math.max(0, R(t) + r.clientHeight - e);
                          })({ viewport: e, ...r, scrollHeight: e.scrollHeight - t.offsetHeight }))(
                          { viewport: a, anchor: l, reserve: s, ...u },
                        ),
                      ))
                    )
                      return void n.schedule();
                    let d = l.dataset.messageId;
                    if (void 0 !== d && r === d) return;
                    let p =
                      ((e = R({ viewport: a, anchor: l, ...u })),
                      Math.round(e * (i = window.devicePixelRatio || 1)) / i);
                    (Math.abs(a.scrollTop - p) > 1 && a.scrollTo({ top: p, behavior: "smooth" }),
                      void 0 !== d && (r = d));
                  }),
                  (i = null),
                  (o = new ResizeObserver(
                    (t = (n = {
                      schedule: () => {
                        null === i &&
                          (i = requestAnimationFrame(() => {
                            ((i = null), e());
                          }));
                      },
                      cancel: () => {
                        null !== i && (cancelAnimationFrame(i), (i = null));
                      },
                    }).schedule),
                  )),
                  (a = new MutationObserver(t)),
                  (l = null),
                  (c = null),
                  (u = null),
                  (h = {
                    target: (e, t, r) => {
                      (l !== e || c !== t || u !== r) &&
                        (d(),
                        o.observe(e),
                        o.observe(t),
                        o.observe(r),
                        a.observe(r, { childList: !0, subtree: !0, characterData: !0 }),
                        (l = e),
                        (c = t),
                        (u = r));
                    },
                    disconnect: (d = () => {
                      (o.disconnect(), a.disconnect(), (l = null), (c = null), (u = null));
                    }),
                  }),
                  n.schedule(),
                  (p = M.subscribe(n.schedule)),
                  () => {
                    (n.cancel(), p(), h.disconnect(), s?.remove());
                  }
                );
              }
            }),
            (x = [V, M]),
            (I[0] = V),
            (I[1] = M),
            (I[2] = w),
            (I[3] = x))
          : ((w = I[2]), (x = I[3])),
        (0, m.Nf)(w, x));
      let J = (0, T.s)(t, P, N, q);
      return (
        D[14] !== s || D[15] !== J || D[16] !== i
          ? ((S = (0, l.jsx)(n.s.div, { ...i, ref: J, children: s })),
            (D[14] = s),
            (D[15] = J),
            (D[16] = i),
            (D[17] = S))
          : (S = D[17]),
        S
      );
    });
  D.displayName = "ThreadPrimitive.ViewportScrollable";
  let P = (0, a.forwardRef)((e, t) => {
    let r,
      s,
      n,
      a,
      c,
      u,
      d = (0, o.c)(13);
    return (
      d[0] !== e
        ? (({ turnAnchor: n, topAnchorMessageClamp: s, ...r } = e),
          (d[0] = e),
          (d[1] = r),
          (d[2] = s),
          (d[3] = n))
        : ((r = d[1]), (s = d[2]), (n = d[3])),
      d[4] !== s || d[5] !== n
        ? ((a = { turnAnchor: n, topAnchorMessageClamp: s }), (d[4] = s), (d[5] = n), (d[6] = a))
        : (a = d[6]),
      d[7] !== r || d[8] !== t
        ? ((c = (0, l.jsx)(D, { ...r, ref: t })), (d[7] = r), (d[8] = t), (d[9] = c))
        : (c = d[9]),
      d[10] !== a || d[11] !== c
        ? ((u = (0, l.jsx)(i.n, { options: a, children: c })),
          (d[10] = a),
          (d[11] = c),
          (d[12] = u))
        : (u = d[12]),
      u
    );
  });
  function O(e) {
    return e.registerViewport;
  }
  function j(e) {
    return e.clientHeight;
  }
  function B(e) {
    return e.registerViewportElement;
  }
  P.displayName = "ThreadPrimitive.Viewport";
  let N = (0, a.forwardRef)((e, t) => {
    let r,
      s = (0, o.c)(3),
      i = (0, T.s)(t, C((0, g.qZ)(q), L));
    return (
      s[0] !== e || s[1] !== i
        ? ((r = (0, l.jsx)(n.s.div, { ...e, ref: i })), (s[0] = e), (s[1] = i), (s[2] = r))
        : (r = s[2]),
      r
    );
  });
  function q(e) {
    return e.registerContentInset;
  }
  function L(e) {
    let t = parseFloat(getComputedStyle(e).marginTop) || 0;
    return e.offsetHeight + t;
  }
  N.displayName = "ThreadPrimitive.ViewportFooter";
  var V = r(52185),
    J = r(63718);
  let F = (e) => {
      let t,
        r,
        s,
        i,
        n = (0, o.c)(10),
        { index: a, children: c } = e;
      (n[0] !== a
        ? ((t = (0, V.w)({
            source: "thread",
            query: { type: "index", index: a },
            get: (e) => e.thread().message({ index: a }),
          })),
          (n[0] = a),
          (n[1] = t))
        : (t = n[1]),
        n[2] !== a
          ? ((r = (0, V.w)({
              source: "message",
              query: {},
              get: (e) => e.thread().message({ index: a }).composer(),
            })),
            (n[2] = a),
            (n[3] = r))
          : (r = n[3]),
        n[4] !== t || n[5] !== r
          ? ((s = { message: t, composer: r }), (n[4] = t), (n[5] = r), (n[6] = s))
          : (s = n[6]));
      let u = (0, w.v)(s);
      return (
        n[7] !== u || n[8] !== c
          ? ((i = (0, l.jsx)(J.lv, { value: u, children: c })), (n[7] = u), (n[8] = c), (n[9] = i))
          : (i = n[9]),
        i
      );
    },
    $ = (e) => {
      let t,
        r,
        s,
        i,
        n = (0, o.c)(10),
        { id: a, children: c } = e;
      (n[0] !== a
        ? ((t = (0, V.w)({
            source: "thread",
            query: { type: "id", id: a },
            get: (e) => e.thread().message({ id: a }),
          })),
          (n[0] = a),
          (n[1] = t))
        : (t = n[1]),
        n[2] !== a
          ? ((r = (0, V.w)({
              source: "message",
              query: {},
              get: (e) => e.thread().message({ id: a }).composer(),
            })),
            (n[2] = a),
            (n[3] = r))
          : (r = n[3]),
        n[4] !== t || n[5] !== r
          ? ((s = { message: t, composer: r }), (n[4] = t), (n[5] = r), (n[6] = s))
          : (s = n[6]));
      let u = (0, w.v)(s);
      return (
        n[7] !== u || n[8] !== c
          ? ((i = (0, l.jsx)(J.lv, { value: u, children: c })), (n[7] = u), (n[8] = c), (n[9] = i))
          : (i = n[9]),
        i
      );
    };
  var z = r(22784);
  let U = (e, t) =>
      e.Message === t.Message &&
      e.EditComposer === t.EditComposer &&
      e.UserEditComposer === t.UserEditComposer &&
      e.AssistantEditComposer === t.AssistantEditComposer &&
      e.SystemEditComposer === t.SystemEditComposer &&
      e.UserMessage === t.UserMessage &&
      e.AssistantMessage === t.AssistantMessage &&
      e.SystemMessage === t.SystemMessage,
    K = () => null,
    Y = new WeakMap(),
    Z = (e) => {
      let t,
        r,
        s = (0, o.c)(6),
        { components: i } = e,
        n = (0, u.k)(ee),
        a = (0, u.k)(et);
      s[0] !== i || s[1] !== a || s[2] !== n
        ? ((t = ((e, t, r) => {
            switch (t) {
              case "user":
                if (r) return e.UserEditComposer ?? e.EditComposer ?? e.UserMessage ?? e.Message;
                return e.UserMessage ?? e.Message;
              case "assistant":
                if (r)
                  return (
                    e.AssistantEditComposer ?? e.EditComposer ?? e.AssistantMessage ?? e.Message
                  );
                return e.AssistantMessage ?? e.Message;
              case "system":
                if (r)
                  return e.SystemEditComposer ?? e.EditComposer ?? e.SystemMessage ?? e.Message;
                return e.SystemMessage ?? e.Message ?? K;
              default:
                throw Error(`Unknown message role: ${t}`);
            }
          })(i, n, a)),
          (s[0] = i),
          (s[1] = a),
          (s[2] = n),
          (s[3] = t))
        : (t = s[3]);
      let c = t;
      return (s[4] !== c ? ((r = (0, l.jsx)(c, {})), (s[4] = c), (s[5] = r)) : (r = s[5]), r);
    },
    H = (0, a.memo)(
      (e) => {
        let t,
          r,
          s = (0, o.c)(5),
          { index: i, components: n } = e;
        return (
          s[0] !== n
            ? ((t = (0, l.jsx)(Z, { components: n })), (s[0] = n), (s[1] = t))
            : (t = s[1]),
          s[2] !== i || s[3] !== t
            ? ((r = (0, l.jsx)(F, { index: i, children: t })), (s[2] = i), (s[3] = t), (s[4] = r))
            : (r = s[4]),
          r
        );
      },
      (e, t) => e.index === t.index && U(e.components, t.components),
    );
  H.displayName = "ThreadPrimitive.MessageByIndex";
  let Q = (0, a.memo)(
    (e) => {
      let t,
        r,
        s,
        i = (0, o.c)(7),
        { messageId: n, components: a } = e;
      return (i[0] !== n
        ? ((t = (e) => {
            var t;
            let r;
            return (
              (t = e.thread.messages),
              (r = Y.get(t)) || ((r = new Set(t.map((e) => e.id))), Y.set(t, r)),
              r.has(n)
            );
          }),
          (i[0] = n),
          (i[1] = t))
        : (t = i[1]),
      (0, u.k)(t))
        ? (i[2] !== a
            ? ((r = (0, l.jsx)(Z, { components: a })), (i[2] = a), (i[3] = r))
            : (r = i[3]),
          i[4] !== n || i[5] !== r
            ? ((s = (0, l.jsx)($, { id: n, children: r })), (i[4] = n), (i[5] = r), (i[6] = s))
            : (s = i[6]),
          s)
        : null;
    },
    (e, t) => e.messageId === t.messageId && U(e.components, t.components),
  );
  Q.displayName = "ThreadPrimitive.Unstable_MessageById";
  let W = ({ children: e }) => {
      let t = (0, u.k)((e) => e.thread.messages.length);
      return (0, m.Kr)(
        () =>
          0 === t
            ? null
            : Array.from({ length: t }, (t, r) =>
                (0, l.jsx)(
                  F,
                  {
                    index: r,
                    children: (0, l.jsx)(z.L, {
                      getItemState: (e) => e.thread().message({ index: r }).getState(),
                      children: (t) =>
                        e({
                          get message() {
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
    G = (e) => {
      let t,
        r = (0, o.c)(4),
        { components: s, children: i } = e;
      if (s) {
        let e;
        return (
          r[0] !== s
            ? ((e = (0, l.jsx)(W, { children: () => (0, l.jsx)(Z, { components: s }) })),
              (r[0] = s),
              (r[1] = e))
            : (e = r[1]),
          e
        );
      }
      return (
        r[2] !== i ? ((t = (0, l.jsx)(W, { children: i })), (r[2] = i), (r[3] = t)) : (t = r[3]),
        t
      );
    };
  G.displayName = "ThreadPrimitive.Messages";
  let X = (0, a.memo)(G, (e, t) =>
    e.children || t.children ? e.children === t.children : U(e.components, t.components),
  );
  function ee(e) {
    return e.message.role;
  }
  function et(e) {
    return e.message.composer.isEditing;
  }
  var er = r(30262);
  let es = (0, er.x)(
    "ThreadPrimitive.ScrollToBottom",
    (e) => {
      let t,
        r,
        s = (0, o.c)(5);
      s[0] !== e ? ((t = void 0 === e ? {} : e), (s[0] = e), (s[1] = t)) : (t = s[1]);
      let { behavior: i } = t,
        n = (0, g.qZ)(ei),
        a = (0, g.D0)();
      s[2] !== i || s[3] !== a
        ? ((r = () => {
            a.getState().scrollToBottom({ behavior: i });
          }),
          (s[2] = i),
          (s[3] = a),
          (s[4] = r))
        : (r = s[4]);
      let l = r;
      return n ? null : l;
    },
    ["behavior"],
  );
  function ei(e) {
    return e.isAtBottom;
  }
  function en(e) {
    return e.thread.isDisabled;
  }
  let eo = (0, er.x)(
      "ThreadPrimitive.Suggestion",
      (e) => {
        let t,
          r = (0, o.c)(4),
          { prompt: s, send: i, clearComposer: n, autoSend: a } = e,
          l = i ?? a ?? !1;
        r[0] !== n || r[1] !== s || r[2] !== l
          ? ((t = { prompt: s, send: l, clearComposer: n }),
            (r[0] = n),
            (r[1] = s),
            (r[2] = l),
            (r[3] = t))
          : (t = r[3]);
        let { disabled: c, trigger: d } = ((e) => {
          let t,
            r,
            s = (0, o.c)(8),
            { prompt: i, send: n, clearComposer: a } = e,
            l = void 0 === a || a,
            c = (0, w.v)(),
            d = (0, u.k)(en),
            h = n ?? !1;
          s[0] !== c || s[1] !== l || s[2] !== i || s[3] !== h
            ? ((t = () => {
                let e = c.thread().getState().isRunning;
                if (h && !e)
                  (c
                    .thread()
                    .append({
                      content: [{ type: "text", text: i }],
                      runConfig: c.composer().getState().runConfig,
                    }),
                    l && c.composer().setText(""));
                else if (l) c.composer().setText(i);
                else {
                  let e = c.composer().getState().text;
                  c.composer().setText(e.trim() ? `${e} ${i}` : i);
                }
              }),
              (s[0] = c),
              (s[1] = l),
              (s[2] = i),
              (s[3] = h),
              (s[4] = t))
            : (t = s[4]);
          let p = t;
          return (
            s[5] !== d || s[6] !== p
              ? ((r = { trigger: p, disabled: d }), (s[5] = d), (s[6] = p), (s[7] = r))
              : (r = s[7]),
            r
          );
        })(t);
        return c ? null : d;
      },
      ["prompt", "send", "clearComposer", "autoSend", "method"],
    ),
    ea = (e) => {
      let t,
        r,
        s,
        i = (0, o.c)(7),
        { index: n, children: a } = e;
      (i[0] !== n
        ? ((t = (0, V.w)({
            source: "suggestions",
            query: { index: n },
            get: (e) => e.suggestions().suggestion({ index: n }),
          })),
          (i[0] = n),
          (i[1] = t))
        : (t = i[1]),
        i[2] !== t ? ((r = { suggestion: t }), (i[2] = t), (i[3] = r)) : (r = i[3]));
      let c = (0, w.v)(r);
      return (
        i[4] !== c || i[5] !== a
          ? ((s = (0, l.jsx)(J.lv, { value: c, children: a })), (i[4] = c), (i[5] = a), (i[6] = s))
          : (s = i[6]),
        s
      );
    },
    el = (e) => {
      let t,
        r = (0, o.c)(2),
        { components: s } = e,
        i = s.Suggestion;
      return (r[0] !== i ? ((t = (0, l.jsx)(i, {})), (r[0] = i), (r[1] = t)) : (t = r[1]), t);
    },
    ec = (0, a.memo)(
      (e) => {
        let t,
          r,
          s = (0, o.c)(5),
          { index: i, components: n } = e;
        return (
          s[0] !== n
            ? ((t = (0, l.jsx)(el, { components: n })), (s[0] = n), (s[1] = t))
            : (t = s[1]),
          s[2] !== i || s[3] !== t
            ? ((r = (0, l.jsx)(ea, { index: i, children: t })), (s[2] = i), (s[3] = t), (s[4] = r))
            : (r = s[4]),
          r
        );
      },
      (e, t) => e.index === t.index && e.components.Suggestion === t.components.Suggestion,
    );
  ec.displayName = "ThreadPrimitive.SuggestionByIndex";
  let eu = ({ children: e }) => {
      let t = (0, u.k)((e) => e.suggestions.suggestions.length);
      return (0, m.Kr)(
        () =>
          0 === t
            ? null
            : Array.from({ length: t }, (t, r) =>
                (0, l.jsx)(
                  ea,
                  {
                    index: r,
                    children: (0, l.jsx)(z.L, {
                      getItemState: (e) => e.suggestions().suggestion({ index: r }).getState(),
                      children: (t) =>
                        e({
                          get suggestion() {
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
    ed = (e) => {
      let t,
        r = (0, o.c)(4),
        { components: s, children: i } = e;
      if (s) {
        let e;
        return (
          r[0] !== s
            ? ((e = (0, l.jsx)(eu, { children: () => (0, l.jsx)(el, { components: s }) })),
              (r[0] = s),
              (r[1] = e))
            : (e = r[1]),
          e
        );
      }
      return (
        r[2] !== i ? ((t = (0, l.jsx)(eu, { children: i })), (r[2] = i), (r[3] = t)) : (t = r[3]),
        t
      );
    };
  ed.displayName = "ThreadPrimitive.Suggestions";
  let eh = (0, a.memo)(ed, (e, t) =>
    e.children || t.children
      ? e.children === t.children
      : e.components.Suggestion === t.components.Suggestion,
  );
  var ep = (0, s.I)({
    Empty: () => d,
    If: () => p,
    MessageByIndex: () => H,
    Messages: () => X,
    Root: () => c,
    ScrollToBottom: () => es,
    Suggestion: () => eo,
    SuggestionByIndex: () => ec,
    Suggestions: () => eh,
    Unstable_MessageById: () => Q,
    Viewport: () => P,
    ViewportFooter: () => N,
    ViewportProvider: () => i.n,
  });
};
export default factory;

// Webpack 31814
const factory = (e, t, r) => {
  r.d(t, { K: () => m });
  var n = r(6791),
    o = r(14718),
    l = r(15495),
    i = r(97827),
    s = r(81456),
    a = r(66652),
    u = r(64951),
    c = r(18813);
  let d = {},
    f = {},
    p = "";
  function h(e, t) {
    return (0, n.ZU)(e) ? e : t;
  }
  function g(e, t, r) {
    return /hidden|clip/.test(e.getComputedStyle(h(t, r)).overflowY);
  }
  class v {
    acquire(e) {
      return (
        (this.lockCount += 1),
        1 === this.lockCount &&
          null === this.restore &&
          this.timeoutLock.start(0, () => this.lock(e)),
        this.release
      );
    }
    lock(e) {
      let t, r, a;
      if (0 === this.lockCount || null !== this.restore) return;
      let u = (0, s.R)(e),
        v = u.documentElement,
        b = u.body,
        m = (0, n.zk)(v);
      if (g(m, v, b)) {
        let t = new m.MutationObserver(() => {
            g(m, v, b) || (t.disconnect(), (this.restore = null), this.lock(e));
          }),
          r = { attributes: !0 };
        (t.observe(v, r), t.observe(b, r), (this.restore = () => t.disconnect()));
        return;
      }
      let w =
        i.s4 ||
        !(function (e) {
          if ("u" < typeof document) return !1;
          let t = (0, s.R)(e);
          return (0, n.zk)(t).innerWidth - t.documentElement.clientWidth > 0;
        })(e);
      this.restore = w
        ? ((a = {
            overflowY: (r = h((t = (0, s.R)(e)).documentElement, t.body)).style.overflowY,
            overflowX: r.style.overflowX,
          }),
          Object.assign(r.style, { overflowY: "hidden", overflowX: "hidden" }),
          () => {
            Object.assign(r.style, a);
          })
        : (function (e) {
            let t = (0, s.R)(e),
              r = t.documentElement,
              i = t.body,
              a = (0, n.zk)(r),
              u = 0,
              g = 0,
              v = !1,
              b = c.KP.create();
            if (l.Fp && (a.visualViewport?.scale ?? 1) !== 1) return () => {};
            function m() {
              let t = a.getComputedStyle(r),
                n = a.getComputedStyle(i),
                o = (t.scrollbarGutter || "").includes("both-edges")
                  ? "stable both-edges"
                  : "stable";
              ((u = r.scrollTop),
                (g = r.scrollLeft),
                (d = {
                  scrollbarGutter: r.style.scrollbarGutter,
                  overflowY: r.style.overflowY,
                  overflowX: r.style.overflowX,
                }),
                (p = r.style.scrollBehavior),
                (f = {
                  position: i.style.position,
                  height: i.style.height,
                  width: i.style.width,
                  boxSizing: i.style.boxSizing,
                  overflowY: i.style.overflowY,
                  overflowX: i.style.overflowX,
                  scrollBehavior: i.style.scrollBehavior,
                }));
              let l = r.scrollHeight > r.clientHeight,
                c = r.scrollWidth > r.clientWidth,
                b = "scroll" === t.overflowY || "scroll" === n.overflowY,
                m = "scroll" === t.overflowX || "scroll" === n.overflowX,
                w = Math.max(0, a.innerWidth - i.clientWidth),
                y = Math.max(0, a.innerHeight - i.clientHeight),
                R = parseFloat(n.marginTop) + parseFloat(n.marginBottom),
                k = parseFloat(n.marginLeft) + parseFloat(n.marginRight),
                S = h(r, i);
              if (
                (v = (function (e) {
                  if (
                    !(
                      "u" > typeof CSS &&
                      CSS.supports &&
                      CSS.supports("scrollbar-gutter", "stable")
                    ) ||
                    "u" < typeof document
                  )
                    return !1;
                  let t = (0, s.R)(e),
                    r = t.documentElement,
                    n = h(r, t.body),
                    o = n.style.overflowY,
                    l = r.style.scrollbarGutter;
                  ((r.style.scrollbarGutter = "stable"), (n.style.overflowY = "scroll"));
                  let i = n.offsetWidth;
                  n.style.overflowY = "hidden";
                  let a = n.offsetWidth;
                  return ((n.style.overflowY = o), (r.style.scrollbarGutter = l), i === a);
                })(e))
              ) {
                ((r.style.scrollbarGutter = o),
                  (S.style.overflowY = "hidden"),
                  (S.style.overflowX = "hidden"));
                return;
              }
              (Object.assign(r.style, {
                scrollbarGutter: o,
                overflowY: "hidden",
                overflowX: "hidden",
              }),
                (l || b) && (r.style.overflowY = "scroll"),
                (c || m) && (r.style.overflowX = "scroll"),
                Object.assign(i.style, {
                  position: "relative",
                  height: R || y ? `calc(100dvh - ${R + y}px)` : "100dvh",
                  width: k || w ? `calc(100vw - ${k + w}px)` : "100vw",
                  boxSizing: "border-box",
                  overflowY: "hidden",
                  overflowX: "hidden",
                  scrollBehavior: "unset",
                }),
                (i.scrollTop = u),
                (i.scrollLeft = g),
                r.setAttribute("data-base-ui-scroll-locked", ""),
                (r.style.scrollBehavior = "unset"));
            }
            function w() {
              (Object.assign(r.style, d),
                Object.assign(i.style, f),
                v ||
                  ((r.scrollTop = u),
                  (r.scrollLeft = g),
                  r.removeAttribute("data-base-ui-scroll-locked"),
                  (r.style.scrollBehavior = p)));
            }
            m();
            let y = (0, o.q)(a, "resize", function () {
              (w(), b.request(m));
            });
            return () => {
              (b.cancel(), w(), "function" == typeof a.removeEventListener && y());
            };
          })(e);
    }
    constructor() {
      ((this.lockCount = 0),
        (this.restore = null),
        (this.timeoutLock = u.E.create()),
        (this.timeoutUnlock = u.E.create()),
        (this.release = () => {
          ((this.lockCount -= 1),
            0 === this.lockCount && this.restore && this.timeoutUnlock.start(0, this.unlock));
        }),
        (this.unlock = () => {
          0 === this.lockCount && this.restore && (this.restore?.(), (this.restore = null));
        }));
    }
  }
  let b = new v();
  function m(e = !0, t = null) {
    (0, a.g)(() => {
      if (e) return b.acquire(t);
    }, [e, t]);
  }
};
export default factory;

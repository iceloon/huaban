// Webpack 73070
const factory = (e, t, n) => {
  n.d(t, { V: () => c });
  var r = n(47650),
    i = n(18813),
    o = n(23068),
    l = n(33654),
    u = n(5122);
  let s = null;
  function c(e, t = !1, n = !1) {
    let a = (0, i.NR)();
    return (0, o.K)((i, o = null) => {
      a.cancel();
      let c = (0, l.q)(e);
      if (null == c) return;
      let f = () => {
        if (!n) return void r.flushSync(i);
        if (!s) {
          let e = [];
          ((s = e),
            queueMicrotask(() => {
              ((s = null),
                r.flushSync(() => {
                  for (let t of e) t();
                }));
            }));
        }
        s.push(() => {
          o?.aborted || i();
        });
      };
      if ("function" != typeof c.getAnimations || globalThis.BASE_UI_ANIMATIONS_DISABLED)
        return void i();
      function d() {
        Promise.all(c.getAnimations().map((e) => e.finished)).then(
          () => {
            o?.aborted || f();
          },
          () => {
            o?.aborted ||
              (c.getAnimations().some((e) => e.pending || "finished" !== e.playState) ? d() : f());
          },
        );
      }
      if (t) {
        let e = u.e;
        if (!c.hasAttribute(e)) return void a.request(d);
        let t = new MutationObserver(() => {
          c.hasAttribute(e) || (t.disconnect(), d());
        });
        return (
          t.observe(c, { attributes: !0, attributeFilter: [e] }),
          void o?.addEventListener("abort", () => t.disconnect(), { once: !0 })
        );
      }
      a.request(d);
    });
  }
};
export default factory;

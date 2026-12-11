// Webpack 85979 · VisitorTracker from the shared canvas route layout
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { VisitorTracker: () => s });
  var a = n(12115),
    i = n(73321),
    r = n(56774),
    o = n(46964);
  function s() {
    let e = (0, i.usePathname)(),
      t = (0, a.useRef)({ pathname: "", id: "", sent: !1 }),
      n = (0, a.useRef)([]),
      s = (0, a.useRef)(null),
      d = (0, a.useRef)({ lastSent: 0, lastId: "", pending: !1 });
    return (
      (0, a.useEffect)(() => {
        (t.current.pathname === e && t.current.id) ||
          ((t.current = { pathname: e ?? "", id: crypto.randomUUID(), sent: !1 }),
          n.current.push(t.current));
        let a = Date.now(),
          i = () => {
            let i = Date.now(),
              l = d.current,
              u = n.current[0] ?? t.current;
            "visible" !== document.visibilityState ||
              i - a >= 6e4 ||
              (l.lastId === u.id && i - l.lastSent < 25e3) ||
              l.pending ||
              ((l.pending = !0),
              (l.lastSent = i),
              (l.lastId = u.id),
              (0, r.wW)(
                !u.sent
                  ? {
                      type: "page_view",
                      id: u.id,
                      page: (0, o.gQ)("pathname" in u ? String(u.pathname) : (e ?? "")),
                    }
                  : void 0,
              )
                .then((e) => {
                  e.ok && ((u.sent = !0), n.current[0] === u && n.current.shift());
                })
                .catch(() => void 0)
                .finally(() => {
                  ((l.pending = !1), u.sent && n.current.length && s.current?.());
                }));
          };
        s.current = i;
        let l = () => {
            ((a = Date.now()), i());
          },
          u = () => {
            "visible" === document.visibilityState && l();
          },
          c = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"];
        for (let e of c) window.addEventListener(e, l, { passive: !0 });
        document.addEventListener("visibilitychange", u);
        let f = window.setInterval(i, 3e4);
        return (
          i(),
          () => {
            for (let e of ((s.current = null), window.clearInterval(f), c))
              window.removeEventListener(e, l);
            document.removeEventListener("visibilitychange", u);
          }
        );
      }, [e]),
      (0, a.useEffect)(() => {
        let e = 0,
          t = () => {
            Date.now() - e < 6e4 ||
              ((e = Date.now()), (0, r.sx)({ type: "page_error", errorCode: "unexpected" }));
          };
        return (
          window.addEventListener("error", t),
          window.addEventListener("unhandledrejection", t),
          () => {
            (window.removeEventListener("error", t),
              window.removeEventListener("unhandledrejection", t));
          }
        );
      }, []),
      null
    );
  }
};
export default factory;

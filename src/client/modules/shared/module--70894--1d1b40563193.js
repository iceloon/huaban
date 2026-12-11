// Webpack 70894
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "AppRouterAnnouncer", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = r(12115),
    a = r(47650),
    u = "next-route-announcer";
  function l({ tree: e }) {
    let [t, r] = (0, n.useState)(null);
    (0, n.useEffect)(
      () => (
        r(
          (function () {
            let e = document.getElementsByName(u)[0];
            if (e?.shadowRoot?.childNodes[0]) return e.shadowRoot.childNodes[0];
            {
              let e = document.createElement(u);
              e.style.cssText = "position:absolute";
              let t = document.createElement("div");
              return (
                (t.ariaLive = "assertive"),
                (t.id = "__next-route-announcer__"),
                (t.role = "alert"),
                (t.style.cssText =
                  "position:absolute;border:0;height:1px;margin:-1px;padding:0;width:1px;clip:rect(0 0 0 0);overflow:hidden;white-space:nowrap;word-wrap:normal"),
                e.attachShadow({ mode: "open" }).appendChild(t),
                document.body.appendChild(e),
                t
              );
            }
          })(),
        ),
        () => {
          let e = document.getElementsByTagName(u)[0];
          e?.isConnected && document.body.removeChild(e);
        }
      ),
      [],
    );
    let [o, i] = (0, n.useState)(""),
      s = (0, n.useRef)(void 0);
    return (
      (0, n.useEffect)(() => {
        let e = "";
        if (document.title) e = document.title;
        else {
          let t = document.querySelector("h1");
          t && (e = t.innerText || t.textContent || "");
        }
        (void 0 !== s.current && s.current !== e && i(e), (s.current = e));
      }, [e]),
      t ? (0, a.createPortal)(o, t) : null
    );
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

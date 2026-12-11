// Webpack 71878
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { JU: () => l, c5: () => n, n6: () => a });
  var s = r(24019),
    i = r(95452);
  let n = Symbol("assistant-ui.store.proxiedAssistantState"),
    o = (e) => "on" === e || "subscribe" === e || "symbol" == typeof e,
    a = (e) => {
      class t extends s.w {
        get(t, r) {
          let n = (0, s.J)(r, "AssistantState");
          return !1 !== n ? n : o(r) ? void 0 : (0, i.dE)(e[r]());
        }
        ownKeys() {
          return Object.keys(e).filter((e) => !o(e));
        }
        has(t, r) {
          return !o(r) && r in e;
        }
      }
      return new Proxy({}, new t());
    },
    l = (e) => e[n];
};
export default factory;

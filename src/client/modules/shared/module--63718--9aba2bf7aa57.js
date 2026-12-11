// Webpack 63718
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { S8: () => f, eI: () => d, jJ: () => c, lv: () => b, wl: () => p });
  var s = r(24019),
    i = r(71878),
    n = r(1772),
    o = r(95155);
  let a = () => () => {},
    l = (e) => {
      let t = () => {
        throw Error(e);
      };
      return ((t.source = null), (t.query = null), t);
    },
    c = new Proxy(
      {},
      new (class extends s.w {
        get(e, t) {
          if ("subscribe" === t || "on" === t) return a;
          if (t === i.c5) return u;
          let r = (0, s.J)(t, "DefaultAssistantClient");
          return !1 !== r
            ? r
            : l(
                "You are using a component or hook that requires an AuiProvider. Wrap your component in an <AuiProvider> component.",
              );
        }
        ownKeys() {
          return ["subscribe", "on", i.c5];
        }
        has(e, t) {
          return "subscribe" === t || "on" === t || t === i.c5;
        }
      })(),
    ),
    u = (0, i.n6)(c),
    d = () =>
      new Proxy(
        {},
        {
          get(e, t) {
            let r = (0, s.J)(t, "AssistantClient");
            return !1 !== r ? r : l(`The current scope does not have a "${String(t)}" property.`);
          },
        },
      ),
    h = (0, n.q6)(c),
    p = Symbol("assistant-ui.store.useEffects"),
    g = () => {},
    m = () => ((0, n.vJ)(f()[p] ?? g), null),
    f = () => (0, n.NT)(h),
    b = ({ value: e, children: t }) =>
      (0, o.jsxs)(h.Provider, { value: e, children: [(0, o.jsx)(m, {}), t] });
};
export default factory;

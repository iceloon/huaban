// Webpack 97378
const factory = (e, t, n) => {
  n.d(t, { $: () => l });
  var r = n(12115),
    i = n(66652),
    o = n(18813);
  function l(e, t = !1, n = !1, u = !1) {
    let [s, c] = r.useState(e && t ? "idle" : void 0),
      [a, f] = r.useState(e && !u);
    return (
      e && !a && (f(!0), c("starting")),
      e || !a || "ending" === s || n || c("ending"),
      e || a || "ending" !== s || c(void 0),
      (0, i.g)(() => {
        if (!e && a && "ending" !== s && n) {
          let e = o.KP.request(() => {
            c("ending");
          });
          return () => {
            o.KP.cancel(e);
          };
        }
      }, [e, a, s, n]),
      (0, i.g)(() => {
        if (!e || t) return;
        let n = o.KP.request(() => {
          c(void 0);
        });
        return () => {
          o.KP.cancel(n);
        };
      }, [t, e]),
      (0, i.g)(() => {
        if (!e || !t) return;
        e && a && "idle" !== s && c("starting");
        let n = o.KP.request(() => {
          c("idle");
        });
        return () => {
          o.KP.cancel(n);
        };
      }, [t, e, a, s]),
      { mounted: a, setMounted: f, transitionStatus: s }
    );
  }
};
export default factory;

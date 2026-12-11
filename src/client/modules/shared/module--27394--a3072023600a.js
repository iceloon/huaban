// Webpack 27394
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    u4: () => c,
    fp: () => u,
    HO: () => h,
    lX: () => p,
    a1: () => f,
    A1: () => s,
    h: () => g,
  });
  var r = n(24167),
    i = n(12115),
    o = n(83102);
  function s(e, t, n = []) {
    let r = i.useRef(t);
    r.current = t;
    let [a, l, d] = i.useMemo(() => {
      let t = null,
        n = new o.VM(`useStateTracking(${e})`, () => r.current(), {
          scheduleEffect() {
            t?.();
          },
        });
      return [
        n,
        (e) => (
          (t = e),
          () => {
            t = null;
          }
        ),
        () => n.scheduleCount,
      ];
    }, [e, ...n]);
    return (
      i.useSyncExternalStore(l, d, d),
      i.useEffect(
        () => (
          a.attach(),
          a.maybeScheduleEffect(),
          () => {
            a.detach();
          }
        ),
        [a],
      ),
      a.execute()
    );
  }
  let a = { apply: (e, t, n) => s(e.displayName ?? e.name ?? "tracked(???)", () => e.apply(t, n)) },
    l = Symbol.for("react.memo"),
    d = Symbol.for("react.forward_ref");
  function c(e) {
    let t = null,
      n = e.$$typeof;
    return (n === l && (t = (e = e.type).compare), n === d)
      ? (0, i.memo)((0, i.forwardRef)(new Proxy(e.render, a)))
      : (0, i.memo)(new Proxy(e, a), t);
  }
  function u(e, t, n) {
    return (0, i.useState)(() => {
      let r = "function" == typeof t ? t() : t;
      return (0, o.eU)(`useAtom(${e})`, r, n);
    })[0];
  }
  function h() {
    let e = arguments[0],
      t = arguments[1],
      n = 3 == arguments.length ? void 0 : arguments[2],
      r = 3 == arguments.length ? arguments[2] : arguments[3];
    return (0, i.useMemo)(() => (0, o.EW)(`useComputed(${e})`, t, n), r);
  }
  function p(e, t, n = o.Ml) {
    (0, i.useEffect)(() => {
      let n = new o.VM(e, t);
      return (
        n.attach(),
        n.execute(),
        () => {
          n.detach();
        }
      );
    }, n);
  }
  function f(e, t, n = []) {
    (0, i.useEffect)(() => {
      let n,
        i = new o.VM(e, t, {
          scheduleEffect: (e) => {
            n = (0, r.Uo)(e);
          },
        });
      return (
        i.attach(),
        i.execute(),
        () => {
          (i.detach(), n?.());
        }
      );
    }, n);
  }
  function g() {
    let e = arguments,
      t = 3 === e.length ? e[2] : [e[0]],
      n = 3 === e.length ? e[0] : `useValue(${e[0].name})`,
      {
        $val: r,
        subscribe: s,
        getSnapshot: a,
      } = (0, i.useMemo)(() => {
        let t = 1 === e.length ? e[0] : (0, o.EW)(n, e[1]);
        return {
          $val: t,
          subscribe: (e) =>
            (0, o.wv)(`useValue(${n})`, () => {
              try {
                t.get();
              } catch {}
              e();
            }),
          getSnapshot: () => t.lastChangedEpoch,
        };
      }, t);
    return ((0, i.useSyncExternalStore)(s, a, a), r.__unsafe__getWithoutCapture());
  }
  (0, r.lF)("@tldraw/state-react", "5.5.2", "esm");
};
export default factory;

// Webpack 17347
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { c: () => i });
  var r = n(12115);
  function i(e) {
    let t = r.useRef(e);
    return (
      r.useEffect(() => {
        t.current = e;
      }),
      r.useMemo(
        () =>
          (...e) =>
            t.current?.(...e),
        [],
      )
    );
  }
  (0, Object.defineProperty)(i, "name", { value: "useCallbackRef", configurable: !0 });
};
export default factory;

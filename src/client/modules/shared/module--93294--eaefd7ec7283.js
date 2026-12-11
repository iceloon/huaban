// Webpack 93294
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "appBootstrap", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let n = r(24281),
    a = r(3584);
  function u(e) {
    var t, r;
    let u = (0, n.getAssetPrefix)();
    ((t = self.__next_s),
      (r = () => {
        e(u);
      }),
      t && t.length
        ? t
            .reduce(
              (e, [t, r]) =>
                e.then(
                  () =>
                    new Promise((e, n) => {
                      let u = document.createElement("script");
                      (r && (0, a.setAttributesFromProps)(u, r),
                        t
                          ? ((u.src = t), (u.onload = () => e()), (u.onerror = n))
                          : r && ((u.innerHTML = r.children), setTimeout(e)),
                        document.head.appendChild(u));
                    }),
                ),
              Promise.resolve(),
            )
            .catch((e) => {
              console.error(e);
            })
            .then(() => {
              r();
            })
        : r());
  }
  ((window.next = { version: "16.4.2", appDir: !0 }),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;

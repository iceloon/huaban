// Webpack 24281
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "getAssetPrefix", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(72299);
  function a() {
    let e = document.currentScript;
    if (!(e instanceof HTMLScriptElement))
      throw new n.InvariantError(
        `Expected document.currentScript to be a <script> element. Received ${e} instead.`,
      );
    let { pathname: t } = new URL(e.src),
      r = t.indexOf("/_next/");
    if (-1 === r)
      throw new n.InvariantError(
        `Expected document.currentScript src to contain '/_next/'. Received ${e.src} instead.`,
      );
    return t.slice(0, r);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

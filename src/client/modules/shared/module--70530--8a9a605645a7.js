// Webpack 70530
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    handleHardNavError: function () {
      return l;
    },
    useNavFailureHandler: function () {
      return o;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  r(12115);
  let u = r(29453);
  function l(e) {
    return (
      !!window.next.__pendingUrl &&
      (0, u.createHrefFromUrl)(new URL(window.location.href)) !==
        (0, u.createHrefFromUrl)(window.next.__pendingUrl) &&
      (console.error("Error occurred during navigation, falling back to hard navigation", e),
      (window.location.href = window.next.__pendingUrl.toString()),
      !0)
    );
  }
  function o() {}
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

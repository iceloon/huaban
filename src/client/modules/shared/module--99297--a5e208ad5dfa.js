// Webpack 99297
const factory = (e, t) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "ReadonlyURLSearchParams", {
      enumerable: !0,
      get: function () {
        return n;
      },
    }));
  class r extends Error {
    constructor() {
      super(
        "Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams",
      );
    }
  }
  class n extends URLSearchParams {
    append() {
      throw new r();
    }
    delete() {
      throw new r();
    }
    set() {
      throw new r();
    }
    sort() {
      throw new r();
    }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

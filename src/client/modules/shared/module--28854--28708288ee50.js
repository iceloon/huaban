// Webpack 28854
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    SEARCH_PARAMS_VARY_ID: function () {
      return l;
    },
    createVaryParams: function () {
      return s;
    },
    decodeVaryParams: function () {
      return i;
    },
    readVaryParams: function () {
      return c;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(95236),
    l = 0;
  function o(e, t) {
    let r = e[Symbol.asyncIterator]();
    for (;;) {
      let e = (0, u.readFulfilledValue)(r.next(), void 0);
      if (void 0 === e || e.done) return;
      t.add(e.value);
    }
  }
  function i(e, t) {
    if (null == e || null == t) return null;
    let r = new Set();
    return (o(e, r), o(t, r), s(r));
  }
  function s(e) {
    let t = Promise.resolve(e);
    return ((t.status = "fulfilled"), (t.value = e), t);
  }
  function c(e) {
    return (0, u.readFulfilledValue)(e, null);
  }
};
export default factory;

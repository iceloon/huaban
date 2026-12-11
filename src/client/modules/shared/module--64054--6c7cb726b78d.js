// Webpack 64054
const factory = (e, t) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    bindSnapshot: function () {
      return c;
    },
    createAsyncLocalStorage: function () {
      return o;
    },
    createSnapshot: function () {
      return h;
    },
    getOrCreateGlobalAsyncLocalStorage: function () {
      return l;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let i = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
  class s {
    disable() {
      throw i;
    }
    getStore() {}
    run() {
      throw i;
    }
    exit() {
      throw i;
    }
    enterWith() {
      throw i;
    }
    static bind(e) {
      return e;
    }
  }
  let a = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
  function o() {
    return a ? new a() : new s();
  }
  function l(e) {
    let t = Symbol.for(`@next/${e}@16.4.2`),
      r = globalThis;
    return (r[t] ??= o());
  }
  function c(e) {
    return a ? a.bind(e) : s.bind(e);
  }
  function h() {
    return a
      ? a.snapshot()
      : function (e, ...t) {
          return e(...t);
        };
  }
};
export default factory;

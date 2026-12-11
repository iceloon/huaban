// Webpack 64054
const factory = (e, t) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    bindSnapshot: function () {
      return s;
    },
    createAsyncLocalStorage: function () {
      return u;
    },
    createSnapshot: function () {
      return c;
    },
    getOrCreateGlobalAsyncLocalStorage: function () {
      return i;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let o = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
  class a {
    disable() {
      throw o;
    }
    getStore() {}
    run() {
      throw o;
    }
    exit() {
      throw o;
    }
    enterWith() {
      throw o;
    }
    static bind(e) {
      return e;
    }
  }
  let l = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
  function u() {
    return l ? new l() : new a();
  }
  function i(e) {
    let t = Symbol.for(`@next/${e}@16.4.2`),
      r = globalThis;
    return (r[t] ??= u());
  }
  function s(e) {
    return l ? l.bind(e) : a.bind(e);
  }
  function c() {
    return l
      ? l.snapshot()
      : function (e, ...t) {
          return e(...t);
        };
  }
};
export default factory;

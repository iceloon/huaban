// Webpack 17828
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "workAsyncStorageInstance", {
      enumerable: !0,
      get: function () {
        return n;
      },
    }));
  let n = (0, r(64054).getOrCreateGlobalAsyncLocalStorage)("work-async-storage");
};
export default factory;

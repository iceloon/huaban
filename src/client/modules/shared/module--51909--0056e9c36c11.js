// Webpack 51909
const factory = (e, t, n) => {
  n.d(t, { r: () => r });
  function r(e, t) {
    return e && !t ? e : !e && t ? t : e || t ? { ...e, ...t } : void 0;
  }
};
export default factory;

// Webpack 77450
const factory = (e, t, n) => {
  n.d(t, { JG: () => u, RT: () => o, ST: () => l });
  let {
      userAgent: r,
      platform: i,
      maxTouchPoints: o,
    } = "u" < typeof navigator
      ? { userAgent: "", platform: "", maxTouchPoints: 0 }
      : {
          userAgent: navigator.userAgent,
          platform: navigator.platform ?? "",
          maxTouchPoints: navigator.maxTouchPoints ?? 0,
        },
    l = r.toLowerCase(),
    u = i.toLowerCase();
};
export default factory;

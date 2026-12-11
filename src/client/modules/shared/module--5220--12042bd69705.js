// Webpack 5220
const factory = (e, t, a) => {
  a.d(t, { F: () => n });
  let i = new Set(["1", "true", "yes", "on"]);
  function n(e) {
    var t;
    let a = e ?? { NEXT_PUBLIC_CANVAS_AGENT_ENABLED: "true", NODE_ENV: "production" };
    return (
      void 0 === a.NEXT_PUBLIC_CANVAS_AGENT_ENABLED ||
      (!!(t = a.NEXT_PUBLIC_CANVAS_AGENT_ENABLED) && i.has(t.trim().toLowerCase()))
    );
  }
};
export default factory;

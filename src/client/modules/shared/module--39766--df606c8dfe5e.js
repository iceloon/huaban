// Webpack 39766
const factory = (e, t, a) => {
  a.d(t, { Gh: () => r, Qn: () => n, V2: () => s });
  var i = a(16932);
  function n(e) {
    let t = "string" == typeof e?.prompt ? e.prompt : "";
    return (0, i.Hz)(e?.videoPromptDocument, t);
  }
  function r(e) {
    let t = (0, i._W)(e);
    return { prompt: (0, i.wI)(t), videoPromptDocument: t, cameraMotions: (0, i.gY)(t) };
  }
  function s(e) {
    return (0, i._W)(e).segments.some((e) => "camera-motion" === e.type || !!e.text.trim());
  }
};
export default factory;

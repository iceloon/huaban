// Webpack 767
const factory = (e, t, r) => {
  r.d(t, {
    GK: () => u,
    LP: () => y,
    RF: () => s,
    eI: () => c,
    ny: () => l,
    yS: () => d,
    yW: () => o,
  });
  var a = r(38731),
    n = r(80998);
  function i(e) {
    for (let t of e) n.fk.parse(t);
    return e;
  }
  function o() {
    return i([".asui", "workspace.json"]);
  }
  function s() {
    return i([".asui", "backups", "workspace.json.bak"]);
  }
  function c(e) {
    return i(["projects", n.Ev.parse(e), "project.json"]);
  }
  function d(e) {
    return i(["projects", n.Ev.parse(e), "canvases.json"]);
  }
  function l(e, t) {
    let r = n.Ev.parse(e),
      a = n.Nr.parse(t);
    return i(["projects", r, "canvases", `${a}.tldr`]);
  }
  function u() {
    return i(["canvas.tldr"]);
  }
  let p = a.k5(["document", "image", "video", "note"]),
    f = a.Ik({ legacyRoot: a.eu(!0) }).strict(),
    m = a.Ik({ projectId: n.Ev, canvasId: n.Nr, legacyRoot: a.eu(!1).optional() }).strict(),
    w = a.Ik({ projectId: n.Ev, legacyRoot: a.eu(!1).optional() }).strict(),
    h = { image: "images", video: "videos", note: "notes" };
  function y(e, t) {
    let r = p.parse(e);
    if (void 0 === t) {
      if ("document" === r) {
        let [e] = u();
        return { directories: [], fileName: e };
      }
      return { directories: i([h[r]]) };
    }
    if ("document" === r) {
      let e = a.KC([f, m]).parse(t);
      if (!0 === e.legacyRoot) {
        let [e] = u();
        return { directories: [], fileName: e };
      }
      return {
        directories: i(["projects", e.projectId, "canvases"]),
        fileName: n.fk.parse(`${e.canvasId}.tldr`),
      };
    }
    let o = a.KC([f, w]).parse(t);
    return !0 === o.legacyRoot
      ? { directories: i([h[r]]) }
      : { directories: i(["projects", o.projectId, h[r]]) };
  }
};
export default factory;

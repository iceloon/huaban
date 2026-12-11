// Webpack 88990
const factory = (e, t, r) => {
  r.d(t, { N3: () => n, TS: () => o, Y_: () => i });
  var a = r(80998);
  class n extends Error {
    constructor(e, t) {
      (super(t), (this.name = "WorkspaceStorageError"), (this.code = e));
    }
  }
  function i(e, t = {}) {
    if (!Array.isArray(e))
      throw new n("INVALID_PATH", "Workspace path must be an array of segments");
    let r = Array.from(e);
    if (0 === r.length && !0 !== t.allowRoot)
      throw new n("INVALID_PATH", "Workspace path cannot be empty");
    try {
      for (let e of r) a.fk.parse(e);
    } catch {
      throw new n("INVALID_PATH", "Workspace path contains an unsafe segment");
    }
    return r;
  }
  function o(e) {
    let t,
      r = i(e);
    if (1 === r.length && ".asui" === r[0])
      throw new n("INVALID_PATH", "Cannot create a backup of the .asui directory");
    if (".asui" === r[0] && "backups" === r[1])
      throw new n("INVALID_PATH", "Cannot create a backup of a path inside .asui/backups");
    let a = (t =
      2 === r.length && ".asui" === r[0] && ("workspace.json" === r[1] || "library.json" === r[1])
        ? r.slice(1)
        : ".asui" === r[0]
          ? ["metadata", ...r.slice(1)]
          : "projects" === r[0]
            ? r
            : ["root", ...r]).at(-1);
    return i([".asui", "backups", ...t.slice(0, -1), `${a}.bak`]);
  }
};
export default factory;

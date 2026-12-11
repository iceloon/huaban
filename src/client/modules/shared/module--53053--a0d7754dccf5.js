// Webpack 53053
const factory = (e, t, a) => {
  a.d(t, { Ci: () => s, dt: () => r, iv: () => l, l_: () => o });
  var i = a(35614),
    n = a(96670);
  class r extends Error {
    constructor(e) {
      (super("项目画布文档无法解析"),
        (this.parseError = e),
        (this.code = "PARSE_ERROR"),
        (this.type = "parse-error"),
        (this.name = "CanvasDocumentParseError"));
    }
  }
  function s(e, t, a = {}) {
    var o, l;
    let c;
    if (null === t || 0 === t.trim().length) return { ok: !0 };
    let d =
      ((o = (0, n.B)(t) ?? t),
      (l = e.store.schema),
      (c = (0, i.E6)({ json: o, schema: l })).ok
        ? { ok: !0, value: c.value }
        : { ok: !1, error: new r(c.error) });
    return d.ok
      ? (a.preserveBrowserDraft || e.loadSnapshot(d.value.getStoreSnapshot()), { ok: !0 })
      : d;
  }
  function o(e) {
    return e?.dirty === !0;
  }
  function l(e) {
    return (
      "object" == typeof e &&
      null !== e &&
      "string" == typeof e.workspaceId &&
      "string" == typeof e.projectId &&
      "string" == typeof e.canvasId &&
      "string" == typeof e.projectName &&
      "string" == typeof e.canvasName &&
      ("string" == typeof e.initialDocument || null === e.initialDocument) &&
      "boolean" == typeof e.legacyRoot &&
      Array.isArray(e.canvases) &&
      "function" == typeof e.saveDocument &&
      "function" == typeof e.switchCanvas &&
      "function" == typeof e.createCanvas &&
      "function" == typeof e.renameCanvas &&
      "function" == typeof e.duplicateCanvas &&
      "function" == typeof e.goHome
    );
  }
};
export default factory;

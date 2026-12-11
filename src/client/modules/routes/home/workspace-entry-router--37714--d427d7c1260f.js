// Webpack 37714 · WorkspaceEntryRouter: workspace landing redirect
const factory = (e, s, r) => {
  "use strict";
  r.d(s, { WorkspaceEntryRouter: () => o });
  var t = r(95155),
    n = r(12115),
    a = r(73321),
    c = r(13172),
    i = r(73885);
  function l() {
    let e = (0, a.useRouter)(),
      { state: s } = (0, i.hA)(),
      r = (0, n.useRef)(null);
    return (
      (0, n.useEffect)(() => {
        var t;
        ((t = r.current),
          (r.current =
            "ready" !== s.status || s.session.manifest.id === t
              ? t
              : (((s) => e.replace(s))("/projects"), s.session.manifest.id)));
      }, [e, s]),
      (0, t.jsx)("p", {
        className: "workspace-v23-entry-status",
        role: "status",
        children: "正在打开项目首页",
      })
    );
  }
  function o({ controller: e }) {
    return e
      ? (0, t.jsx)(u, { controller: e })
      : (0, t.jsx)(c.WorkspacePageGate, { children: (0, t.jsx)(l, {}) });
  }
  function u({ controller: e }) {
    return (0, t.jsx)(i.WorkspaceProvider, {
      controller: e,
      children: (0, t.jsx)(c.WorkspacePageGate, { children: (0, t.jsx)(l, {}) }),
    });
  }
};
export default factory;

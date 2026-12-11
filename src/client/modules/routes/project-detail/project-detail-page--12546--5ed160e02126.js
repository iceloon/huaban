// Webpack 12546 · Project lookup, NOT_FOUND redirect and ProjectCanvasHost mount
const factory = (e, t, r) => {
  "use strict";
  (r.r(t), r.d(t, { default: () => d }));
  var s = r(95155),
    c = r(12115),
    a = r(73321),
    n = r(40339),
    o = r(13172),
    l = r(73885),
    u = r(88990);
  function i({ projectId: e }) {
    let t = (0, a.useRouter)(),
      r = (0, l.hA)(),
      o = "ready" === r.state.status ? r.state.session : null,
      [d, j] = (0, c.useState)(null),
      [p, f] = (0, c.useState)(!1);
    return ((0, c.useEffect)(() => {
      if (!o) return;
      let r = !1;
      return (
        o.projects.readProject(e).then(
          (e) => {
            r || j(e);
          },
          (e) => {
            if (!r) {
              if (
                e instanceof u.N3
                  ? "NOT_FOUND" === e.code
                  : "object" == typeof e && null !== e && "code" in e && "NOT_FOUND" === e.code
              )
                return void t.replace("/projects");
              f(!0);
            }
          },
        ),
        () => {
          r = !0;
        }
      );
    }, [e, t, o]),
    p)
      ? (0, s.jsx)("main", {
          className: "workspace-v23-project-redirect",
          children: (0, s.jsx)("p", {
            role: "alert",
            children: "项目地址已失效，请从当前工作空间的项目列表重新打开。",
          }),
        })
      : d
        ? (0, s.jsx)(n.ProjectCanvasHost, {
            projectId: d.id,
            canvasId: d.activeCanvasId,
            routeMode: "project",
          })
        : (0, s.jsx)("main", {
            className: "workspace-v23-project-redirect",
            children: (0, s.jsx)("p", { role: "status", children: "正在打开项目" }),
          });
  }
  function d({ params: e }) {
    let { projectId: t } = (0, c.use)(e);
    return (0, s.jsx)(o.WorkspacePageGate, { children: (0, s.jsx)(i, { projectId: t }) });
  }
};
export default factory;

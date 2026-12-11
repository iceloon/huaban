// Webpack 59466
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Jr: () => m, Os: () => u, WK: () => y, e6: () => g });
  var r = n(83102),
    i = n(81467),
    o = n(24167),
    s = n(22690),
    a = n(13982),
    l = n(16038);
  let d = "TLDRAW_TAB_ID_v2",
    c = globalThis.window,
    u = c ? (c[d] ?? (0, o._9)(d) ?? "TLDRAW_INSTANCE_STATE_V1_" + (0, o.NF)()) : "<error>";
  (c &&
    ((c[d] = u),
    c &&
    (["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(
      (0, l.CM)().navigator.platform,
    ) ||
      (a.Y.isDarwin && "ontouchend" in (0, l.jL)()))
      ? (0, o.dQ)(d, u)
      : (0, o.ZJ)(d)),
    void 0 !== c &&
      (0, l.CM)().addEventListener("beforeunload", () => {
        (0, o.dQ)(d, u);
      }));
  let h = { Initial: 0 },
    p = Math.max(...Object.values(h)),
    f = s.T.object({
      version: s.T.number,
      currentPageId: i.ny.optional(),
      isFocusMode: s.T.boolean.optional(),
      exportBackground: s.T.boolean.optional(),
      isDebugMode: s.T.boolean.optional(),
      isToolLocked: s.T.boolean.optional(),
      isGridMode: s.T.boolean.optional(),
      pageStates: s.T.arrayOf(
        s.T.object({
          pageId: i.ny,
          camera: s.T.object({ x: s.T.number, y: s.T.number, z: s.T.number }).optional(),
          selectedShapeIds: s.T.arrayOf(i.zo).optional(),
          focusedGroupId: i.zo.nullable().optional(),
        }),
      ).optional(),
    });
  function g(e) {
    let t = e.query.ids("page");
    return (0, r.EW)(
      "sessionStateSnapshot",
      () => {
        let n = e.get(i.O9);
        if (!n) return null;
        let r = [...t.get()];
        return {
          version: p,
          currentPageId: n.currentPageId,
          exportBackground: n.exportBackground,
          isFocusMode: n.isFocusMode,
          isDebugMode: n.isDebugMode,
          isToolLocked: n.isToolLocked,
          isGridMode: n.isGridMode,
          pageStates: r.map((t) => {
            let n = e.get(i.jA.createId(t)),
              r = e.get(i.Xu.createId(t));
            return {
              pageId: t,
              camera: { x: r?.x ?? 0, y: r?.y ?? 0, z: r?.z ?? 1 },
              selectedShapeIds: n?.selectedShapeIds ?? [],
              focusedGroupId: n?.focusedGroupId ?? null,
            };
          }),
        };
      },
      { isEqual: o.n4 },
    );
  }
  function m(e, t, n) {
    let r = (function (e) {
      if (!e || "object" != typeof e) return (console.warn("Invalid instance state"), null);
      if (!("version" in e) || "number" != typeof e.version)
        return (console.warn("No version in instance state"), null);
      if (e.version !== p) {
        var t;
        ((t = e = (0, o.pN)(e)).version, h.Initial, (t.version = p));
      }
      try {
        return f.validate(e);
      } catch (e) {
        return (console.warn(e), null);
      }
    })(t);
    if (!r) return;
    let s = e.get(i.O9),
      a = (0, i.Pu)(s),
      l = n?.forceOverwrite ? r : a,
      d = n?.forceOverwrite ? a : r,
      c = e.schema.types.instance.create({
        id: i.O9,
        ...a,
        currentPageId: r.currentPageId ?? s?.currentPageId,
        isDebugMode: l?.isDebugMode ?? d?.isDebugMode,
        isFocusMode: l?.isFocusMode ?? d?.isFocusMode,
        isToolLocked: l?.isToolLocked ?? d?.isToolLocked,
        isGridMode: l?.isGridMode ?? d?.isGridMode,
        exportBackground: l?.exportBackground ?? d?.exportBackground,
      });
    e.atomic(() => {
      for (let t of r.pageStates ?? []) {
        if (!e.has(t.pageId)) continue;
        let n = i.Xu.createId(t.pageId),
          r = i.jA.createId(t.pageId),
          o = e.get(n),
          s = e.get(r);
        e.put([
          i.Xu.create({
            id: n,
            x: t.camera?.x ?? o?.x,
            y: t.camera?.y ?? o?.y,
            z: t.camera?.z ?? o?.z,
          }),
          i.jA.create({
            id: r,
            pageId: t.pageId,
            selectedShapeIds: t.selectedShapeIds ?? s?.selectedShapeIds,
            focusedGroupId: t.focusedGroupId ?? s?.focusedGroupId,
          }),
        ]);
      }
      (e.put([c]), e.ensureStoreIsUsable());
    });
  }
  function y(e) {
    let t = [];
    for (let n of Object.values(e)) n.typeName?.match(/^(instance.*|pointer|camera)$/) && t.push(n);
    let n = t.filter((e) => "instance" === e.typeName && e.id !== i.O9)[0];
    if (!n) return null;
    let r = {
      version: p,
      currentPageId: n.currentPageId,
      exportBackground: !!n.exportBackground,
      isFocusMode: !!n.isFocusMode,
      isDebugMode: !!n.isDebugMode,
      isToolLocked: !!n.isToolLocked,
      isGridMode: !1,
      pageStates: t
        .filter((e) => "instance_page_state" === e.typeName && e.instanceId === n.id)
        .map((t) => {
          let n = e[t.cameraId] ?? { x: 0, y: 0, z: 1 };
          return {
            pageId: t.pageId,
            camera: { x: n.x, y: n.y, z: n.z },
            selectedShapeIds: t.selectedShapeIds,
            focusedGroupId: t.focusedGroupId,
          };
        }),
    };
    try {
      return (f.validate(r), r);
    } catch {
      return null;
    }
  }
};
export default factory;

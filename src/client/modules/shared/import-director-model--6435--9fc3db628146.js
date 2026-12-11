// Webpack 6435 · Exports importDirectorModel
const factory = (e, r, t) => {
  t.d(r, { importDirectorModel: () => s });
  var a = t(97650),
    i = t(44846),
    o = t(99654);
  async function s(e, r) {
    let t = /\.fbx$/i.test(e.name),
      s = /\.(glb|gltf)$/i.test(e.name);
    if (!(t || ("prop" === r && s)))
      throw Error(
        "prop" === r ? "请选择 GLB、GLTF 或 FBX 模型" : "请选择带 Mixamo 骨架的 FBX 角色",
      );
    if (!e.size || e.size > 0x4000000) throw Error("请选择 64 MB 以内的模型");
    let n = await e.arrayBuffer(),
      f = new a.KPJ();
    f.setURLModifier((e) => {
      if (!/^(data:|blob:)/.test(e)) throw Error("模型含外部资源，请嵌入贴图后再导入");
      return e;
    });
    let l = t ? new i.w(f).parse(n, "") : (await new o.B(f).parseAsync(n, "")).scene,
      c = new Set(),
      m = !1,
      w = 0;
    l.traverse((e) => {
      (e instanceof a.$Kf && c.add(e.name.toLowerCase().replace(/^mixamorig[:_]?/, "")),
        e instanceof a.I46 && (m = !0),
        e instanceof a.eaF && w++);
    });
    let p = new a.NRn().setFromObject(l);
    if (
      (l.traverse((e) => {
        if (e instanceof a.eaF)
          for (let r of (e.geometry.dispose(),
          Array.isArray(e.material) ? e.material : [e.material])) {
            for (let e of Object.values(r)) e instanceof a.gPd && e.dispose();
            r.dispose();
          }
      }),
      !w || p.isEmpty() || !Number.isFinite(p.max.y - p.min.y))
    )
      throw Error("模型中没有可显示的网格");
    if (
      "character" === r &&
      (!m || !["hips", "head", "leftarm", "rightarm", "leftleg", "rightleg"].every((e) => c.has(e)))
    )
      throw Error("角色需要带 Mixamo 骨架和蒙皮的 FBX 文件");
    let h = new FormData();
    h.set("file", e);
    let d = await fetch("/api/director-stage/models", { method: "POST", body: h }),
      y = await d.json();
    if (!d.ok || "string" != typeof y.src) throw Error(y.error ?? "模型保存失败");
    let g = p.getSize(new a.Pq0());
    return {
      src: y.src,
      kind: r,
      size: { x: g.x, y: g.y, z: g.z },
      name: e.name.replace(/\.[^.]+$/, ""),
    };
  }
};
export default factory;

// Webpack 596 · Canvas3dModel
const factory = (e, t, n) => {
  (n.r(t), n.d(t, { Canvas3dModel: () => d }));
  var a = n(95155),
    s = n(12115),
    o = n(54747),
    i = n(90630),
    r = n(97650),
    l = n(29625),
    c = n(33534);
  function d({ spec: e, onActivate: t }) {
    let n = (0, s.useRef)(null),
      p = (0, s.useRef)(null),
      u = (0, s.useRef)(null),
      m = (0, s.useRef)(null),
      [h, w] = (0, s.useState)(!0);
    return (
      (0, s.useEffect)(() => {
        let t = n.current;
        if (!t) return;
        let a = new r.Z58();
        a.background = new r.Q1f("#0c0c0e");
        let s = new r.ubm(e.camera.fov, 1, 0.01, 200);
        s.position.set(...e.camera.position);
        let o = new l.JeP({ antialias: !0, alpha: !1 });
        (o.setPixelRatio(Math.min(window.devicePixelRatio, 2)),
          (o.shadowMap.enabled = !0),
          (o.shadowMap.type = r.Wk7),
          (o.outputColorSpace = r.er$),
          (o.toneMapping = r.FV),
          (o.toneMappingExposure = 1.05),
          t.appendChild(o.domElement));
        let i = (function (e) {
          let t = new r.YJl();
          t.name = e.title;
          let n = new Map();
          for (let t of e.components) {
            let e = new r.YJl();
            ((e.name = t.name),
              e.position.set(...t.position),
              e.rotation.set(...t.rotation),
              e.scale.set(...t.scale));
            let a = new r._4j({ color: t.color, roughness: t.roughness, metalness: t.metalness }),
              s = new r.eaF(
                (function (e) {
                  let t = e.primitiveOptions;
                  switch (e.primitive) {
                    case "sphere":
                    case "ellipsoid":
                      return new r.Gu$(0.5, 40, 28);
                    case "cylinder":
                      return new r.Ho_(
                        t?.radiusTop ?? 0.5,
                        t?.radiusBottom ?? 0.5,
                        t?.length ?? 1,
                        40,
                        8,
                      );
                    case "cone":
                      return new r.qFE(t?.radius ?? 0.5, t?.length ?? 1, 40, 8);
                    case "capsule":
                      return new r.qU7(t?.radius ?? 0.35, t?.length ?? 0.3, 12, 24);
                    case "torus":
                      return new r.O3Y(t?.radius ?? 0.38, t?.tubeRadius ?? 0.12, 24, 72);
                    case "tube": {
                      let e = (t?.path ?? []).map(([e, t, n]) => new r.Pq0(e, t, n));
                      return new r.j6(
                        new r.B6O(e, t?.closed ?? !1),
                        Math.max(24, 10 * e.length),
                        t?.tubeRadius ?? 0.08,
                        12,
                        t?.closed ?? !1,
                      );
                    }
                    case "lathe":
                      return new r.nzx(
                        (t?.profile ?? []).map(([e, t]) => new r.I9Y(e, t)),
                        48,
                      );
                    case "extrude": {
                      let e = t?.profile ?? [],
                        n = new r.ypk();
                      n.moveTo(e[0][0], e[0][1]);
                      for (let t = 1; t < e.length; t += 1) n.lineTo(e[t][0], e[t][1]);
                      n.closePath();
                      let a = new r.QCA(n, { depth: t?.depth ?? 0.12, bevelEnabled: !1, steps: 1 });
                      return (a.center(), a);
                    }
                    default:
                      return new r.iNn(1, 1, 1, 2, 2, 2);
                  }
                })(t),
                a,
              );
            ((s.name = `${t.id}-mesh`),
              (s.castShadow = !0),
              (s.receiveShadow = !0),
              e.add(s),
              n.set(t.id, e));
          }
          for (let a of e.components) {
            let e = n.get(a.id);
            ((a.parentId ? n.get(a.parentId) : t) ?? t).add(e);
          }
          return t;
        })(e);
        ((u.current = i), a.add(i));
        let d = new r.NRn().setFromObject(i),
          h = d.getCenter(new r.Pq0()),
          w = d.getSize(new r.Pq0()),
          f = 0.62 * Math.max(w.x, w.y, w.z, 1),
          g = new r.Pq0(...e.camera.position),
          x = new r.Pq0(...e.camera.target);
        g.distanceTo(h) < 1.5 * f && s.position.set(h.x + 2.6 * f, h.y + 1.7 * f, h.z + 3.2 * f);
        let v = new c.N(s, o.domElement);
        ((v.enableDamping = !0),
          (v.dampingFactor = 0.08),
          (v.enablePan = !1),
          (v.minDistance = Math.max(0.4, 0.65 * f)),
          (v.maxDistance = 12 * f),
          v.target.copy(x.distanceTo(h) <= 3 * f ? x : h),
          (v.autoRotate = !0),
          (v.autoRotateSpeed = 1.2),
          v.update(),
          (p.current = v),
          (m.current = { position: s.position.clone(), target: v.target.clone() }),
          a.add(new r.dth(0xffffff, 2105381, e.lighting.ambientIntensity)));
        let b = new r.ZyN(0xffffff, e.lighting.keyIntensity);
        (b.position.set(...e.lighting.keyPosition),
          (b.castShadow = !0),
          b.shadow.mapSize.set(1024, 1024),
          a.add(b));
        let y = new r.ZyN(0xa3fe44, 0.85);
        (y.position.set(-4, 2, -3), a.add(y));
        let j = new r.eaF(new r.tcD(3.6 * f, 64), new r._4j({ color: 1118484, roughness: 0.94 }));
        ((j.rotation.x = -Math.PI / 2),
          (j.position.y = d.min.y - 0.025),
          (j.receiveShadow = !0),
          a.add(j));
        let P = () => {
          let e = Math.max(1, t.clientWidth),
            n = Math.max(1, t.clientHeight);
          (o.setSize(e, n, !1), (s.aspect = e / n), s.updateProjectionMatrix());
        };
        P();
        let _ = new ResizeObserver(P);
        _.observe(t);
        let k = 0,
          M = () => {
            ((k = requestAnimationFrame(M)), v.update(), o.render(a, s));
          };
        return (
          M(),
          () => {
            (cancelAnimationFrame(k),
              _.disconnect(),
              v.dispose(),
              a.traverse((e) => {
                if (e instanceof r.eaF)
                  for (let t of (e.geometry.dispose(),
                  Array.isArray(e.material) ? e.material : [e.material]))
                    t.dispose();
              }),
              o.dispose(),
              o.domElement.remove(),
              (p.current = null),
              (u.current = null));
          }
        );
      }, [e]),
      (0, s.useEffect)(() => {
        p.current && (p.current.autoRotate = h);
      }, [h]),
      (0, a.jsxs)("div", {
        className: "canvas-3d-model",
        onPointerDown: t,
        children: [
          (0, a.jsxs)("div", {
            className: "canvas-3d-model__header",
            children: [
              (0, a.jsxs)("div", {
                className: "canvas-3d-model__title",
                children: [
                  (0, a.jsx)(o.n, { icon: i.v5ZD, size: 17, strokeWidth: 1.7 }),
                  (0, a.jsx)("span", { children: e.title }),
                ],
              }),
              (0, a.jsxs)("span", {
                className: "canvas-3d-model__badge",
                children: ["程序化 3D \xb7 ", e.components.length, " 个部件"],
              }),
            ],
          }),
          (0, a.jsx)("div", {
            ref: n,
            className: "canvas-3d-model__stage",
            onPointerDown: (e) => {
              (e.stopPropagation(), t?.());
            },
            onWheel: (e) => e.stopPropagation(),
            "aria-label": `${e.title}，拖动旋转，滚轮缩放`,
          }),
          (0, a.jsxs)("div", {
            className: "canvas-3d-model__footer",
            children: [
              (0, a.jsx)("span", {
                children: "pass" === e.suitability ? "适合程序化重建" : "部分结构为单图推断",
              }),
              (0, a.jsxs)("div", {
                className: "canvas-3d-model__actions",
                children: [
                  (0, a.jsx)("button", {
                    type: "button",
                    "aria-label": h ? "暂停自动环绕" : "开始自动环绕",
                    title: h ? "暂停自动环绕" : "开始自动环绕",
                    onClick: (e) => {
                      (e.stopPropagation(), w((e) => !e));
                    },
                    children: (0, a.jsx)(o.n, {
                      icon: h ? i.E$nI : i.udU,
                      size: 16,
                      strokeWidth: 1.8,
                    }),
                  }),
                  (0, a.jsx)("button", {
                    type: "button",
                    "aria-label": "重置视角",
                    title: "重置视角",
                    onClick: (e) => {
                      let t, n;
                      (e.stopPropagation(),
                        (t = p.current),
                        (n = m.current),
                        t &&
                          n &&
                          (t.object.position.copy(n.position),
                          t.target.copy(n.target),
                          t.update()));
                    },
                    children: (0, a.jsx)(o.n, { icon: i.GdFb, size: 16, strokeWidth: 1.8 }),
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }
};
export default factory;

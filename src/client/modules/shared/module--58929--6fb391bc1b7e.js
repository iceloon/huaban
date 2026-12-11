// Webpack 58929
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { N: () => g });
  var r = n(83102),
    i = n(24167),
    o = n(59830),
    s = n(54939),
    a = n(93286),
    l = n(46195),
    d = Object.defineProperty,
    c = Object.getOwnPropertyDescriptor,
    u = (e, t, n, r) => {
      for (var i, o = r > 1 ? void 0 : r ? c(t, n) : t, s = e.length - 1; s >= 0; s--)
        (i = e[s]) && (o = (r ? i(t, n, o) : i(o)) || o);
      return (r && o && d(t, n, o), o);
    };
  let h = (e) => Math.round(1e8 * e) / 1e8;
  function p(e, t, n, r, i) {
    let o = e.filter(
      (e) =>
        ("forward" === r ? e.startNode.id === t : e.endNode.id === t) &&
        h(e.length) === h(n) &&
        (0, a.$C)(e.breadthIntersection[0], e.breadthIntersection[1], i[0], i[1]),
    );
    if (0 === o.length) return [];
    let s = new Set();
    return (
      o.forEach((t) => {
        let l = "forward" === r ? t.endNode.id : t.startNode.id;
        if (!s.has(l)) {
          s.add(l);
          let d = p(
            e,
            l,
            n,
            r,
            (0, a.$C)(t.breadthIntersection[0], t.breadthIntersection[1], i[0], i[1]),
          );
          o.push(...d);
        }
      }),
      o
    );
  }
  function f(e, t) {
    return e.find(
      (e) =>
        "gap_center" === e.type &&
        (0, a.g6)(
          t.breadthIntersection[0],
          t.breadthIntersection[1],
          e.gap.breadthIntersection[0],
          e.gap.breadthIntersection[1],
        ),
    );
  }
  class g {
    constructor(e) {
      ((this.manager = e), (this.editor = e.editor));
    }
    manager;
    editor;
    getSnapPointsCache() {
      let { editor: e } = this;
      return e.store.createComputedCache("snapPoints", (t) => {
        let n = e.getShapePageTransform(t.id);
        return (
          e.getShapeUtil(t).getBoundsSnapGeometry(t).points ??
          e.getShapeGeometry(t).bounds.cornersAndCenter
        ).map((e, r) => {
          let { x: i, y: o } = s.V.applyToPoint(n, e);
          return { x: i, y: o, id: `${t.id}:${r}` };
        });
      });
    }
    getSnapPoints(e) {
      return this.getSnapPointsCache().get(e) ?? [];
    }
    getSnappablePoints() {
      let e = this.getSnapPointsCache(),
        t = this.manager.getSnappableShapes(),
        n = [];
      for (let r of t) {
        let t = e.get(r);
        t && n.push(...t);
      }
      return n;
    }
    getSnappableGapNodes() {
      return Array.from(this.manager.getSnappableShapes(), (e) => ({
        id: e,
        pageBounds: (0, i.Z1)(this.editor.getShapePageBounds(e)),
      }));
    }
    getVisibleGaps() {
      let e,
        t,
        n = [],
        r = [],
        i = this.getSnappableGapNodes().sort((e, t) => e.pageBounds.minX - t.pageBounds.minX);
      for (let r = 0; r < i.length; r++) {
        e = i[r];
        for (let o = r + 1; o < i.length; o++)
          ((t = i[o]),
            e.pageBounds.maxX < t.pageBounds.minX &&
              (0, a.g6)(
                e.pageBounds.minY,
                e.pageBounds.maxY,
                t.pageBounds.minY,
                t.pageBounds.maxY,
              ) &&
              n.push({
                startNode: e,
                endNode: t,
                startEdge: [
                  new l.l(e.pageBounds.maxX, e.pageBounds.minY),
                  new l.l(e.pageBounds.maxX, e.pageBounds.maxY),
                ],
                endEdge: [
                  new l.l(t.pageBounds.minX, t.pageBounds.minY),
                  new l.l(t.pageBounds.minX, t.pageBounds.maxY),
                ],
                length: t.pageBounds.minX - e.pageBounds.maxX,
                breadthIntersection: (0, a.$C)(
                  e.pageBounds.minY,
                  e.pageBounds.maxY,
                  t.pageBounds.minY,
                  t.pageBounds.maxY,
                ),
              }));
      }
      let o = i.sort((e, t) => e.pageBounds.minY - t.pageBounds.minY);
      for (let n = 0; n < o.length; n++) {
        e = o[n];
        for (let i = n + 1; i < o.length; i++)
          ((t = o[i]),
            e.pageBounds.maxY < t.pageBounds.minY &&
              (0, a.g6)(
                e.pageBounds.minX,
                e.pageBounds.maxX,
                t.pageBounds.minX,
                t.pageBounds.maxX,
              ) &&
              r.push({
                startNode: e,
                endNode: t,
                startEdge: [
                  new l.l(e.pageBounds.minX, e.pageBounds.maxY),
                  new l.l(e.pageBounds.maxX, e.pageBounds.maxY),
                ],
                endEdge: [
                  new l.l(t.pageBounds.minX, t.pageBounds.minY),
                  new l.l(t.pageBounds.maxX, t.pageBounds.minY),
                ],
                length: t.pageBounds.minY - e.pageBounds.maxY,
                breadthIntersection: (0, a.$C)(
                  e.pageBounds.minX,
                  e.pageBounds.maxX,
                  t.pageBounds.minX,
                  t.pageBounds.maxX,
                ),
              }));
      }
      return { horizontal: n, vertical: r };
    }
    snapTranslateShapes({
      lockedAxis: e,
      initialSelectionPageBounds: t,
      initialSelectionSnapPoints: n,
      dragDelta: r,
    }) {
      let i = this.manager.getSnapThreshold(),
        o = this.getSnappablePoints(),
        s = t.clone().translate(r),
        a = n.map(({ x: e, y: t }, n) => ({ id: "selection:" + n, x: e + r.x, y: t + r.y })),
        d = [],
        c = [],
        u = new l.l(i, i);
      (this.collectPointSnaps({
        minOffset: u,
        nearestSnapsX: d,
        nearestSnapsY: c,
        otherNodeSnapPoints: o,
        selectionSnapPoints: a,
      }),
        this.collectGapSnaps({
          selectionPageBounds: s,
          nearestSnapsX: d,
          nearestSnapsY: c,
          minOffset: u,
        }));
      let h = new l.l("x" === e ? 0 : (d[0]?.nudge ?? 0), "y" === e ? 0 : (c[0]?.nudge ?? 0));
      ((u.x = 0),
        (u.y = 0),
        (d.length = 0),
        (c.length = 0),
        a.forEach((e) => {
          ((e.x += h.x), (e.y += h.y));
        }),
        s.translate(h),
        this.collectPointSnaps({
          minOffset: u,
          nearestSnapsX: d,
          nearestSnapsY: c,
          otherNodeSnapPoints: o,
          selectionSnapPoints: a,
        }),
        this.collectGapSnaps({
          selectionPageBounds: s,
          nearestSnapsX: d,
          nearestSnapsY: c,
          minOffset: u,
        }));
      let p = this.getPointSnapLines({ nearestSnapsX: d, nearestSnapsY: c }),
        f = this.getGapSnapLines({ selectionPageBounds: s, nearestSnapsX: d, nearestSnapsY: c });
      return (this.manager.setIndicators([...f, ...p]), { nudge: h });
    }
    snapResizeShapes({
      initialSelectionPageBounds: e,
      dragDelta: t,
      handle: n,
      isAspectRatioLocked: r,
      isResizingFromCenter: i,
    }) {
      let s = this.manager.getSnapThreshold(),
        {
          box: a,
          scaleX: d,
          scaleY: c,
        } = o.az.Resize(e, n, i ? 2 * t.x : t.x, i ? 2 * t.y : t.y, r),
        u = n;
      (d < 0 && (u = (0, o.mB)(u)), c < 0 && (u = (0, o.tU)(u)), i && (a.center = e.center));
      let h = "top" === u || "bottom" === u,
        p = "left" === u || "right" === u,
        f = m(u, a),
        g = this.getSnappablePoints(),
        y = [],
        b = [],
        x = new l.l(s, s);
      this.collectPointSnaps({
        minOffset: x,
        nearestSnapsX: y,
        nearestSnapsY: b,
        otherNodeSnapPoints: g,
        selectionSnapPoints: f,
      });
      let v = new l.l(h ? 0 : (y[0]?.nudge ?? 0), p ? 0 : (b[0]?.nudge ?? 0));
      if (r && (0, o.UB)(u) && 0 !== v.len()) {
        let t =
            y.length && b.length
              ? Math.abs(v.x) < Math.abs(v.y)
                ? "x"
                : "y"
              : y.length
                ? "x"
                : "y",
          n = e.aspectRatio;
        "x" === t
          ? ((b.length = 0),
            (v.y = v.x / n),
            ("bottom_left" === u || "top_right" === u) && (v.y = -v.y))
          : ((y.length = 0),
            (v.x = v.y * n),
            ("bottom_left" === u || "top_right" === u) && (v.x = -v.x));
      }
      let w = l.l.Add(t, v),
        { box: S } = o.az.Resize(e, n, i ? 2 * w.x : w.x, i ? 2 * w.y : w.y, r);
      i && (S.center = e.center);
      let k = m("any", S);
      ((y.length = 0),
        (b.length = 0),
        (x.x = 0),
        (x.y = 0),
        this.collectPointSnaps({
          minOffset: x,
          nearestSnapsX: y,
          nearestSnapsY: b,
          otherNodeSnapPoints: g,
          selectionSnapPoints: k,
        }));
      let C = this.getPointSnapLines({ nearestSnapsX: y, nearestSnapsY: b });
      return (this.manager.setIndicators([...C]), { nudge: v });
    }
    collectPointSnaps({
      selectionSnapPoints: e,
      otherNodeSnapPoints: t,
      minOffset: n,
      nearestSnapsX: r,
      nearestSnapsY: i,
    }) {
      for (let o of e)
        for (let e of t) {
          let t = Math.abs(o.x - e.x),
            s = Math.abs(o.y - e.y);
          (h(t) <= h(n.x) &&
            (h(t) < h(n.x) && (r.length = 0),
            r.push({ type: "points", points: { thisPoint: o, otherPoint: e }, nudge: e.x - o.x }),
            (n.x = t)),
            h(s) <= h(n.y) &&
              (h(s) < h(n.y) && (i.length = 0),
              i.push({ type: "points", points: { thisPoint: o, otherPoint: e }, nudge: e.y - o.y }),
              (n.y = s)));
        }
    }
    collectGapSnaps({ selectionPageBounds: e, minOffset: t, nearestSnapsX: n, nearestSnapsY: r }) {
      let { horizontal: i, vertical: o } = this.getVisibleGaps();
      for (let r of i) {
        if (!(0, a.g6)(r.breadthIntersection[0], r.breadthIntersection[1], e.minY, e.maxY))
          continue;
        let i = r.startEdge[0].x + r.length / 2 - e.center.x;
        if (r.length > e.width && h(Math.abs(i)) <= h(t.x)) {
          (h(Math.abs(i)) < h(t.x) && (n.length = 0), (t.x = Math.abs(i)));
          let e = { type: "gap_center", gap: r, nudge: i },
            o = f(n, r);
          o ? o.gap.length > r.length && (n[n.indexOf(o)] = e) : n.push(e);
        }
        let o = r.startNode.pageBounds.minX - r.length - e.maxX;
        h(Math.abs(o)) <= h(t.x) &&
          (h(Math.abs(o)) < h(t.x) && (n.length = 0),
          (t.x = Math.abs(o)),
          n.push({ type: "gap_duplicate", gap: r, protrusionDirection: "left", nudge: o }));
        let s = r.endNode.pageBounds.maxX + r.length - e.minX;
        h(Math.abs(s)) <= h(t.x) &&
          (h(Math.abs(s)) < h(t.x) && (n.length = 0),
          (t.x = Math.abs(s)),
          n.push({ type: "gap_duplicate", gap: r, protrusionDirection: "right", nudge: s }));
      }
      for (let n of o) {
        if (!(0, a.g6)(n.breadthIntersection[0], n.breadthIntersection[1], e.minX, e.maxX))
          continue;
        let i = n.startEdge[0].y + n.length / 2 - e.center.y;
        if (n.length > e.height && h(Math.abs(i)) <= h(t.y)) {
          (h(Math.abs(i)) < h(t.y) && (r.length = 0), (t.y = Math.abs(i)));
          let e = { type: "gap_center", gap: n, nudge: i },
            o = f(r, n);
          o ? o.gap.length > n.length && (r[r.indexOf(o)] = e) : r.push(e);
        }
        let o = n.startNode.pageBounds.minY - n.length - e.maxY;
        h(Math.abs(o)) <= h(t.y) &&
          (h(Math.abs(o)) < h(t.y) && (r.length = 0),
          (t.y = Math.abs(o)),
          r.push({ type: "gap_duplicate", gap: n, protrusionDirection: "top", nudge: o }));
        let s = n.endNode.pageBounds.maxY + n.length - e.minY;
        h(Math.abs(s)) <= h(t.y) &&
          (h(Math.abs(s)) < h(t.y) && (r.length = 0),
          (t.y = Math.abs(s)),
          r.push({ type: "gap_duplicate", gap: n, protrusionDirection: "bottom", nudge: s }));
      }
    }
    getPointSnapLines({ nearestSnapsX: e, nearestSnapsY: t }) {
      let n = {},
        r = {};
      if (e.length > 0) {
        for (let t of e)
          if ("points" === t.type) {
            let e = h(t.points.otherPoint.x);
            (n[e] || (n[e] = []), n[e].push(t.points));
          }
      }
      if (t.length > 0) {
        for (let e of t)
          if ("points" === e.type) {
            let t = h(e.points.otherPoint.y);
            (r[t] || (r[t] = []), r[t].push(e.points));
          }
      }
      return Object.values(n)
        .concat(Object.values(r))
        .map((e) => ({
          id: (0, i.NF)(),
          type: "points",
          points: (0, i.Qq)(
            e.map((e) => l.l.From(e.otherPoint)).concat(e.map((e) => l.l.From(e.thisPoint))),
            (e, t) => e.equals(t),
          ),
        }));
    }
    getGapSnapLines({ selectionPageBounds: e, nearestSnapsX: t, nearestSnapsY: n }) {
      let { vertical: r, horizontal: o } = this.getVisibleGaps(),
        s = {
          top: e.sides[0],
          right: e.sides[1],
          bottom: [e.corners[3], e.corners[2]],
          left: [e.corners[0], e.corners[3]],
        },
        l = [];
      if (t.length > 0)
        for (let n of t) {
          if ("points" === n.type) continue;
          let {
            gap: {
              breadthIntersection: t,
              startEdge: r,
              startNode: d,
              endNode: c,
              length: u,
              endEdge: h,
            },
          } = n;
          switch (n.type) {
            case "gap_center": {
              let n = (u - e.width) / 2,
                f = (0, a.$C)(t[0], t[1], e.minY, e.maxY);
              l.push({
                type: "gaps",
                direction: "horizontal",
                id: (0, i.NF)(),
                gaps: [
                  ...p(o, d.id, n, "backward", f),
                  { startEdge: r, endEdge: s.left },
                  { startEdge: s.right, endEdge: h },
                  ...p(o, c.id, n, "forward", f),
                ],
              });
              break;
            }
            case "gap_duplicate": {
              let f = (0, a.$C)(t[0], t[1], e.minY, e.maxY);
              l.push({
                type: "gaps",
                direction: "horizontal",
                id: (0, i.NF)(),
                gaps:
                  "left" === n.protrusionDirection
                    ? [
                        {
                          startEdge: s.right,
                          endEdge: r.map((e) => e.clone().addXY(-d.pageBounds.width, 0)),
                        },
                        { startEdge: r, endEdge: h },
                        ...p(o, c.id, u, "forward", f),
                      ]
                    : [
                        ...p(o, d.id, u, "backward", f),
                        { startEdge: r, endEdge: h },
                        {
                          startEdge: h.map((e) =>
                            e.clone().addXY(n.gap.endNode.pageBounds.width, 0),
                          ),
                          endEdge: s.left,
                        },
                      ],
              });
            }
          }
        }
      if (n.length > 0)
        for (let t of n) {
          if ("points" === t.type) continue;
          let {
            gap: {
              breadthIntersection: n,
              startEdge: o,
              startNode: d,
              endNode: c,
              length: u,
              endEdge: h,
            },
          } = t;
          switch (t.type) {
            case "gap_center": {
              let c = (u - e.height) / 2,
                f = (0, a.$C)(n[0], n[1], e.minX, e.maxX);
              l.push({
                type: "gaps",
                direction: "vertical",
                id: (0, i.NF)(),
                gaps: [
                  ...p(r, d.id, c, "backward", f),
                  { startEdge: o, endEdge: s.top },
                  { startEdge: s.bottom, endEdge: h },
                  ...p(r, t.gap.endNode.id, c, "forward", f),
                ],
              });
              break;
            }
            case "gap_duplicate": {
              let f = (0, a.$C)(n[0], n[1], e.minX, e.maxX);
              l.push({
                type: "gaps",
                direction: "vertical",
                id: (0, i.NF)(),
                gaps:
                  "top" === t.protrusionDirection
                    ? [
                        {
                          startEdge: s.bottom,
                          endEdge: o.map((e) => e.clone().addXY(0, -d.pageBounds.height)),
                        },
                        { startEdge: o, endEdge: h },
                        ...p(r, c.id, u, "forward", f),
                      ]
                    : [
                        ...p(r, d.id, u, "backward", f),
                        { startEdge: o, endEdge: h },
                        {
                          startEdge: h.map((e) => e.clone().addXY(0, c.pageBounds.height)),
                          endEdge: s.top,
                        },
                      ],
              });
            }
          }
        }
      l.sort((e, t) => t.gaps.length - e.gaps.length);
      for (let e = l.length - 1; e > 0; e--) {
        let t = l[e];
        for (let n = e - 1; n >= 0; n--) {
          let r = l[n];
          if (
            r.direction === t.direction &&
            t.gaps.every(
              (e) =>
                r.gaps.some(
                  (t) =>
                    h(e.startEdge[0].x) === h(t.startEdge[0].x) &&
                    h(e.startEdge[0].y) === h(t.startEdge[0].y) &&
                    h(e.startEdge[1].x) === h(t.startEdge[1].x) &&
                    h(e.startEdge[1].y) === h(t.startEdge[1].y),
                ) &&
                r.gaps.some(
                  (t) =>
                    h(e.endEdge[0].x) === h(t.endEdge[0].x) &&
                    h(e.endEdge[0].y) === h(t.endEdge[0].y) &&
                    h(e.endEdge[1].x) === h(t.endEdge[1].x) &&
                    h(e.endEdge[1].y) === h(t.endEdge[1].y),
                ),
            )
          ) {
            l.splice(e, 1);
            break;
          }
        }
      }
      return l;
    }
  }
  function m(e, t) {
    let { minX: n, maxX: r, minY: i, maxY: o } = t,
      s = [];
    switch (e) {
      case "top":
      case "left":
      case "top_left":
      case "any":
        s.push({ id: "top_left", handle: "top_left", x: n, y: i });
    }
    switch (e) {
      case "top":
      case "right":
      case "top_right":
      case "any":
        s.push({ id: "top_right", handle: "top_right", x: r, y: i });
    }
    switch (e) {
      case "bottom":
      case "right":
      case "bottom_right":
      case "any":
        s.push({ id: "bottom_right", handle: "bottom_right", x: r, y: o });
    }
    switch (e) {
      case "bottom":
      case "left":
      case "bottom_left":
      case "any":
        s.push({ id: "bottom_left", handle: "bottom_left", x: n, y: o });
    }
    return s;
  }
  (u([r.EW], g.prototype, "getSnapPointsCache", 1),
    u([r.EW], g.prototype, "getSnappablePoints", 1),
    u([r.EW], g.prototype, "getSnappableGapNodes", 1),
    u([r.EW], g.prototype, "getVisibleGaps", 1));
};
export default factory;

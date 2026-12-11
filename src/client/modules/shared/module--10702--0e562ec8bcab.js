// Webpack 10702
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { C: () => a, W: () => l });
  var s = r(15398),
    i = r(46173),
    n = r(68246),
    o = r(20193);
  function a(e, t, r, a) {
    let l = (0, s.wY)(),
      c = l.currentIndex++,
      u = l.cells[c],
      d = (() => {
        let d, h;
        if (void 0 !== u) return "reducer" === u.type ? u : (0, o.Y)();
        !l.isFirstRender && c >= l.cells.length && (0, o.Z)();
        let p =
          ((d = r ? r(t) : t),
          i.y && l.devStrictMode && r && r(t),
          (h = {
            type: "reducer",
            workInProgress: d,
            current: d,
            isDirty: !1,
            queue: null,
            renderQueue: null,
            reducer: e,
            dispatch: (t) => {
              let r = (0, s.c5)();
              if (null !== r) {
                if (r !== l)
                  throw Error("Cannot update a resource while rendering a different resource.");
                ((l.renderPendingCells ??= new Set()).add(h), (h.renderQueue ??= []).push(t));
              } else
                ((e, t, r) => {
                  if (e.isNeverMounted) throw Error("Resource updated before mount");
                  let s = !1,
                    i = !0;
                  e.root.dispatchUpdate(
                    () => (
                      s ||
                        ((s = !0),
                        !r ||
                          0 !== e.root.changelog.length ||
                          t.cell.isDirty ||
                          t.hasEagerState ||
                          ((t.eagerState = r(t.cell.workInProgress, t.action)),
                          (t.hasEagerState = !0),
                          (i = !Object.is(t.cell.current, t.eagerState)))),
                      i
                    ),
                    () => ((s = !0), (i = !0), (0, n.ku)(t), e.root.changelog.push(t), !0),
                  );
                })(
                  l,
                  {
                    fiber: l,
                    cell: h,
                    action: t,
                    hasEagerState: !1,
                    eagerState: void 0,
                    queued: !1,
                  },
                  a ? e : void 0,
                );
            },
          }));
        return ((l.cells[c] = p), p);
      })(),
      h = d.queue;
    if (null !== h) {
      let t = e === d.reducer;
      for (let r = 0; r < h.length; r++) {
        let s = h[r];
        (s.hasEagerState && t
          ? i.y && l.devStrictMode && e(d.workInProgress, s.action)
          : ((s.eagerState = e(d.workInProgress, s.action)),
            (s.hasEagerState = !0),
            i.y && l.devStrictMode && (s.eagerState = e(d.workInProgress, s.action))),
          (s.queued = !1),
          (d.workInProgress = s.eagerState));
      }
      d.queue = null;
    }
    if (((d.reducer = e), null !== d.renderQueue)) {
      let t = d.workInProgress;
      for (let r of d.renderQueue) t = e(t, r);
      ((d.renderQueue = null),
        l.renderPendingCells?.delete(d),
        Object.is(t, d.workInProgress) || ((0, n.iA)(l, d), (d.workInProgress = t)));
    }
    return (
      d.isDirty &&
        (0, n.Ph)(l, 0, () => {
          ((d.current = d.workInProgress), (d.isDirty = !1));
        }),
      [d.workInProgress, d.dispatch]
    );
  }
  function l(e, t, r) {
    return a(e, t, r, !1);
  }
};
export default factory;

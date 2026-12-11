// Webpack 11421
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { YO: () => a, bG: () => l, of: () => s });
  var r = n(83102),
    i = n(24167),
    o = n(41463);
  let s = {},
    a = d("pointerCaptureTrackingObject", {
      defaults: { all: new Map() },
      shouldStoreForSession: !1,
    }),
    l = {
      logPreventDefaults: d("logPreventDefaults", { defaults: { all: !1 } }),
      logPointerCaptures: d("logPointerCaptures", { defaults: { all: !1 } }),
      logElementRemoves: d("logElementRemoves", { defaults: { all: !1 } }),
      debugSvg: d("debugSvg", { defaults: { all: !1 } }),
      showFps: d("showFps", { defaults: { all: !1 } }),
      measurePerformance: d("measurePerformance", { defaults: { all: !1 } }),
      throwToBlob: d("throwToBlob", { defaults: { all: !1 } }),
      forceSrgb: d("forceSrgbColors", { defaults: { all: !1 } }),
      debugGeometry: d("debugGeometry", { defaults: { all: !1 } }),
      hideShapes: d("hideShapes", { defaults: { all: !1 } }),
      editOnType: d("editOnType", { defaults: { all: !1 } }),
      a11y: d("a11y", { defaults: { all: !1 } }),
      debugElbowArrows: d("debugElbowArrows", { defaults: { all: !1 } }),
    };
  if ("u" > typeof Element) {
    let e = Element.prototype.removeChild;
    (0, r.wv)("element removal logging", () => {
      l.logElementRemoves.get()
        ? (Element.prototype.removeChild = function (t) {
            return (console.warn("[tldraw] removing child:", t), e.call(this, t));
          })
        : (Element.prototype.removeChild = e);
    });
  }
  function d(e, { defaults: t, shouldStoreForSession: n = !0 }) {
    var s;
    let a, l, u;
    return (
      (a = (function (e) {
        switch (
          c(() => o.env.TLDRAW_ENV) ??
          c(() => o.env.VERCEL_PUBLIC_TLDRAW_ENV) ??
          c(() => o.env.NEXT_PUBLIC_TLDRAW_ENV) ??
          "production"
        ) {
          case "production":
            return e.defaults.production ?? e.defaults.all;
          case "preview":
          case "staging":
            return e.defaults.staging ?? e.defaults.all;
          default:
            return e.defaults.development ?? e.defaults.all;
        }
      })((s = { name: e, defaults: t, shouldStoreForSession: n }))),
      (l = s.shouldStoreForSession
        ? (function (e) {
            try {
              return JSON.parse((0, i._9)(`tldraw_debug:${e}`) ?? "null");
            } catch {
              return null;
            }
          })(s.name)
        : null),
      (u = (0, r.eU)(`debug:${s.name}`, l ?? a)),
      "u" > typeof window &&
        (s.shouldStoreForSession &&
          (0, r.wv)(`debug:${s.name}`, () => {
            let e = u.get();
            e === a
              ? (0, i.ZJ)(`tldraw_debug:${s.name}`)
              : (0, i.dQ)(`tldraw_debug:${s.name}`, JSON.stringify(e));
          }),
        Object.defineProperty(window, `tldraw${s.name.replace(/^[a-z]/, (e) => e.toUpperCase())}`, {
          get: () => u.get(),
          set(e) {
            u.set(e);
          },
          configurable: !0,
        })),
      Object.assign(u, s, { reset: () => u.set(a) })
    );
  }
  function c(e) {
    try {
      return e();
    } catch {
      return null;
    }
  }
};
export default factory;

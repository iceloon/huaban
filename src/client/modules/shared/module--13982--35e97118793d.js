// Webpack 13982
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { $: () => a, Y: () => o });
  var r = n(83102),
    i = n(16038);
  let o = {
      isSafari: !1,
      isIos: !1,
      isChromeForIos: !1,
      isFirefox: !1,
      isAndroid: !1,
      isWebview: !1,
      isDarwin: !1,
      hasCanvasSupport: !1,
      isTouchDevice: !1,
    },
    s = !1;
  "u" > typeof window &&
    ("navigator" in window &&
      ((o.isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)),
      (o.isIos = !!navigator.userAgent.match(/iPad/i) || !!navigator.userAgent.match(/iPhone/i)),
      (o.isChromeForIos = /crios.*safari/i.test(navigator.userAgent)),
      (o.isFirefox = /firefox/i.test(navigator.userAgent)),
      (o.isAndroid = /android/i.test(navigator.userAgent)),
      (o.isDarwin = (0, i.CM)().navigator.userAgent.toLowerCase().indexOf("mac") > -1)),
    (o.hasCanvasSupport = "Promise" in window && "HTMLCanvasElement" in window),
    (s = o.isFirefox && !o.isAndroid && !o.isIos),
    (o.isTouchDevice =
      ("navigator" in window && window.navigator.maxTouchPoints > 0) ||
      ("function" == typeof window.matchMedia &&
        window.matchMedia("(any-pointer: coarse)").matches)));
  let a = (0, r.eU)("tlenvReactive", { isCoarsePointer: !1, supportsP3ColorSpace: !1 });
  if ("u" > typeof window && "u" > typeof CSS && CSS.supports("color", "color(display-p3 1 1 1)")) {
    let e = window.matchMedia("(color-gamut: p3)"),
      t = () => {
        let t = e.matches;
        t !== a.__unsafe__getWithoutCapture().supportsP3ColorSpace &&
          a.update((e) => ({ ...e, supportsP3ColorSpace: t }));
      };
    (t(), e.addEventListener("change", t));
  }
  if ("u" > typeof window && !s) {
    let e = (0, i.CM)().matchMedia && (0, i.CM)().matchMedia("(any-pointer: coarse)");
    if (e) {
      let t = () => {
        let t = e.matches;
        t !== a.__unsafe__getWithoutCapture().isCoarsePointer &&
          a.update((e) => ({ ...e, isCoarsePointer: t }));
      };
      (t(), e.addEventListener("change", t));
    }
    (0, i.CM)().addEventListener(
      "pointerdown",
      (e) => {
        let t = "mouse" !== e.pointerType;
        t !== a.__unsafe__getWithoutCapture().isCoarsePointer &&
          a.update((e) => ({ ...e, isCoarsePointer: t }));
      },
      { capture: !0 },
    );
  }
};
export default factory;

// Webpack 97156
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { A2: () => b, Tj: () => f, oE: () => k, xX: () => h });
  var r = n(83102),
    i = n(81467),
    o = n(24167),
    s = n(22690),
    a = n(16038);
  n(41463);
  let l = "TLDRAW_USER_DATA_v3",
    d = s.T.object({
      id: s.T.string,
      name: s.T.string.nullable().optional(),
      color: s.T.string.nullable().optional(),
      locale: s.T.string.nullable().optional(),
      animationSpeed: s.T.number.nullable().optional(),
      areKeyboardShortcutsEnabled: s.T.boolean.nullable().optional(),
      edgeScrollSpeed: s.T.number.nullable().optional(),
      colorScheme: s.T.literalEnum("light", "dark", "system").optional(),
      isSnapMode: s.T.boolean.nullable().optional(),
      isWrapMode: s.T.boolean.nullable().optional(),
      isDynamicSizeMode: s.T.boolean.nullable().optional(),
      isPasteAtCursorMode: s.T.boolean.nullable().optional(),
      enhancedA11yMode: s.T.boolean.nullable().optional(),
      inputMode: s.T.literalEnum("trackpad", "mouse").nullable().optional(),
      isZoomDirectionInverted: s.T.boolean.nullable().optional(),
    }),
    c = {
      AddAnimationSpeed: 1,
      AddIsSnapMode: 2,
      MakeFieldsNullable: 3,
      AddEdgeScrollSpeed: 4,
      AddExcalidrawSelectMode: 5,
      AddDynamicSizeMode: 6,
      AllowSystemColorScheme: 7,
      AddPasteAtCursor: 8,
      AddKeyboardShortcuts: 9,
      AddShowUiLabels: 10,
      AddPointerPeripheral: 11,
      RenameShowUiLabelsToEnhancedA11yMode: 12,
      AddZoomDirectionInverted: 13,
    },
    u = Math.max(...Object.values(c)),
    h = [
      "#FF802B",
      "#EC5E41",
      "#F2555A",
      "#F04F88",
      "#E34BA9",
      "#BD54C6",
      "#9D5BD2",
      "#7B66DC",
      "#02B1CC",
      "#11B3A3",
      "#39B178",
      "#55B467",
    ];
  function p() {
    return h[Math.floor(Math.random() * h.length)];
  }
  let f = Object.freeze({
    name: "",
    locale: (0, i.jP)(),
    color: p(),
    edgeScrollSpeed: 1,
    animationSpeed: +!(
      "u" > typeof window &&
      (0, a.CM)().matchMedia &&
      (0, a.CM)().matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ),
    areKeyboardShortcutsEnabled: !0,
    isSnapMode: !1,
    isWrapMode: !1,
    isDynamicSizeMode: !1,
    isPasteAtCursorMode: !1,
    enhancedA11yMode: !1,
    colorScheme: "light",
    inputMode: null,
    isZoomDirectionInverted: !1,
  });
  function g() {
    return { id: (0, o.NF)(), color: p() };
  }
  function m(e) {
    if (
      null === e ||
      "object" != typeof e ||
      !("version" in e) ||
      !("user" in e) ||
      "number" != typeof e.version
    )
      return g();
    let t = (0, o.pN)(e);
    try {
      return (
        t.version < c.AddAnimationSpeed && (t.user.animationSpeed = 1),
        t.version < c.AddIsSnapMode && (t.user.isSnapMode = !1),
        t.version,
        c.MakeFieldsNullable,
        t.version < c.AddEdgeScrollSpeed && (t.user.edgeScrollSpeed = 1),
        t.version < c.AddExcalidrawSelectMode && (t.user.isWrapMode = !1),
        t.version < c.AllowSystemColorScheme &&
          (!0 === t.user.isDarkMode
            ? (t.user.colorScheme = "dark")
            : !1 === t.user.isDarkMode && (t.user.colorScheme = "light"),
          delete t.user.isDarkMode),
        t.version < c.AddDynamicSizeMode && (t.user.isDynamicSizeMode = !1),
        t.version < c.AddPasteAtCursor && (t.user.isPasteAtCursorMode = !1),
        t.version < c.AddKeyboardShortcuts && (t.user.areKeyboardShortcutsEnabled = !0),
        t.version < c.AddShowUiLabels && (t.user.showUiLabels = !1),
        t.version < c.RenameShowUiLabelsToEnhancedA11yMode &&
          ((t.user.enhancedA11yMode = t.user.showUiLabels), delete t.user.showUiLabels),
        t.version < c.AddPointerPeripheral && (t.user.inputMode = null),
        t.version < c.AddZoomDirectionInverted && (t.user.isZoomDirectionInverted = !1),
        (t.version = u),
        d.validate(t.user)
      );
    } catch {
      return g();
    }
  }
  let y = (0, r.eU)("globalUserData", null);
  function b(e) {
    (d.validate(e),
      y.set(e),
      (0, o.Yz)(l, JSON.stringify({ version: u, user: y.get() })),
      x?.postMessage({ type: S, origin: w(), data: { user: k(), version: u } }));
  }
  let x = "u" < typeof BroadcastChannel ? null : new BroadcastChannel("tldraw-user-sync");
  x?.addEventListener("message", (e) => {
    let t = e.data;
    t?.type === S && t?.origin !== w() && y.set(m(t.data));
  });
  let v = null;
  function w() {
    return (null === v && (v = (0, o.NF)()), v);
  }
  let S = "tldraw-user-preferences-change";
  function k() {
    let e = y.get();
    return (
      e ||
        b(
          (e = (function () {
            let e = null;
            try {
              e = JSON.parse((0, o.zM)(l) || "null");
            } catch {}
            return m(e);
          })()),
        ),
      e
    );
  }
};
export default factory;

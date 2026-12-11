// Webpack 13004
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { f: () => c });
  var r = n(83102),
    i = n(81467),
    o = n(97156),
    s = n(16038),
    a = Object.defineProperty,
    l = Object.getOwnPropertyDescriptor,
    d = (e, t, n, r) => {
      for (var i, o = r > 1 ? void 0 : r ? l(t, n) : t, s = e.length - 1; s >= 0; s--)
        (i = e[s]) && (o = (r ? i(t, n, o) : i(o)) || o);
      return (r && o && a(t, n, o), o);
    };
  class c {
    constructor(e, t) {
      if (((this.user = e), (this.colorScheme = t), "u" < typeof window || !(0, s.CM)().matchMedia))
        return;
      let n = (0, s.CM)().matchMedia("(prefers-color-scheme: dark)");
      n?.matches && this.systemColorScheme.set("dark");
      let r = (e) => {
        e.matches ? this.systemColorScheme.set("dark") : this.systemColorScheme.set("light");
      };
      (n?.addEventListener("change", r),
        this.disposables.add(() => n?.removeEventListener("change", r)));
      let i = (0, s.CM)().matchMedia("(prefers-reduced-motion: reduce)");
      this.systemPrefersReducedMotion.set(!!i?.matches);
      let o = (e) => {
        this.systemPrefersReducedMotion.set(e.matches);
      };
      (i?.addEventListener("change", o),
        this.disposables.add(() => i?.removeEventListener("change", o)));
    }
    user;
    colorScheme;
    systemColorScheme = (0, r.eU)("systemColorScheme", "light");
    systemPrefersReducedMotion = (0, r.eU)("systemPrefersReducedMotion", !1);
    disposables = new Set();
    dispose() {
      (this.disposables.forEach((e) => e()), this.disposables.clear());
    }
    updateUserPreferences(e) {
      this.user.setUserPreferences({ ...this.user.userPreferences.get(), ...e });
    }
    getUserPreferences() {
      return {
        id: this.getExternalId(),
        name: this.getName(),
        locale: this.getLocale(),
        color: this.getColor(),
        animationSpeed: this.getAnimationSpeed(),
        areKeyboardShortcutsEnabled: this.getAreKeyboardShortcutsEnabled(),
        isSnapMode: this.getIsSnapMode(),
        colorScheme: this.user.userPreferences.get().colorScheme,
        isDarkMode: this.getIsDarkMode(),
        isWrapMode: this.getIsWrapMode(),
        isDynamicResizeMode: this.getIsDynamicResizeMode(),
        enhancedA11yMode: this.getEnhancedA11yMode(),
        inputMode: this.getInputMode(),
        isZoomDirectionInverted: this.getIsZoomDirectionInverted(),
      };
    }
    getIsDarkMode() {
      switch (this.user.userPreferences.get().colorScheme ?? this.colorScheme) {
        case "dark":
          return !0;
        case "light":
        default:
          return !1;
        case "system":
          return "dark" === this.systemColorScheme.get();
      }
    }
    getEdgeScrollSpeed() {
      return this.user.userPreferences.get().edgeScrollSpeed ?? o.Tj.edgeScrollSpeed;
    }
    getAnimationSpeed() {
      return (
        this.user.userPreferences.get().animationSpeed ?? +!this.systemPrefersReducedMotion.get()
      );
    }
    getAreKeyboardShortcutsEnabled() {
      return (
        this.user.userPreferences.get().areKeyboardShortcutsEnabled ??
        o.Tj.areKeyboardShortcutsEnabled
      );
    }
    getExternalId() {
      return this.user.userPreferences.get().id;
    }
    getId() {
      return this.getExternalId();
    }
    getRecordId() {
      return (0, i.dB)(this.getExternalId());
    }
    getName() {
      return this.user.userPreferences.get().name?.trim() ?? o.Tj.name;
    }
    getLocale() {
      return this.user.userPreferences.get().locale ?? o.Tj.locale;
    }
    getColor() {
      return this.user.userPreferences.get().color ?? o.Tj.color;
    }
    getIsSnapMode() {
      return this.user.userPreferences.get().isSnapMode ?? o.Tj.isSnapMode;
    }
    getIsWrapMode() {
      return this.user.userPreferences.get().isWrapMode ?? o.Tj.isWrapMode;
    }
    getIsDynamicResizeMode() {
      return this.user.userPreferences.get().isDynamicSizeMode ?? o.Tj.isDynamicSizeMode;
    }
    getIsPasteAtCursorMode() {
      return this.user.userPreferences.get().isPasteAtCursorMode ?? o.Tj.isPasteAtCursorMode;
    }
    getEnhancedA11yMode() {
      return this.user.userPreferences.get().enhancedA11yMode ?? o.Tj.enhancedA11yMode;
    }
    getInputMode() {
      return this.user.userPreferences.get().inputMode ?? o.Tj.inputMode;
    }
    getIsZoomDirectionInverted() {
      return (
        this.user.userPreferences.get().isZoomDirectionInverted ?? o.Tj.isZoomDirectionInverted
      );
    }
  }
  (d([r.EW], c.prototype, "getUserPreferences", 1),
    d([r.EW], c.prototype, "getIsDarkMode", 1),
    d([r.EW], c.prototype, "getEdgeScrollSpeed", 1),
    d([r.EW], c.prototype, "getAnimationSpeed", 1),
    d([r.EW], c.prototype, "getAreKeyboardShortcutsEnabled", 1),
    d([r.EW], c.prototype, "getExternalId", 1),
    d([r.EW], c.prototype, "getId", 1),
    d([r.EW], c.prototype, "getRecordId", 1),
    d([r.EW], c.prototype, "getName", 1),
    d([r.EW], c.prototype, "getLocale", 1),
    d([r.EW], c.prototype, "getColor", 1),
    d([r.EW], c.prototype, "getIsSnapMode", 1),
    d([r.EW], c.prototype, "getIsWrapMode", 1),
    d([r.EW], c.prototype, "getIsDynamicResizeMode", 1),
    d([r.EW], c.prototype, "getIsPasteAtCursorMode", 1),
    d([r.EW], c.prototype, "getEnhancedA11yMode", 1),
    d([r.EW], c.prototype, "getInputMode", 1),
    d([r.EW], c.prototype, "getIsZoomDirectionInverted", 1));
};
export default factory;

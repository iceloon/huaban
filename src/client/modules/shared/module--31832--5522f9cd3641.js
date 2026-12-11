// Webpack 31832
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { N: () => d, P: () => l });
  var r = n(83102),
    i = n(24167),
    o = n(19743),
    s = Object.defineProperty,
    a = Object.getOwnPropertyDescriptor;
  function l(e) {
    return { default: o.S, ...e };
  }
  class d {
    constructor(e, t) {
      ((this.editor = e),
        (this._themes = (0, r.eU)("ThemeManager._definitions", t.themes)),
        (this._currentThemeId = (0, r.eU)("ThemeManager._currentThemeName", t.initial)));
    }
    editor;
    _themes;
    _currentThemeId;
    getColorMode() {
      return this.editor.user.getIsDarkMode() ? "dark" : "light";
    }
    getThemes() {
      return this._themes.get();
    }
    getTheme(e) {
      return this._themes.get()[e];
    }
    getCurrentThemeId() {
      return this._currentThemeId.get();
    }
    getCurrentTheme() {
      return this._themes.get()[this.getCurrentThemeId()];
    }
    setCurrentTheme(e) {
      e in this._themes.get() && this._currentThemeId.set(e);
    }
    updateThemes(e) {
      this._themes.update((t) => {
        let n = "function" == typeof e ? e((0, i.pN)(t)) : e;
        return (this._currentThemeId.get() in n || this._currentThemeId.set("default"), n);
      });
    }
    updateTheme(e) {
      this._themes.update((t) => ({ ...t, [e.id]: e }));
    }
    dispose() {}
  }
  ((e, t, n) => {
    for (var r, i = a(t, n), o = e.length - 1; o >= 0; o--) (r = e[o]) && (i = r(t, n, i) || i);
    return i && s(t, n, i);
  })([r.EW], d.prototype, "getColorMode");
};
export default factory;

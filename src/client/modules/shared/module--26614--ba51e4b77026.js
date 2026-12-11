// Webpack 26614
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { i: () => i });
  var r = n(83102);
  class i {
    constructor(e) {
      this.editor = e;
    }
    editor;
    static configure(e) {
      return class extends this {
        options = { ...this.options, ...e };
      };
    }
    options = {};
    static props;
    static migrations;
    static type;
    static handledAssetTypes;
    indicator(e) {
      return null;
    }
    getFontFaces(e) {
      return r.Ml;
    }
    canSnap(e) {
      return !0;
    }
    canTabTo(e) {
      return !0;
    }
    canScroll(e) {
      return !1;
    }
    canBind(e) {
      return !0;
    }
    canEdit(e, t) {
      return !1;
    }
    canResize(e) {
      return !0;
    }
    canResizeChildren(e) {
      return !0;
    }
    canEditInReadonly(e) {
      return !1;
    }
    canEditWhileLocked(e) {
      return !1;
    }
    canCrop(e) {
      return !1;
    }
    canBeLaidOut(e, t) {
      return !0;
    }
    canCull(e) {
      return !0;
    }
    providesBackgroundForChildren(e) {
      return !1;
    }
    hideResizeHandles(e) {
      return !1;
    }
    hideRotateHandle(e) {
      return !1;
    }
    hideSelectionBoundsBg(e) {
      return !1;
    }
    hideSelectionBoundsFg(e) {
      return !1;
    }
    isAspectRatioLocked(e) {
      return !1;
    }
    isFrameLike(e) {
      return !1;
    }
    isExportBoundsContainer(e) {
      return !1;
    }
    canReceiveNewChildrenOfType(e, t) {
      return !1;
    }
    canRemoveChildrenOfType(e, t) {
      return !0;
    }
    expandSelectionOutlinePx(e) {
      return 0;
    }
    getCanvasSvgDefs() {
      return [];
    }
    getBoundsSnapGeometry(e) {
      return {};
    }
    getHandleSnapGeometry(e) {
      return {};
    }
    getText(e) {}
    getReferencedUserIds(e) {
      return r.Ml;
    }
    getAriaDescriptor(e) {}
  }
};
export default factory;

// Webpack 93097
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { k: () => s });
  var r = n(59830),
    i = n(46195),
    o = n(31428);
  class s extends o.d {
    _x;
    _y;
    _w;
    _h;
    constructor(e) {
      let { x: t = 0, y: n = 0, width: r, height: o } = e;
      (super({
        ...e,
        points: [new i.l(t, n), new i.l(t + r, n), new i.l(t + r, n + o), new i.l(t, n + o)],
      }),
        (this._x = t),
        (this._y = n),
        (this._w = r),
        (this._h = o));
    }
    getBounds() {
      return new r.az(this._x, this._y, this._w, this._h);
    }
    getSvgPathData() {
      let { _x: e, _y: t, _w: n, _h: r } = this;
      return (this.negativeZeroFix(), `M${e},${t} h${n} v${r} h${-n}z`);
    }
    negativeZeroFix() {
      ((this._x = a(this._x)),
        (this._y = a(this._y)),
        (this._w = a(this._w)),
        (this._h = a(this._h)));
    }
  }
  function a(e) {
    return Object.is(e, -0) ? 0 : e;
  }
};
export default factory;

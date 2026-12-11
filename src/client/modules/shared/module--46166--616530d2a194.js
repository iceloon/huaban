// Webpack 46166
const factory = (e, t, n) => {
  "use strict";
  function r(e, t, n) {
    ((e.prototype = t.prototype = n), (n.constructor = e));
  }
  function i(e, t) {
    var n = Object.create(e.prototype);
    for (var r in t) n[r] = t[r];
    return n;
  }
  function o() {}
  n.d(t, { Ay: () => v, Qh: () => k });
  var s = 1 / 0.7,
    a = "\\s*([+-]?\\d+)\\s*",
    l = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    d = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    c = /^#([0-9a-f]{3,8})$/,
    u = RegExp(`^rgb\\(${a},${a},${a}\\)$`),
    h = RegExp(`^rgb\\(${d},${d},${d}\\)$`),
    p = RegExp(`^rgba\\(${a},${a},${a},${l}\\)$`),
    f = RegExp(`^rgba\\(${d},${d},${d},${l}\\)$`),
    g = RegExp(`^hsl\\(${l},${d},${d}\\)$`),
    m = RegExp(`^hsla\\(${l},${d},${d},${l}\\)$`),
    y = {
      aliceblue: 0xf0f8ff,
      antiquewhite: 0xfaebd7,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 0xf0ffff,
      beige: 0xf5f5dc,
      bisque: 0xffe4c4,
      black: 0,
      blanchedalmond: 0xffebcd,
      blue: 255,
      blueviolet: 9055202,
      brown: 0xa52a2a,
      burlywood: 0xdeb887,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 0xd2691e,
      coral: 0xff7f50,
      cornflowerblue: 6591981,
      cornsilk: 0xfff8dc,
      crimson: 0xdc143c,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 0xb8860b,
      darkgray: 0xa9a9a9,
      darkgreen: 25600,
      darkgrey: 0xa9a9a9,
      darkkhaki: 0xbdb76b,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 0xff8c00,
      darkorchid: 0x9932cc,
      darkred: 9109504,
      darksalmon: 0xe9967a,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 0xff1493,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 0xb22222,
      floralwhite: 0xfffaf0,
      forestgreen: 2263842,
      fuchsia: 0xff00ff,
      gainsboro: 0xdcdcdc,
      ghostwhite: 0xf8f8ff,
      gold: 0xffd700,
      goldenrod: 0xdaa520,
      gray: 8421504,
      green: 32768,
      greenyellow: 0xadff2f,
      grey: 8421504,
      honeydew: 0xf0fff0,
      hotpink: 0xff69b4,
      indianred: 0xcd5c5c,
      indigo: 4915330,
      ivory: 0xfffff0,
      khaki: 0xf0e68c,
      lavender: 0xe6e6fa,
      lavenderblush: 0xfff0f5,
      lawngreen: 8190976,
      lemonchiffon: 0xfffacd,
      lightblue: 0xadd8e6,
      lightcoral: 0xf08080,
      lightcyan: 0xe0ffff,
      lightgoldenrodyellow: 0xfafad2,
      lightgray: 0xd3d3d3,
      lightgreen: 9498256,
      lightgrey: 0xd3d3d3,
      lightpink: 0xffb6c1,
      lightsalmon: 0xffa07a,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 0xb0c4de,
      lightyellow: 0xffffe0,
      lime: 65280,
      limegreen: 3329330,
      linen: 0xfaf0e6,
      magenta: 0xff00ff,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 0xba55d3,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 0xc71585,
      midnightblue: 1644912,
      mintcream: 0xf5fffa,
      mistyrose: 0xffe4e1,
      moccasin: 0xffe4b5,
      navajowhite: 0xffdead,
      navy: 128,
      oldlace: 0xfdf5e6,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 0xffa500,
      orangered: 0xff4500,
      orchid: 0xda70d6,
      palegoldenrod: 0xeee8aa,
      palegreen: 0x98fb98,
      paleturquoise: 0xafeeee,
      palevioletred: 0xdb7093,
      papayawhip: 0xffefd5,
      peachpuff: 0xffdab9,
      peru: 0xcd853f,
      pink: 0xffc0cb,
      plum: 0xdda0dd,
      powderblue: 0xb0e0e6,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 0xff0000,
      rosybrown: 0xbc8f8f,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 0xfa8072,
      sandybrown: 0xf4a460,
      seagreen: 3050327,
      seashell: 0xfff5ee,
      sienna: 0xa0522d,
      silver: 0xc0c0c0,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 0xfffafa,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 0xd2b48c,
      teal: 32896,
      thistle: 0xd8bfd8,
      tomato: 0xff6347,
      turquoise: 4251856,
      violet: 0xee82ee,
      wheat: 0xf5deb3,
      white: 0xffffff,
      whitesmoke: 0xf5f5f5,
      yellow: 0xffff00,
      yellowgreen: 0x9acd32,
    };
  function b() {
    return this.rgb().formatHex();
  }
  function x() {
    return this.rgb().formatRgb();
  }
  function v(e) {
    var t, n;
    return (
      (e = (e + "").trim().toLowerCase()),
      (t = c.exec(e))
        ? ((n = t[1].length),
          (t = parseInt(t[1], 16)),
          6 === n
            ? w(t)
            : 3 === n
              ? new C(
                  ((t >> 8) & 15) | ((t >> 4) & 240),
                  ((t >> 4) & 15) | (240 & t),
                  ((15 & t) << 4) | (15 & t),
                  1,
                )
              : 8 === n
                ? S((t >> 24) & 255, (t >> 16) & 255, (t >> 8) & 255, (255 & t) / 255)
                : 4 === n
                  ? S(
                      ((t >> 12) & 15) | ((t >> 8) & 240),
                      ((t >> 8) & 15) | ((t >> 4) & 240),
                      ((t >> 4) & 15) | (240 & t),
                      (((15 & t) << 4) | (15 & t)) / 255,
                    )
                  : null)
        : (t = u.exec(e))
          ? new C(t[1], t[2], t[3], 1)
          : (t = h.exec(e))
            ? new C((255 * t[1]) / 100, (255 * t[2]) / 100, (255 * t[3]) / 100, 1)
            : (t = p.exec(e))
              ? S(t[1], t[2], t[3], t[4])
              : (t = f.exec(e))
                ? S((255 * t[1]) / 100, (255 * t[2]) / 100, (255 * t[3]) / 100, t[4])
                : (t = g.exec(e))
                  ? M(t[1], t[2] / 100, t[3] / 100, 1)
                  : (t = m.exec(e))
                    ? M(t[1], t[2] / 100, t[3] / 100, t[4])
                    : y.hasOwnProperty(e)
                      ? w(y[e])
                      : "transparent" === e
                        ? new C(0 / 0, 0 / 0, 0 / 0, 0)
                        : null
    );
  }
  function w(e) {
    return new C((e >> 16) & 255, (e >> 8) & 255, 255 & e, 1);
  }
  function S(e, t, n, r) {
    return (r <= 0 && (e = t = n = 0 / 0), new C(e, t, n, r));
  }
  function k(e, t, n, r) {
    var i;
    return 1 == arguments.length
      ? ((i = e) instanceof o || (i = v(i)), i)
        ? new C((i = i.rgb()).r, i.g, i.b, i.opacity)
        : new C()
      : new C(e, t, n, null == r ? 1 : r);
  }
  function C(e, t, n, r) {
    ((this.r = +e), (this.g = +t), (this.b = +n), (this.opacity = +r));
  }
  function T() {
    return `#${I(this.r)}${I(this.g)}${I(this.b)}`;
  }
  function P() {
    let e = E(this.opacity);
    return `${1 === e ? "rgb(" : "rgba("}${_(this.r)}, ${_(this.g)}, ${_(this.b)}${1 === e ? ")" : `, ${e})`}`;
  }
  function E(e) {
    return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
  }
  function _(e) {
    return Math.max(0, Math.min(255, Math.round(e) || 0));
  }
  function I(e) {
    return ((e = _(e)) < 16 ? "0" : "") + e.toString(16);
  }
  function M(e, t, n, r) {
    return (
      r <= 0 ? (e = t = n = 0 / 0) : n <= 0 || n >= 1 ? (e = t = 0 / 0) : t <= 0 && (e = 0 / 0),
      new j(e, t, n, r)
    );
  }
  function A(e) {
    if (e instanceof j) return new j(e.h, e.s, e.l, e.opacity);
    if ((e instanceof o || (e = v(e)), !e)) return new j();
    if (e instanceof j) return e;
    var t = (e = e.rgb()).r / 255,
      n = e.g / 255,
      r = e.b / 255,
      i = Math.min(t, n, r),
      s = Math.max(t, n, r),
      a = 0 / 0,
      l = s - i,
      d = (s + i) / 2;
    return (
      l
        ? ((a = t === s ? (n - r) / l + (n < r) * 6 : n === s ? (r - t) / l + 2 : (t - n) / l + 4),
          (l /= d < 0.5 ? s + i : 2 - s - i),
          (a *= 60))
        : (l = d > 0 && d < 1 ? 0 : a),
      new j(a, l, d, e.opacity)
    );
  }
  function j(e, t, n, r) {
    ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
  }
  function O(e) {
    return (e = (e || 0) % 360) < 0 ? e + 360 : e;
  }
  function z(e) {
    return Math.max(0, Math.min(1, e || 0));
  }
  function L(e, t, n) {
    return (
      (e < 60
        ? t + ((n - t) * e) / 60
        : e < 180
          ? n
          : e < 240
            ? t + ((n - t) * (240 - e)) / 60
            : t) * 255
    );
  }
  (r(o, v, {
    copy(e) {
      return Object.assign(new this.constructor(), this, e);
    },
    displayable() {
      return this.rgb().displayable();
    },
    hex: b,
    formatHex: b,
    formatHex8: function () {
      return this.rgb().formatHex8();
    },
    formatHsl: function () {
      return A(this).formatHsl();
    },
    formatRgb: x,
    toString: x,
  }),
    r(
      C,
      k,
      i(o, {
        brighter(e) {
          return (
            (e = null == e ? s : Math.pow(s, e)),
            new C(this.r * e, this.g * e, this.b * e, this.opacity)
          );
        },
        darker(e) {
          return (
            (e = null == e ? 0.7 : Math.pow(0.7, e)),
            new C(this.r * e, this.g * e, this.b * e, this.opacity)
          );
        },
        rgb() {
          return this;
        },
        clamp() {
          return new C(_(this.r), _(this.g), _(this.b), E(this.opacity));
        },
        displayable() {
          return (
            -0.5 <= this.r &&
            this.r < 255.5 &&
            -0.5 <= this.g &&
            this.g < 255.5 &&
            -0.5 <= this.b &&
            this.b < 255.5 &&
            0 <= this.opacity &&
            this.opacity <= 1
          );
        },
        hex: T,
        formatHex: T,
        formatHex8: function () {
          return `#${I(this.r)}${I(this.g)}${I(this.b)}${I((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
        },
        formatRgb: P,
        toString: P,
      }),
    ),
    r(
      j,
      function (e, t, n, r) {
        return 1 == arguments.length ? A(e) : new j(e, t, n, null == r ? 1 : r);
      },
      i(o, {
        brighter(e) {
          return (
            (e = null == e ? s : Math.pow(s, e)),
            new j(this.h, this.s, this.l * e, this.opacity)
          );
        },
        darker(e) {
          return (
            (e = null == e ? 0.7 : Math.pow(0.7, e)),
            new j(this.h, this.s, this.l * e, this.opacity)
          );
        },
        rgb() {
          var e = (this.h % 360) + (this.h < 0) * 360,
            t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
            n = this.l,
            r = n + (n < 0.5 ? n : 1 - n) * t,
            i = 2 * n - r;
          return new C(
            L(e >= 240 ? e - 240 : e + 120, i, r),
            L(e, i, r),
            L(e < 120 ? e + 240 : e - 120, i, r),
            this.opacity,
          );
        },
        clamp() {
          return new j(O(this.h), z(this.s), z(this.l), E(this.opacity));
        },
        displayable() {
          return (
            ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
            0 <= this.l &&
            this.l <= 1 &&
            0 <= this.opacity &&
            this.opacity <= 1
          );
        },
        formatHsl() {
          let e = E(this.opacity);
          return `${1 === e ? "hsl(" : "hsla("}${O(this.h)}, ${100 * z(this.s)}%, ${100 * z(this.l)}%${1 === e ? ")" : `, ${e})`}`;
        },
      }),
    ));
};
export default factory;

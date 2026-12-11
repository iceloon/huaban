// Webpack 46166
const factory = (e, t, r) => {
  "use strict";
  function n(e, t, r) {
    ((e.prototype = t.prototype = r), (r.constructor = e));
  }
  function i(e, t) {
    var r = Object.create(e.prototype);
    for (var n in t) r[n] = t[n];
    return r;
  }
  function a() {}
  r.d(t, { Ay: () => x, Qh: () => A });
  var o = 1 / 0.7,
    l = "\\s*([+-]?\\d+)\\s*",
    u = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    c = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    s = /^#([0-9a-f]{3,8})$/,
    f = RegExp(`^rgb\\(${l},${l},${l}\\)$`),
    d = RegExp(`^rgb\\(${c},${c},${c}\\)$`),
    h = RegExp(`^rgba\\(${l},${l},${l},${u}\\)$`),
    p = RegExp(`^rgba\\(${c},${c},${c},${u}\\)$`),
    v = RegExp(`^hsl\\(${u},${c},${c}\\)$`),
    y = RegExp(`^hsla\\(${u},${c},${c},${u}\\)$`),
    g = {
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
  function m() {
    return this.rgb().formatHex();
  }
  function b() {
    return this.rgb().formatRgb();
  }
  function x(e) {
    var t, r;
    return (
      (e = (e + "").trim().toLowerCase()),
      (t = s.exec(e))
        ? ((r = t[1].length),
          (t = parseInt(t[1], 16)),
          6 === r
            ? w(t)
            : 3 === r
              ? new j(
                  ((t >> 8) & 15) | ((t >> 4) & 240),
                  ((t >> 4) & 15) | (240 & t),
                  ((15 & t) << 4) | (15 & t),
                  1,
                )
              : 8 === r
                ? O((t >> 24) & 255, (t >> 16) & 255, (t >> 8) & 255, (255 & t) / 255)
                : 4 === r
                  ? O(
                      ((t >> 12) & 15) | ((t >> 8) & 240),
                      ((t >> 8) & 15) | ((t >> 4) & 240),
                      ((t >> 4) & 15) | (240 & t),
                      (((15 & t) << 4) | (15 & t)) / 255,
                    )
                  : null)
        : (t = f.exec(e))
          ? new j(t[1], t[2], t[3], 1)
          : (t = d.exec(e))
            ? new j((255 * t[1]) / 100, (255 * t[2]) / 100, (255 * t[3]) / 100, 1)
            : (t = h.exec(e))
              ? O(t[1], t[2], t[3], t[4])
              : (t = p.exec(e))
                ? O((255 * t[1]) / 100, (255 * t[2]) / 100, (255 * t[3]) / 100, t[4])
                : (t = v.exec(e))
                  ? _(t[1], t[2] / 100, t[3] / 100, 1)
                  : (t = y.exec(e))
                    ? _(t[1], t[2] / 100, t[3] / 100, t[4])
                    : g.hasOwnProperty(e)
                      ? w(g[e])
                      : "transparent" === e
                        ? new j(0 / 0, 0 / 0, 0 / 0, 0)
                        : null
    );
  }
  function w(e) {
    return new j((e >> 16) & 255, (e >> 8) & 255, 255 & e, 1);
  }
  function O(e, t, r, n) {
    return (n <= 0 && (e = t = r = 0 / 0), new j(e, t, r, n));
  }
  function A(e, t, r, n) {
    var i;
    return 1 == arguments.length
      ? ((i = e) instanceof a || (i = x(i)), i)
        ? new j((i = i.rgb()).r, i.g, i.b, i.opacity)
        : new j()
      : new j(e, t, r, null == n ? 1 : n);
  }
  function j(e, t, r, n) {
    ((this.r = +e), (this.g = +t), (this.b = +r), (this.opacity = +n));
  }
  function E() {
    return `#${k(this.r)}${k(this.g)}${k(this.b)}`;
  }
  function M() {
    let e = S(this.opacity);
    return `${1 === e ? "rgb(" : "rgba("}${P(this.r)}, ${P(this.g)}, ${P(this.b)}${1 === e ? ")" : `, ${e})`}`;
  }
  function S(e) {
    return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
  }
  function P(e) {
    return Math.max(0, Math.min(255, Math.round(e) || 0));
  }
  function k(e) {
    return ((e = P(e)) < 16 ? "0" : "") + e.toString(16);
  }
  function _(e, t, r, n) {
    return (
      n <= 0 ? (e = t = r = 0 / 0) : r <= 0 || r >= 1 ? (e = t = 0 / 0) : t <= 0 && (e = 0 / 0),
      new C(e, t, r, n)
    );
  }
  function I(e) {
    if (e instanceof C) return new C(e.h, e.s, e.l, e.opacity);
    if ((e instanceof a || (e = x(e)), !e)) return new C();
    if (e instanceof C) return e;
    var t = (e = e.rgb()).r / 255,
      r = e.g / 255,
      n = e.b / 255,
      i = Math.min(t, r, n),
      o = Math.max(t, r, n),
      l = 0 / 0,
      u = o - i,
      c = (o + i) / 2;
    return (
      u
        ? ((l = t === o ? (r - n) / u + (r < n) * 6 : r === o ? (n - t) / u + 2 : (t - r) / u + 4),
          (u /= c < 0.5 ? o + i : 2 - o - i),
          (l *= 60))
        : (u = c > 0 && c < 1 ? 0 : l),
      new C(l, u, c, e.opacity)
    );
  }
  function C(e, t, r, n) {
    ((this.h = +e), (this.s = +t), (this.l = +r), (this.opacity = +n));
  }
  function D(e) {
    return (e = (e || 0) % 360) < 0 ? e + 360 : e;
  }
  function T(e) {
    return Math.max(0, Math.min(1, e || 0));
  }
  function z(e, t, r) {
    return (
      (e < 60
        ? t + ((r - t) * e) / 60
        : e < 180
          ? r
          : e < 240
            ? t + ((r - t) * (240 - e)) / 60
            : t) * 255
    );
  }
  (n(a, x, {
    copy(e) {
      return Object.assign(new this.constructor(), this, e);
    },
    displayable() {
      return this.rgb().displayable();
    },
    hex: m,
    formatHex: m,
    formatHex8: function () {
      return this.rgb().formatHex8();
    },
    formatHsl: function () {
      return I(this).formatHsl();
    },
    formatRgb: b,
    toString: b,
  }),
    n(
      j,
      A,
      i(a, {
        brighter(e) {
          return (
            (e = null == e ? o : Math.pow(o, e)),
            new j(this.r * e, this.g * e, this.b * e, this.opacity)
          );
        },
        darker(e) {
          return (
            (e = null == e ? 0.7 : Math.pow(0.7, e)),
            new j(this.r * e, this.g * e, this.b * e, this.opacity)
          );
        },
        rgb() {
          return this;
        },
        clamp() {
          return new j(P(this.r), P(this.g), P(this.b), S(this.opacity));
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
        hex: E,
        formatHex: E,
        formatHex8: function () {
          return `#${k(this.r)}${k(this.g)}${k(this.b)}${k((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
        },
        formatRgb: M,
        toString: M,
      }),
    ),
    n(
      C,
      function (e, t, r, n) {
        return 1 == arguments.length ? I(e) : new C(e, t, r, null == n ? 1 : n);
      },
      i(a, {
        brighter(e) {
          return (
            (e = null == e ? o : Math.pow(o, e)),
            new C(this.h, this.s, this.l * e, this.opacity)
          );
        },
        darker(e) {
          return (
            (e = null == e ? 0.7 : Math.pow(0.7, e)),
            new C(this.h, this.s, this.l * e, this.opacity)
          );
        },
        rgb() {
          var e = (this.h % 360) + (this.h < 0) * 360,
            t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
            r = this.l,
            n = r + (r < 0.5 ? r : 1 - r) * t,
            i = 2 * r - n;
          return new j(
            z(e >= 240 ? e - 240 : e + 120, i, n),
            z(e, i, n),
            z(e < 120 ? e + 240 : e - 120, i, n),
            this.opacity,
          );
        },
        clamp() {
          return new C(D(this.h), T(this.s), T(this.l), S(this.opacity));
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
          let e = S(this.opacity);
          return `${1 === e ? "hsl(" : "hsla("}${D(this.h)}, ${100 * T(this.s)}%, ${100 * T(this.l)}%${1 === e ? ")" : `, ${e})`}`;
        },
      }),
    ));
};
export default factory;

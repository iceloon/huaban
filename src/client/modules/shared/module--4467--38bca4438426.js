// Webpack 4467
const factory = (e, t, n) => {
  var r,
    i = (function () {
      var e = String.fromCharCode,
        t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
        n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",
        r = {};
      function i(e, t) {
        if (!r[e]) {
          r[e] = {};
          for (var n = 0; n < e.length; n++) r[e][e.charAt(n)] = n;
        }
        return r[e][t];
      }
      var o = {
        compressToBase64: function (e) {
          if (null == e) return "";
          var n = o._compress(e, 6, function (e) {
            return t.charAt(e);
          });
          switch (n.length % 4) {
            default:
            case 0:
              return n;
            case 1:
              return n + "===";
            case 2:
              return n + "==";
            case 3:
              return n + "=";
          }
        },
        decompressFromBase64: function (e) {
          return null == e
            ? ""
            : "" == e
              ? null
              : o._decompress(e.length, 32, function (n) {
                  return i(t, e.charAt(n));
                });
        },
        compressToUTF16: function (t) {
          return null == t
            ? ""
            : o._compress(t, 15, function (t) {
                return e(t + 32);
              }) + " ";
        },
        decompressFromUTF16: function (e) {
          return null == e
            ? ""
            : "" == e
              ? null
              : o._decompress(e.length, 16384, function (t) {
                  return e.charCodeAt(t) - 32;
                });
        },
        compressToUint8Array: function (e) {
          for (
            var t = o.compress(e), n = new Uint8Array(2 * t.length), r = 0, i = t.length;
            r < i;
            r++
          ) {
            var s = t.charCodeAt(r);
            ((n[2 * r] = s >>> 8), (n[2 * r + 1] = s % 256));
          }
          return n;
        },
        decompressFromUint8Array: function (t) {
          if (null == t) return o.decompress(t);
          for (var n = Array(t.length / 2), r = 0, i = n.length; r < i; r++)
            n[r] = 256 * t[2 * r] + t[2 * r + 1];
          var s = [];
          return (
            n.forEach(function (t) {
              s.push(e(t));
            }),
            o.decompress(s.join(""))
          );
        },
        compressToEncodedURIComponent: function (e) {
          return null == e
            ? ""
            : o._compress(e, 6, function (e) {
                return n.charAt(e);
              });
        },
        decompressFromEncodedURIComponent: function (e) {
          return null == e
            ? ""
            : "" == e
              ? null
              : ((e = e.replace(/ /g, "+")),
                o._decompress(e.length, 32, function (t) {
                  return i(n, e.charAt(t));
                }));
        },
        compress: function (t) {
          return o._compress(t, 16, function (t) {
            return e(t);
          });
        },
        _compress: function (e, t, n) {
          if (null == e) return "";
          var r,
            i,
            o,
            s = {},
            a = {},
            l = "",
            d = "",
            c = "",
            u = 2,
            h = 3,
            p = 2,
            f = [],
            g = 0,
            m = 0;
          for (o = 0; o < e.length; o += 1)
            if (
              ((l = e.charAt(o)),
              Object.prototype.hasOwnProperty.call(s, l) || ((s[l] = h++), (a[l] = !0)),
              (d = c + l),
              Object.prototype.hasOwnProperty.call(s, d))
            )
              c = d;
            else {
              if (Object.prototype.hasOwnProperty.call(a, c)) {
                if (256 > c.charCodeAt(0)) {
                  for (r = 0; r < p; r++)
                    ((g <<= 1), m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++);
                  for (i = c.charCodeAt(0), r = 0; r < 8; r++)
                    ((g = (g << 1) | (1 & i)),
                      m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                      (i >>= 1));
                } else {
                  for (r = 0, i = 1; r < p; r++)
                    ((g = (g << 1) | i),
                      m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                      (i = 0));
                  for (i = c.charCodeAt(0), r = 0; r < 16; r++)
                    ((g = (g << 1) | (1 & i)),
                      m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                      (i >>= 1));
                }
                (0 == --u && ((u = Math.pow(2, p)), p++), delete a[c]);
              } else
                for (i = s[c], r = 0; r < p; r++)
                  ((g = (g << 1) | (1 & i)),
                    m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                    (i >>= 1));
              (0 == --u && ((u = Math.pow(2, p)), p++), (s[d] = h++), (c = String(l)));
            }
          if ("" !== c) {
            if (Object.prototype.hasOwnProperty.call(a, c)) {
              if (256 > c.charCodeAt(0)) {
                for (r = 0; r < p; r++)
                  ((g <<= 1), m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++);
                for (i = c.charCodeAt(0), r = 0; r < 8; r++)
                  ((g = (g << 1) | (1 & i)),
                    m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                    (i >>= 1));
              } else {
                for (r = 0, i = 1; r < p; r++)
                  ((g = (g << 1) | i),
                    m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                    (i = 0));
                for (i = c.charCodeAt(0), r = 0; r < 16; r++)
                  ((g = (g << 1) | (1 & i)),
                    m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                    (i >>= 1));
              }
              (0 == --u && ((u = Math.pow(2, p)), p++), delete a[c]);
            } else
              for (i = s[c], r = 0; r < p; r++)
                ((g = (g << 1) | (1 & i)),
                  m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
                  (i >>= 1));
            0 == --u && ((u = Math.pow(2, p)), p++);
          }
          for (r = 0, i = 2; r < p; r++)
            ((g = (g << 1) | (1 & i)),
              m == t - 1 ? ((m = 0), f.push(n(g)), (g = 0)) : m++,
              (i >>= 1));
          for (;;) {
            if (((g <<= 1), m == t - 1)) {
              f.push(n(g));
              break;
            }
            m++;
          }
          return f.join("");
        },
        decompress: function (e) {
          return null == e
            ? ""
            : "" == e
              ? null
              : o._decompress(e.length, 32768, function (t) {
                  return e.charCodeAt(t);
                });
        },
        _decompress: function (t, n, r) {
          var i,
            o,
            s,
            a,
            l,
            d,
            c,
            u = [],
            h = 4,
            p = 4,
            f = 3,
            g = "",
            m = [],
            y = { val: r(0), position: n, index: 1 };
          for (i = 0; i < 3; i += 1) u[i] = i;
          for (s = 0, l = 4, d = 1; d != l; )
            ((a = y.val & y.position),
              (y.position >>= 1),
              0 == y.position && ((y.position = n), (y.val = r(y.index++))),
              (s |= (a > 0) * d),
              (d <<= 1));
          switch (s) {
            case 0:
              for (s = 0, l = 256, d = 1; d != l; )
                ((a = y.val & y.position),
                  (y.position >>= 1),
                  0 == y.position && ((y.position = n), (y.val = r(y.index++))),
                  (s |= (a > 0) * d),
                  (d <<= 1));
              c = e(s);
              break;
            case 1:
              for (s = 0, l = 65536, d = 1; d != l; )
                ((a = y.val & y.position),
                  (y.position >>= 1),
                  0 == y.position && ((y.position = n), (y.val = r(y.index++))),
                  (s |= (a > 0) * d),
                  (d <<= 1));
              c = e(s);
              break;
            case 2:
              return "";
          }
          for (u[3] = c, o = c, m.push(c); ; ) {
            if (y.index > t) return "";
            for (s = 0, l = Math.pow(2, f), d = 1; d != l; )
              ((a = y.val & y.position),
                (y.position >>= 1),
                0 == y.position && ((y.position = n), (y.val = r(y.index++))),
                (s |= (a > 0) * d),
                (d <<= 1));
            switch ((c = s)) {
              case 0:
                for (s = 0, l = 256, d = 1; d != l; )
                  ((a = y.val & y.position),
                    (y.position >>= 1),
                    0 == y.position && ((y.position = n), (y.val = r(y.index++))),
                    (s |= (a > 0) * d),
                    (d <<= 1));
                ((u[p++] = e(s)), (c = p - 1), h--);
                break;
              case 1:
                for (s = 0, l = 65536, d = 1; d != l; )
                  ((a = y.val & y.position),
                    (y.position >>= 1),
                    0 == y.position && ((y.position = n), (y.val = r(y.index++))),
                    (s |= (a > 0) * d),
                    (d <<= 1));
                ((u[p++] = e(s)), (c = p - 1), h--);
                break;
              case 2:
                return m.join("");
            }
            if ((0 == h && ((h = Math.pow(2, f)), f++), u[c])) g = u[c];
            else {
              if (c !== p) return null;
              g = o + o.charAt(0);
            }
            (m.push(g),
              (u[p++] = o + g.charAt(0)),
              h--,
              (o = g),
              0 == h && ((h = Math.pow(2, f)), f++));
          }
        },
      };
      return o;
    })();
  void 0 ===
    (r = function () {
      return i;
    }.call(t, n, t, e)) || (e.exports = r);
};
export default factory;

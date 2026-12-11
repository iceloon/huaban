// Webpack 44846
const factory = (e, t, r) => {
  let n, i, s;
  r.d(t, { w: () => D });
  var a = r(97650),
    o = Uint8Array,
    l = Uint16Array,
    c = Int32Array,
    h = new o([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0,
      0,
    ]),
    u = new o([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13,
      13, 0, 0,
    ]),
    p = new o([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    d = function (e, t) {
      for (var r = new l(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
      for (var i = new c(r[30]), n = 1; n < 30; ++n)
        for (var s = r[n]; s < r[n + 1]; ++s) i[s] = ((s - r[n]) << 5) | n;
      return { b: r, r: i };
    },
    m = d(h, 2),
    f = m.b,
    g = m.r;
  ((f[28] = 258), (g[258] = 28));
  var y = d(u, 0),
    v = y.b;
  y.r;
  for (var w = new l(32768), x = 0; x < 32768; ++x) {
    var T = ((43690 & x) >> 1) | ((21845 & x) << 1);
    ((T = ((61680 & (T = ((52428 & T) >> 2) | ((13107 & T) << 2))) >> 4) | ((3855 & T) << 4)),
      (w[x] = (((65280 & T) >> 8) | ((255 & T) << 8)) >> 1));
  }
  for (
    var b = function (e, t, r) {
        for (var n, i = e.length, s = 0, a = new l(t); s < i; ++s) e[s] && ++a[e[s] - 1];
        var o = new l(t);
        for (s = 1; s < t; ++s) o[s] = (o[s - 1] + a[s - 1]) << 1;
        if (r) {
          n = new l(1 << t);
          var c = 15 - t;
          for (s = 0; s < i; ++s)
            if (e[s])
              for (
                var h = (s << 4) | e[s],
                  u = t - e[s],
                  p = o[e[s] - 1]++ << u,
                  d = p | ((1 << u) - 1);
                p <= d;
                ++p
              )
                n[w[p] >> c] = h;
        } else
          for (n = new l(i), s = 0; s < i; ++s) e[s] && (n[s] = w[o[e[s] - 1]++] >> (15 - e[s]));
        return n;
      },
      A = new o(288),
      x = 0;
    x < 144;
    ++x
  )
    A[x] = 8;
  for (var x = 144; x < 256; ++x) A[x] = 9;
  for (var x = 256; x < 280; ++x) A[x] = 7;
  for (var x = 280; x < 288; ++x) A[x] = 8;
  for (var I = new o(32), x = 0; x < 32; ++x) I[x] = 5;
  var P = b(A, 9, 1),
    E = b(I, 5, 1),
    M = function (e) {
      for (var t = e[0], r = 1; r < e.length; ++r) e[r] > t && (t = e[r]);
      return t;
    },
    S = function (e, t, r) {
      var n = (t / 8) | 0;
      return ((e[n] | (e[n + 1] << 8)) >> (7 & t)) & r;
    },
    _ = function (e, t) {
      var r = (t / 8) | 0;
      return (e[r] | (e[r + 1] << 8) | (e[r + 2] << 16)) >> (7 & t);
    },
    R = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      "no callback",
      "invalid UTF-8 data",
      "extra field too long",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data",
    ],
    k = function (e, t, r) {
      var n = Error(t || R[e]);
      if (((n.code = e), Error.captureStackTrace && Error.captureStackTrace(n, k), !r)) throw n;
      return n;
    },
    N = function (e, t, r, n) {
      var i,
        s,
        a,
        l = e.length,
        c = n ? n.length : 0;
      if (!l || (t.f && !t.l)) return r || new o(0);
      var d = !r,
        m = d || 2 != t.i,
        g = t.i;
      d && (r = new o(3 * l));
      var y = function (e) {
          var t = r.length;
          if (e > t) {
            var n = new o(Math.max(2 * t, e));
            (n.set(r), (r = n));
          }
        },
        w = t.f || 0,
        x = t.p || 0,
        T = t.b || 0,
        A = t.l,
        I = t.d,
        R = t.m,
        N = t.n,
        L = 8 * l;
      do {
        if (!A) {
          w = S(e, x, 1);
          var O = S(e, x + 1, 3);
          if (((x += 3), O))
            if (1 == O) ((A = P), (I = E), (R = 9), (N = 5));
            else if (2 == O) {
              var F = S(e, x, 31) + 257,
                C = S(e, x + 10, 15) + 4,
                D = F + S(e, x + 5, 31) + 1;
              x += 14;
              for (var H = new o(D), z = new o(19), U = 0; U < C; ++U) z[p[U]] = S(e, x + 3 * U, 7);
              x += 3 * C;
              for (var j = M(z), B = (1 << j) - 1, X = b(z, j, 1), U = 0; U < D; ) {
                var G = X[S(e, x, B)];
                x += 15 & G;
                var q = G >> 4;
                if (q < 16) H[U++] = q;
                else {
                  var V = 0,
                    Y = 0;
                  for (
                    16 == q
                      ? ((Y = 3 + S(e, x, 3)), (x += 2), (V = H[U - 1]))
                      : 17 == q
                        ? ((Y = 3 + S(e, x, 7)), (x += 3))
                        : 18 == q && ((Y = 11 + S(e, x, 127)), (x += 7));
                    Y--;

                  )
                    H[U++] = V;
                }
              }
              var K = H.subarray(0, F),
                Z = H.subarray(F);
              ((R = M(K)), (N = M(Z)), (A = b(K, R, 1)), (I = b(Z, N, 1)));
            } else k(1);
          else {
            var q = (((x + 7) / 8) | 0) + 4,
              W = e[q - 4] | (e[q - 3] << 8),
              Q = q + W;
            if (Q > l) {
              g && k(0);
              break;
            }
            (m && y(T + W),
              r.set(e.subarray(q, Q), T),
              (t.b = T += W),
              (t.p = x = 8 * Q),
              (t.f = w));
            continue;
          }
          if (x > L) {
            g && k(0);
            break;
          }
        }
        m && y(T + 131072);
        for (var $ = (1 << R) - 1, J = (1 << N) - 1, ee = x; ; ee = x) {
          var V = A[_(e, x) & $],
            et = V >> 4;
          if ((x += 15 & V) > L) {
            g && k(0);
            break;
          }
          if ((V || k(2), et < 256)) r[T++] = et;
          else if (256 == et) {
            ((ee = x), (A = null));
            break;
          } else {
            var er = et - 254;
            if (et > 264) {
              var U = et - 257,
                en = h[U];
              ((er = S(e, x, (1 << en) - 1) + f[U]), (x += en));
            }
            var ei = I[_(e, x) & J],
              es = ei >> 4;
            (ei || k(3), (x += 15 & ei));
            var Z = v[es];
            if (es > 3) {
              var en = u[es];
              ((Z += _(e, x) & ((1 << en) - 1)), (x += en));
            }
            if (x > L) {
              g && k(0);
              break;
            }
            m && y(T + 131072);
            var ea = T + er;
            if (T < Z) {
              var eo = c - Z,
                el = Math.min(Z, ea);
              for (eo + T < 0 && k(3); T < el; ++T) r[T] = n[eo + T];
            }
            for (; T < ea; ++T) r[T] = r[T - Z];
          }
        }
        ((t.l = A),
          (t.p = ee),
          (t.b = T),
          (t.f = w),
          A && ((w = 1), (t.m = R), (t.d = I), (t.n = N)));
      } while (!w);
      return T != r.length && d
        ? ((i = r),
          (s = 0) < 0 && (s = 0),
          (null == (a = T) || a > i.length) && (a = i.length),
          new o(i.subarray(s, a)))
        : r.subarray(0, T);
    },
    L = new o(0),
    O = "u" > typeof TextDecoder && new TextDecoder();
  try {
    O.decode(L, { stream: !0 });
  } catch (e) {}
  function F(e, t, r) {
    let n = r.length - e - 1;
    if (t >= r[n]) return n - 1;
    if (t <= r[e]) return e;
    let i = e,
      s = n,
      a = Math.floor((i + s) / 2);
    for (; t < r[a] || t >= r[a + 1]; )
      (t < r[a] ? (s = a) : (i = a), (a = Math.floor((i + s) / 2)));
    return a;
  }
  "function" == typeof queueMicrotask && queueMicrotask;
  class C extends a.Ipv {
    constructor(e, t, r, n, i) {
      super();
      let s = t ? t.length - 1 : 0,
        o = r ? r.length : 0;
      ((this.degree = e),
        (this.knots = t),
        (this.controlPoints = []),
        (this.startKnot = n || 0),
        (this.endKnot = i || s));
      for (let e = 0; e < o; ++e) {
        let t = r[e];
        this.controlPoints[e] = new a.IUQ(t.x, t.y, t.z, t.w);
      }
    }
    getPoint(e, t = new a.Pq0()) {
      let r =
          this.knots[this.startKnot] + e * (this.knots[this.endKnot] - this.knots[this.startKnot]),
        n = (function (e, t, r, n) {
          let i = F(e, n, t),
            s = (function (e, t, r, n) {
              let i = [],
                s = [],
                a = [];
              i[0] = 1;
              for (let o = 1; o <= r; ++o) {
                ((s[o] = t - n[e + 1 - o]), (a[o] = n[e + o] - t));
                let r = 0;
                for (let e = 0; e < o; ++e) {
                  let t = a[e + 1],
                    n = s[o - e],
                    l = i[e] / (t + n);
                  ((i[e] = r + t * l), (r = n * l));
                }
                i[o] = r;
              }
              return i;
            })(i, n, e, t),
            o = new a.IUQ(0, 0, 0, 0);
          for (let t = 0; t <= e; ++t) {
            let n = r[i - e + t],
              a = s[t],
              l = n.w * a;
            ((o.x += n.x * l), (o.y += n.y * l), (o.z += n.z * l), (o.w += n.w * a));
          }
          return o;
        })(this.degree, this.knots, this.controlPoints, r);
      return (1 !== n.w && n.divideScalar(n.w), t.set(n.x, n.y, n.z));
    }
    getTangent(e, t = new a.Pq0()) {
      var r, n;
      let i = this.knots[0] + e * (this.knots[this.knots.length - 1] - this.knots[0]),
        s =
          ((r = this.degree),
          (n = this.knots),
          (function (e) {
            let t = e.length,
              r = [],
              n = [];
            for (let i = 0; i < t; ++i) {
              let t = e[i];
              ((r[i] = new a.Pq0(t.x, t.y, t.z)), (n[i] = t.w));
            }
            let i = [];
            for (let e = 0; e < t; ++e) {
              let t = r[e].clone();
              for (let r = 1; r <= e; ++r)
                t.sub(
                  i[e - r].clone().multiplyScalar(
                    (function (e, t) {
                      let r = 1;
                      for (let t = 2; t <= e; ++t) r *= t;
                      let n = 1;
                      for (let e = 2; e <= t; ++e) n *= e;
                      for (let r = 2; r <= e - t; ++r) n *= r;
                      return r / n;
                    })(e, r) * n[r],
                  ),
                );
              i[e] = t.divideScalar(n[0]);
            }
            return i;
          })(
            (function (e, t, r, n) {
              let i = 1 < e ? 1 : e,
                s = [],
                o = F(e, n, t),
                l = (function (e, t, r, n, i) {
                  let s = [];
                  for (let e = 0; e <= r; ++e) s[e] = 0;
                  let a = [];
                  for (let e = 0; e <= n; ++e) a[e] = s.slice(0);
                  let o = [];
                  for (let e = 0; e <= r; ++e) o[e] = s.slice(0);
                  o[0][0] = 1;
                  let l = s.slice(0),
                    c = s.slice(0);
                  for (let n = 1; n <= r; ++n) {
                    ((l[n] = t - i[e + 1 - n]), (c[n] = i[e + n] - t));
                    let r = 0;
                    for (let e = 0; e < n; ++e) {
                      let t = c[e + 1],
                        i = l[n - e];
                      o[n][e] = t + i;
                      let s = o[e][n - 1] / o[n][e];
                      ((o[e][n] = r + t * s), (r = i * s));
                    }
                    o[n][n] = r;
                  }
                  for (let e = 0; e <= r; ++e) a[0][e] = o[e][r];
                  for (let e = 0; e <= r; ++e) {
                    let t = 0,
                      i = 1,
                      l = [];
                    for (let e = 0; e <= r; ++e) l[e] = s.slice(0);
                    l[0][0] = 1;
                    for (let s = 1; s <= n; ++s) {
                      let n = 0,
                        c = e - s,
                        h = r - s;
                      e >= s && ((l[i][0] = l[t][0] / o[h + 1][c]), (n = l[i][0] * o[c][h]));
                      let u = c >= -1 ? 1 : -c,
                        p = e - 1 <= h ? s - 1 : r - e;
                      for (let e = u; e <= p; ++e)
                        ((l[i][e] = (l[t][e] - l[t][e - 1]) / o[h + 1][c + e]),
                          (n += l[i][e] * o[c + e][h]));
                      (e <= h && ((l[i][s] = -l[t][s - 1] / o[h + 1][e]), (n += l[i][s] * o[e][h])),
                        (a[s][e] = n));
                      let d = t;
                      ((t = i), (i = d));
                    }
                  }
                  let h = r;
                  for (let e = 1; e <= n; ++e) {
                    for (let t = 0; t <= r; ++t) a[e][t] *= h;
                    h *= r - e;
                  }
                  return a;
                })(o, n, e, i, t),
                c = [];
              for (let e = 0; e < r.length; ++e) {
                let t = r[e].clone(),
                  n = t.w;
                ((t.x *= n), (t.y *= n), (t.z *= n), (c[e] = t));
              }
              for (let t = 0; t <= i; ++t) {
                let r = c[o - e].clone().multiplyScalar(l[t][0]);
                for (let n = 1; n <= e; ++n) r.add(c[o - e + n].clone().multiplyScalar(l[t][n]));
                s[t] = r;
              }
              for (let e = i + 1; e <= 2; ++e) s[e] = new a.IUQ(0, 0, 0);
              return s;
            })(r, n, this.controlPoints, i),
          ));
      return (t.copy(s[1]).normalize(), t);
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.degree = this.degree),
        (e.knots = [...this.knots]),
        (e.controlPoints = this.controlPoints.map((e) => e.toArray())),
        (e.startKnot = this.startKnot),
        (e.endKnot = this.endKnot),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        (this.degree = e.degree),
        (this.knots = [...e.knots]),
        (this.controlPoints = e.controlPoints.map((e) => new a.IUQ(e[0], e[1], e[2], e[3]))),
        (this.startKnot = e.startKnot),
        (this.endKnot = e.endKnot),
        this
      );
    }
  }
  class D extends a.aHM {
    constructor(e) {
      super(e);
    }
    load(e, t, r, n) {
      let i = this,
        s = "" === i.path ? a.r6x.extractUrlBase(e) : i.path,
        o = new a.Y9S(this.manager);
      (o.setPath(i.path),
        o.setResponseType("arraybuffer"),
        o.setRequestHeader(i.requestHeader),
        o.setWithCredentials(i.withCredentials),
        o.load(
          e,
          function (r) {
            try {
              t(i.parse(r, s));
            } catch (t) {
              (n ? n(t) : console.error(t), i.manager.itemError(e));
            }
          },
          r,
          n,
        ));
    }
    parse(e, t) {
      var r;
      let i;
      if (
        ((i = "Kaydara FBX Binary  \0"), (r = e).byteLength >= i.length && i === ee(r, 0, i.length))
      )
        n = new B().parse(e);
      else {
        let t = ee(e);
        if (
          !(function (e) {
            let t = [
                "K",
                "a",
                "y",
                "d",
                "a",
                "r",
                "a",
                "\\",
                "F",
                "B",
                "X",
                "\\",
                "B",
                "i",
                "n",
                "a",
                "r",
                "y",
                "\\",
                "\\",
              ],
              r = 0;
            for (let n = 0; n < t.length; ++n)
              if (
                (function () {
                  let t = e[0];
                  return ((e = e.slice(r + 1)), r++, t);
                })() === t[n]
              )
                return !1;
            return !0;
          })(t)
        )
          throw Error("THREE.FBXLoader: Unknown format.");
        if (7e3 > q(t))
          throw Error("THREE.FBXLoader: FBX version not supported, FileVersion: " + q(t));
        n = new j().parse(t);
      }
      return new H(
        new a.Tap(this.manager).setPath(this.resourcePath || t).setCrossOrigin(this.crossOrigin),
        this.manager,
      ).parse(n);
    }
  }
  class H {
    constructor(e, t) {
      ((this.textureLoader = e), (this.manager = t));
    }
    parse() {
      i = this.parseConnections();
      let e = this.parseImages(),
        t = this.parseTextures(e),
        r = this.parseMaterials(t),
        n = this.parseDeformers(),
        a = new z().parse(n);
      return (this.parseScene(n, a, r), s);
    }
    parseConnections() {
      let e = new Map();
      return (
        "Connections" in n &&
          n.Connections.connections.forEach(function (t) {
            let r = t[0],
              n = t[1],
              i = t[2];
            (e.has(r) || e.set(r, { parents: [], children: [] }),
              e.get(r).parents.push({ ID: n, relationship: i }),
              e.has(n) || e.set(n, { parents: [], children: [] }),
              e.get(n).children.push({ ID: r, relationship: i }));
          }),
        e
      );
    }
    parseImages() {
      let e = {},
        t = {};
      if ("Video" in n.Objects) {
        let r = n.Objects.Video;
        for (let n in r) {
          let i = r[n];
          if (((e[parseInt(n)] = i.RelativeFilename || i.Filename), "Content" in i)) {
            let e = i.Content instanceof ArrayBuffer && i.Content.byteLength > 0,
              s = "string" == typeof i.Content && "" !== i.Content;
            if (e || s) {
              let e = this.parseImage(r[n]);
              t[i.RelativeFilename || i.Filename] = e;
            }
          }
        }
      }
      for (let r in e) {
        let n = e[r];
        void 0 !== t[n] ? (e[r] = t[n]) : (e[r] = e[r].split("\\").pop());
      }
      return e;
    }
    parseImage(e) {
      let t,
        r = e.Content,
        n = e.RelativeFilename || e.Filename,
        i = n.slice(n.lastIndexOf(".") + 1).toLowerCase();
      switch (i) {
        case "bmp":
          t = "image/bmp";
          break;
        case "jpg":
        case "jpeg":
          t = "image/jpeg";
          break;
        case "png":
          t = "image/png";
          break;
        case "tif":
          t = "image/tiff";
          break;
        case "tga":
          (null === this.manager.getHandler(".tga") &&
            console.warn("FBXLoader: TGA loader not found, skipping ", n),
            (t = "image/tga"));
          break;
        case "webp":
          t = "image/webp";
          break;
        default:
          console.warn('FBXLoader: Image type "' + i + '" is not supported.');
          return;
      }
      if ("string" == typeof r) return "data:" + t + ";base64," + r;
      {
        let e = new Uint8Array(r);
        return window.URL.createObjectURL(new Blob([e], { type: t }));
      }
    }
    parseTextures(e) {
      let t = new Map();
      if ("Texture" in n.Objects) {
        let r = n.Objects.Texture;
        for (let n in r) {
          let i = this.parseTexture(r[n], e);
          t.set(parseInt(n), i);
        }
      }
      return t;
    }
    parseTexture(e, t) {
      let r = this.loadTexture(e, t);
      ((r.ID = e.id), (r.name = e.attrName));
      let n = e.WrapModeU,
        i = e.WrapModeV,
        s = void 0 !== n ? n.value : 0,
        o = void 0 !== i ? i.value : 0;
      if (
        ((r.wrapS = 0 === s ? a.GJx : a.ghU), (r.wrapT = 0 === o ? a.GJx : a.ghU), "Scaling" in e)
      ) {
        let t = e.Scaling.value;
        ((r.repeat.x = t[0]), (r.repeat.y = t[1]));
      }
      if ("Translation" in e) {
        let t = e.Translation.value;
        ((r.offset.x = t[0]), (r.offset.y = t[1]));
      }
      return r;
    }
    loadTexture(e, t) {
      let r,
        n = e.FileName.split(".").pop().toLowerCase(),
        s = this.manager.getHandler(`.${n}`);
      null === s && (s = this.textureLoader);
      let o = s.path;
      o || s.setPath(this.textureLoader.path);
      let l = i.get(e.id).children;
      if (
        (void 0 !== l &&
          l.length > 0 &&
          void 0 !== t[l[0].ID] &&
          (0 === (r = t[l[0].ID]).indexOf("blob:") || 0 === r.indexOf("data:")) &&
          s.setPath(void 0),
        void 0 === r)
      )
        return (
          console.warn("FBXLoader: Undefined filename, creating placeholder texture."),
          new a.gPd()
        );
      let c = s.load(r);
      return (s.setPath(o), c);
    }
    parseMaterials(e) {
      let t = new Map();
      if ("Material" in n.Objects) {
        let r = n.Objects.Material;
        for (let n in r) {
          let i = this.parseMaterial(r[n], e);
          null !== i && t.set(parseInt(n), i);
        }
      }
      return t;
    }
    parseMaterial(e, t) {
      let r,
        n = e.id,
        s = e.attrName,
        o = e.ShadingModel;
      if (("object" == typeof o && (o = o.value), !i.has(n))) return null;
      let l = this.parseParameters(e, t, n);
      switch (o.toLowerCase()) {
        case "phong":
          r = new a.tXL();
          break;
        case "lambert":
          r = new a.G_z();
          break;
        default:
          (console.warn(
            'THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',
            o,
          ),
            (r = new a.tXL()));
      }
      return (r.setValues(l), (r.name = s), r);
    }
    parseParameters(e, t, r) {
      let n = {};
      (e.BumpFactor && (n.bumpScale = e.BumpFactor.value),
        e.Diffuse
          ? (n.color = a.ppV.colorSpaceToWorking(new a.Q1f().fromArray(e.Diffuse.value), a.er$))
          : e.DiffuseColor &&
            ("Color" === e.DiffuseColor.type || "ColorRGB" === e.DiffuseColor.type) &&
            (n.color = a.ppV.colorSpaceToWorking(
              new a.Q1f().fromArray(e.DiffuseColor.value),
              a.er$,
            )),
        e.DisplacementFactor && (n.displacementScale = e.DisplacementFactor.value),
        e.Emissive
          ? (n.emissive = a.ppV.colorSpaceToWorking(new a.Q1f().fromArray(e.Emissive.value), a.er$))
          : e.EmissiveColor &&
            ("Color" === e.EmissiveColor.type || "ColorRGB" === e.EmissiveColor.type) &&
            (n.emissive = a.ppV.colorSpaceToWorking(
              new a.Q1f().fromArray(e.EmissiveColor.value),
              a.er$,
            )),
        e.EmissiveFactor && (n.emissiveIntensity = parseFloat(e.EmissiveFactor.value)),
        (n.opacity = 1 - (e.TransparencyFactor ? parseFloat(e.TransparencyFactor.value) : 0)),
        (1 === n.opacity || 0 === n.opacity) &&
          ((n.opacity = e.Opacity ? parseFloat(e.Opacity.value) : null),
          null === n.opacity && (n.opacity = 1)),
        n.opacity < 1 && (n.transparent = !0),
        e.ReflectionFactor && (n.reflectivity = e.ReflectionFactor.value),
        e.Shininess && (n.shininess = e.Shininess.value),
        e.Specular
          ? (n.specular = a.ppV.colorSpaceToWorking(new a.Q1f().fromArray(e.Specular.value), a.er$))
          : e.SpecularColor &&
            "Color" === e.SpecularColor.type &&
            (n.specular = a.ppV.colorSpaceToWorking(
              new a.Q1f().fromArray(e.SpecularColor.value),
              a.er$,
            )));
      let s = this;
      return (
        i.get(r).children.forEach(function (e) {
          let r = e.relationship;
          switch (r) {
            case "Bump":
              n.bumpMap = s.getTexture(t, e.ID);
              break;
            case "Maya|TEX_ao_map":
              n.aoMap = s.getTexture(t, e.ID);
              break;
            case "DiffuseColor":
            case "Maya|TEX_color_map":
              ((n.map = s.getTexture(t, e.ID)), void 0 !== n.map && (n.map.colorSpace = a.er$));
              break;
            case "DisplacementColor":
              n.displacementMap = s.getTexture(t, e.ID);
              break;
            case "EmissiveColor":
              ((n.emissiveMap = s.getTexture(t, e.ID)),
                void 0 !== n.emissiveMap && (n.emissiveMap.colorSpace = a.er$));
              break;
            case "NormalMap":
            case "Maya|TEX_normal_map":
              n.normalMap = s.getTexture(t, e.ID);
              break;
            case "ReflectionColor":
              ((n.envMap = s.getTexture(t, e.ID)),
                void 0 !== n.envMap && ((n.envMap.mapping = a.wfO), (n.envMap.colorSpace = a.er$)));
              break;
            case "SpecularColor":
              ((n.specularMap = s.getTexture(t, e.ID)),
                void 0 !== n.specularMap && (n.specularMap.colorSpace = a.er$));
              break;
            case "TransparentColor":
            case "TransparencyFactor":
              ((n.alphaMap = s.getTexture(t, e.ID)), (n.transparent = !0));
              break;
            default:
              console.warn(
                "THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",
                r,
              );
          }
        }),
        n
      );
    }
    getTexture(e, t) {
      return (
        "LayeredTexture" in n.Objects &&
          t in n.Objects.LayeredTexture &&
          (console.warn(
            "THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer.",
          ),
          (t = i.get(t).children[0].ID)),
        e.get(t)
      );
    }
    parseDeformers() {
      let e = {},
        t = {};
      if ("Deformer" in n.Objects) {
        let r = n.Objects.Deformer;
        for (let n in r) {
          let s = r[n],
            a = i.get(parseInt(n));
          if ("Skin" === s.attrType) {
            let t = this.parseSkeleton(a, r);
            ((t.ID = n),
              a.parents.length > 1 &&
                console.warn(
                  "THREE.FBXLoader: skeleton attached to more than one geometry is not supported.",
                ),
              (t.geometryID = a.parents[0].ID),
              (e[n] = t));
          } else if ("BlendShape" === s.attrType) {
            let e = { id: n };
            ((e.rawTargets = this.parseMorphTargets(a, r)),
              (e.id = n),
              a.parents.length > 1 &&
                console.warn(
                  "THREE.FBXLoader: morph target attached to more than one geometry is not supported.",
                ),
              (t[n] = e));
          }
        }
      }
      return { skeletons: e, morphTargets: t };
    }
    parseSkeleton(e, t) {
      let r = [];
      return (
        e.children.forEach(function (e) {
          let n = t[e.ID];
          if ("Cluster" !== n.attrType) return;
          let i = {
            ID: e.ID,
            indices: [],
            weights: [],
            transformLink: new a.kn4().fromArray(n.TransformLink.a),
          };
          ("Indexes" in n && ((i.indices = n.Indexes.a), (i.weights = n.Weights.a)), r.push(i));
        }),
        { rawBones: r, bones: [] }
      );
    }
    parseMorphTargets(e, t) {
      let r = [];
      for (let n = 0; n < e.children.length; n++) {
        let s = e.children[n],
          a = t[s.ID],
          o = {
            name: a.attrName,
            initialWeight: a.DeformPercent,
            id: a.id,
            fullWeights: a.FullWeights.a,
          };
        if ("BlendShapeChannel" !== a.attrType) return;
        ((o.geoID = i.get(parseInt(s.ID)).children.filter(function (e) {
          return void 0 === e.relationship;
        })[0].ID),
          r.push(o));
      }
      return r;
    }
    parseScene(e, t, r) {
      s = new a.YJl();
      let o = this.parseModels(e.skeletons, t, r),
        l = n.Objects.Model,
        c = this;
      (o.forEach(function (e) {
        let t = l[e.ID];
        (c.setLookAtProperties(e, t),
          i.get(e.ID).parents.forEach(function (t) {
            let r = o.get(t.ID);
            void 0 !== r && r.add(e);
          }),
          null === e.parent && s.add(e));
      }),
        this.addGlobalSceneSettings(),
        s.traverse(function (e) {
          if (e.userData.transformData) {
            e.parent &&
              ((e.userData.transformData.parentMatrix = e.parent.matrix),
              (e.userData.transformData.parentMatrixWorld = e.parent.matrixWorld));
            let t = Q(e.userData.transformData);
            (e.applyMatrix4(t), e.updateWorldMatrix());
          }
        }));
      let h = this.parsePoseNodes(),
        u = new Set();
      for (let t in e.skeletons)
        e.skeletons[t].rawBones.forEach(function (r, n) {
          let i = e.skeletons[t].bones[n];
          i && u.add(i.ID);
        });
      let p = new a.kn4();
      (s.traverse(function (e) {
        if (e.isBone && void 0 !== e.ID && !u.has(e.ID)) {
          let t = h[e.ID];
          void 0 !== t &&
            (e.parent ? (p.copy(e.parent.matrixWorld).invert(), p.multiply(t)) : p.copy(t),
            p.decompose(e.position, e.quaternion, e.scale),
            e.updateMatrix(),
            e.matrixWorld.copy(t));
        }
      }),
        this.bindSkeleton(e.skeletons, t, o));
      let d = new U().parse();
      (1 === s.children.length &&
        s.children[0].isGroup &&
        ((s.children[0].animations = d), (s = s.children[0])),
        (s.animations = d),
        "GlobalSettings" in n &&
          "UpAxis" in n.GlobalSettings &&
          2 === n.GlobalSettings.UpAxis.value &&
          (console.warn(
            "THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted.",
          ),
          s.rotation.set(-Math.PI / 2, 0, 0)));
    }
    parseModels(e, t, r) {
      let s = new Map(),
        o = n.Objects.Model;
      for (let n in o) {
        let l = parseInt(n),
          c = o[n],
          h = i.get(l),
          u = this.buildSkeleton(h, e, l, c.attrName);
        if (!u) {
          switch (c.attrType) {
            case "Camera":
              u = this.createCamera(h);
              break;
            case "Light":
              u = this.createLight(h);
              break;
            case "Mesh":
              u = this.createMesh(h, t, r);
              break;
            case "NurbsCurve":
              u = this.createCurve(h, t);
              break;
            case "LimbNode":
            case "Root":
              u = new a.$Kf();
              break;
            default:
              u = new a.YJl();
          }
          ((u.name = c.attrName ? a.Nwf.sanitizeNodeName(c.attrName) : ""),
            (u.userData.originalName = c.attrName),
            (u.ID = l));
        }
        (this.getTransformData(u, c), s.set(l, u));
      }
      return s;
    }
    buildSkeleton(e, t, r, n) {
      let i = null;
      return (
        e.parents.forEach(function (e) {
          for (let s in t) {
            let o = t[s];
            o.rawBones.forEach(function (t, s) {
              if (t.ID === e.ID) {
                let e = i;
                ((i = new a.$Kf()).matrixWorld.copy(t.transformLink),
                  (i.name = n ? a.Nwf.sanitizeNodeName(n) : ""),
                  (i.userData.originalName = n),
                  (i.ID = r),
                  (o.bones[s] = i),
                  null !== e && i.add(e));
              }
            });
          }
        }),
        i
      );
    }
    createCamera(e) {
      let t, r;
      if (
        (e.children.forEach(function (e) {
          let t = n.Objects.NodeAttribute[e.ID];
          void 0 !== t && (r = t);
        }),
        void 0 === r)
      )
        t = new a.B69();
      else {
        let e = 0;
        void 0 !== r.CameraProjectionType && 1 === r.CameraProjectionType.value && (e = 1);
        let n = 1;
        void 0 !== r.NearPlane && (n = r.NearPlane.value / 1e3);
        let i = 1e3;
        void 0 !== r.FarPlane && (i = r.FarPlane.value / 1e3);
        let s = window.innerWidth,
          o = window.innerHeight;
        void 0 !== r.AspectWidth &&
          void 0 !== r.AspectHeight &&
          ((s = r.AspectWidth.value), (o = r.AspectHeight.value));
        let l = s / o,
          c = 45;
        void 0 !== r.FieldOfView && (c = r.FieldOfView.value);
        let h = r.FocalLength ? r.FocalLength.value : null;
        switch (e) {
          case 0:
            ((t = new a.ubm(c, l, n, i)), null !== h && t.setFocalLength(h));
            break;
          case 1:
            (console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),
              (t = new a.B69()));
            break;
          default:
            (console.warn("THREE.FBXLoader: Unknown camera type " + e + "."), (t = new a.B69()));
        }
      }
      return t;
    }
    createLight(e) {
      let t, r;
      if (
        (e.children.forEach(function (e) {
          let t = n.Objects.NodeAttribute[e.ID];
          void 0 !== t && (r = t);
        }),
        void 0 === r)
      )
        t = new a.B69();
      else {
        let e;
        e = void 0 === r.LightType ? 0 : r.LightType.value;
        let n = 0xffffff;
        void 0 !== r.Color &&
          (n = a.ppV.colorSpaceToWorking(new a.Q1f().fromArray(r.Color.value), a.er$));
        let i = void 0 === r.Intensity ? 1 : r.Intensity.value / 100;
        void 0 !== r.CastLightOnObject && 0 === r.CastLightOnObject.value && (i = 0);
        let s = 0;
        switch (
          (void 0 !== r.FarAttenuationEnd &&
            (s =
              void 0 !== r.EnableFarAttenuation && 0 === r.EnableFarAttenuation.value
                ? 0
                : r.FarAttenuationEnd.value),
          e)
        ) {
          case 0:
            t = new a.HiM(n, i, s, 1);
            break;
          case 1:
            t = new a.ZyN(n, i);
            break;
          case 2:
            let o = Math.PI / 3,
              l = 0;
            (void 0 !== r.OuterAngle
              ? ((o = a.cj9.degToRad(r.OuterAngle.value)),
                void 0 !== r.InnerAngle &&
                  (l = Math.max(0, (l = 1 - r.InnerAngle.value / r.OuterAngle.value))))
              : void 0 !== r.InnerAngle && (o = a.cj9.degToRad(r.InnerAngle.value)),
              (t = new a.nCl(n, i, s, o, l, 1)));
            break;
          default:
            (console.warn(
              "THREE.FBXLoader: Unknown light type " +
                r.LightType.value +
                ", defaulting to a PointLight.",
            ),
              (t = new a.HiM(n, i)));
        }
        void 0 !== r.CastShadows && 1 === r.CastShadows.value && (t.castShadow = !0);
      }
      return t;
    }
    createMesh(e, t, r) {
      let n,
        i = null,
        s = null,
        o = [];
      if (
        (e.children.forEach(function (e) {
          (t.has(e.ID) && (i = t.get(e.ID)), r.has(e.ID) && o.push(r.get(e.ID)));
        }),
        o.length > 1
          ? (s = o)
          : o.length > 0
            ? (s = o[0])
            : ((s = new a.tXL({ name: a.aHM.DEFAULT_MATERIAL_NAME, color: 0xcccccc })), o.push(s)),
        "color" in i.attributes &&
          o.forEach(function (e) {
            e.vertexColors = !0;
          }),
        i.groups.length > 0)
      ) {
        let e = !1;
        for (let t = 0, r = i.groups.length; t < r; t++) {
          let r = i.groups[t];
          (r.materialIndex < 0 || r.materialIndex >= o.length) &&
            ((r.materialIndex = o.length), (e = !0));
        }
        if (e) {
          let e = new a.tXL();
          o.push(e);
        }
      }
      return (
        i.FBX_Deformer ? (n = new a.I46(i, s)).normalizeSkinWeights() : (n = new a.eaF(i, s)),
        n
      );
    }
    createCurve(e, t) {
      let r = e.children.reduce(function (e, r) {
          return (t.has(r.ID) && (e = t.get(r.ID)), e);
        }, null),
        n = new a.mrM({ name: a.aHM.DEFAULT_MATERIAL_NAME, color: 3342591, linewidth: 1 });
      return new a.N1A(r, n);
    }
    getTransformData(e, t) {
      let r = {};
      ("InheritType" in t && (r.inheritType = parseInt(t.InheritType.value)),
        "RotationOrder" in t ? (r.eulerOrder = $(t.RotationOrder.value)) : (r.eulerOrder = $(0)),
        "Lcl_Translation" in t && (r.translation = t.Lcl_Translation.value),
        "PreRotation" in t && (r.preRotation = t.PreRotation.value),
        "Lcl_Rotation" in t && (r.rotation = t.Lcl_Rotation.value),
        "PostRotation" in t && (r.postRotation = t.PostRotation.value),
        "Lcl_Scaling" in t && (r.scale = t.Lcl_Scaling.value),
        "ScalingOffset" in t && (r.scalingOffset = t.ScalingOffset.value),
        "ScalingPivot" in t && (r.scalingPivot = t.ScalingPivot.value),
        "RotationOffset" in t && (r.rotationOffset = t.RotationOffset.value),
        "RotationPivot" in t && (r.rotationPivot = t.RotationPivot.value),
        (e.userData.transformData = r));
    }
    setLookAtProperties(e, t) {
      "LookAtProperty" in t &&
        i.get(e.ID).children.forEach(function (t) {
          if ("LookAtProperty" === t.relationship) {
            let r = n.Objects.Model[t.ID];
            if ("Lcl_Translation" in r) {
              let t = r.Lcl_Translation.value;
              void 0 !== e.target
                ? (e.target.position.fromArray(t), s.add(e.target))
                : e.lookAt(new a.Pq0().fromArray(t));
            }
          }
        });
    }
    bindSkeleton(e, t, r) {
      for (let n in e) {
        let s = e[n],
          o = [];
        for (let e = 0, t = s.bones.length; e < t; e++) {
          let t = new a.kn4();
          (s.bones[e] && s.rawBones[e] && t.copy(s.rawBones[e].transformLink).invert(), o.push(t));
        }
        i.get(parseInt(s.ID)).parents.forEach(function (e) {
          if (t.has(e.ID)) {
            let t = e.ID;
            i.get(t).parents.forEach(function (e) {
              if (r.has(e.ID)) {
                let t = r.get(e.ID);
                (t.updateMatrixWorld(!0), t.bind(new a.EAD(s.bones, o), t.matrixWorld));
              }
            });
          }
        });
      }
    }
    parsePoseNodes() {
      let e = {};
      if ("Pose" in n.Objects) {
        let t = n.Objects.Pose;
        for (let r in t)
          if ("BindPose" === t[r].attrType && t[r].NbPoseNodes > 0) {
            let n = t[r].PoseNode;
            Array.isArray(n)
              ? n.forEach(function (t) {
                  e[t.Node] = new a.kn4().fromArray(t.Matrix.a);
                })
              : (e[n.Node] = new a.kn4().fromArray(n.Matrix.a));
          }
      }
      return e;
    }
    addGlobalSceneSettings() {
      if ("GlobalSettings" in n) {
        if ("AmbientColor" in n.GlobalSettings) {
          let e = n.GlobalSettings.AmbientColor.value,
            t = e[0],
            r = e[1],
            i = e[2];
          if (0 !== t || 0 !== r || 0 !== i) {
            let e = new a.Q1f().setRGB(t, r, i, a.er$);
            s.add(new a.$p8(e, 1));
          }
        }
        "UnitScaleFactor" in n.GlobalSettings &&
          (s.userData.unitScaleFactor = n.GlobalSettings.UnitScaleFactor.value);
      }
    }
  }
  class z {
    constructor() {
      this.negativeMaterialIndices = !1;
    }
    parse(e) {
      let t = new Map();
      if ("Geometry" in n.Objects) {
        let r = n.Objects.Geometry;
        for (let n in r) {
          let s = i.get(parseInt(n)),
            a = this.parseGeometry(s, r[n], e);
          t.set(parseInt(n), a);
        }
      }
      return (
        !0 === this.negativeMaterialIndices &&
          console.warn(
            "THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected.",
          ),
        t
      );
    }
    parseGeometry(e, t, r) {
      switch (t.attrType) {
        case "Mesh":
          return this.parseMeshGeometry(e, t, r);
        case "NurbsCurve":
          return this.parseNurbsGeometry(t);
      }
    }
    parseMeshGeometry(e, t, r) {
      let i = r.skeletons,
        s = [],
        a = e.parents.map(function (e) {
          return n.Objects.Model[e.ID];
        });
      if (0 === a.length) return;
      let o = e.children.reduce(function (e, t) {
        return (void 0 !== i[t.ID] && (e = i[t.ID]), e);
      }, null);
      e.children.forEach(function (e) {
        void 0 !== r.morphTargets[e.ID] && s.push(r.morphTargets[e.ID]);
      });
      let l = a[0],
        c = {};
      ("RotationOrder" in l && (c.eulerOrder = $(l.RotationOrder.value)),
        "InheritType" in l && (c.inheritType = parseInt(l.InheritType.value)),
        "GeometricTranslation" in l && (c.translation = l.GeometricTranslation.value),
        "GeometricRotation" in l && (c.rotation = l.GeometricRotation.value),
        "GeometricScaling" in l && (c.scale = l.GeometricScaling.value));
      let h = Q(c);
      return this.genGeometry(t, o, s, h);
    }
    genGeometry(e, t, r, n) {
      let i = new a.LoY();
      e.attrName && (i.name = e.attrName);
      let s = this.parseGeoNode(e, t),
        o = this.genBuffers(s),
        l = new a.qtW(o.vertex, 3);
      if (
        (l.applyMatrix4(n),
        i.setAttribute("position", l),
        o.colors.length > 0 && i.setAttribute("color", new a.qtW(o.colors, 3)),
        t &&
          (i.setAttribute("skinIndex", new a.A$4(o.weightsIndices, 4)),
          i.setAttribute("skinWeight", new a.qtW(o.vertexWeights, 4)),
          (i.FBX_Deformer = t)),
        o.normal.length > 0)
      ) {
        let e = new a.dwI().getNormalMatrix(n),
          t = new a.qtW(o.normal, 3);
        (t.applyNormalMatrix(e), i.setAttribute("normal", t));
      }
      if (
        (o.uvs.forEach(function (e, t) {
          let r = 0 === t ? "uv" : `uv${t}`;
          i.setAttribute(r, new a.qtW(o.uvs[t], 2));
        }),
        s.material && "AllSame" !== s.material.mappingType)
      ) {
        let e = o.materialIndex[0],
          t = 0;
        if (
          (o.materialIndex.forEach(function (r, n) {
            r !== e && (i.addGroup(t, n - t, e), (e = r), (t = n));
          }),
          i.groups.length > 0)
        ) {
          let t = i.groups[i.groups.length - 1],
            r = t.start + t.count;
          r !== o.materialIndex.length && i.addGroup(r, o.materialIndex.length - r, e);
        }
        0 === i.groups.length && i.addGroup(0, o.materialIndex.length, o.materialIndex[0]);
      }
      return (this.addMorphTargets(i, e, r, n), i);
    }
    parseGeoNode(e, t) {
      let r = {};
      if (
        ((r.vertexPositions = void 0 !== e.Vertices ? e.Vertices.a : []),
        (r.vertexIndices = void 0 !== e.PolygonVertexIndex ? e.PolygonVertexIndex.a : []),
        e.LayerElementColor &&
          e.LayerElementColor[0].Colors &&
          (r.color = this.parseVertexColors(e.LayerElementColor[0])),
        e.LayerElementMaterial &&
          (r.material = this.parseMaterialIndices(e.LayerElementMaterial[0])),
        e.LayerElementNormal && (r.normal = this.parseNormals(e.LayerElementNormal[0])),
        e.LayerElementUV)
      ) {
        r.uv = [];
        let t = 0;
        for (; e.LayerElementUV[t]; )
          (e.LayerElementUV[t].UV && r.uv.push(this.parseUVs(e.LayerElementUV[t])), t++);
      }
      return (
        (r.weightTable = {}),
        null !== t &&
          ((r.skeleton = t),
          t.rawBones.forEach(function (e, t) {
            e.indices.forEach(function (n, i) {
              (void 0 === r.weightTable[n] && (r.weightTable[n] = []),
                r.weightTable[n].push({ id: t, weight: e.weights[i] }));
            });
          })),
        r
      );
    }
    genBuffers(e) {
      let t = {
          vertex: [],
          normal: [],
          colors: [],
          uvs: [],
          materialIndex: [],
          vertexWeights: [],
          weightsIndices: [],
        },
        r = 0,
        n = 0,
        i = !1,
        s = [],
        a = [],
        o = [],
        l = [],
        c = [],
        h = [],
        u = this;
      return (
        e.vertexIndices.forEach(function (p, d) {
          let m,
            f = !1;
          p < 0 && ((p ^= -1), (f = !0));
          let g = [],
            y = [];
          if ((s.push(3 * p, 3 * p + 1, 3 * p + 2), e.color)) {
            let t = K(d, r, p, e.color);
            o.push(t[0], t[1], t[2]);
          }
          if (e.skeleton) {
            if (
              (void 0 !== e.weightTable[p] &&
                e.weightTable[p].forEach(function (e) {
                  (y.push(e.weight), g.push(e.id));
                }),
              y.length > 4)
            ) {
              i ||
                (console.warn(
                  "THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights.",
                ),
                (i = !0));
              let e = [0, 0, 0, 0],
                t = [0, 0, 0, 0];
              (y.forEach(function (r, n) {
                let i = r,
                  s = g[n];
                t.forEach(function (t, r, n) {
                  if (i > t) {
                    ((n[r] = i), (i = t));
                    let a = e[r];
                    ((e[r] = s), (s = a));
                  }
                });
              }),
                (g = e),
                (y = t));
            }
            for (; y.length < 4; ) (y.push(0), g.push(0));
            for (let e = 0; e < 4; ++e) (c.push(y[e]), h.push(g[e]));
          }
          if (e.normal) {
            let t = K(d, r, p, e.normal);
            a.push(t[0], t[1], t[2]);
          }
          (e.material &&
            "AllSame" !== e.material.mappingType &&
            (m = K(d, r, p, e.material)[0]) < 0 &&
            ((u.negativeMaterialIndices = !0), (m = 0)),
            e.uv &&
              e.uv.forEach(function (e, t) {
                let n = K(d, r, p, e);
                (void 0 === l[t] && (l[t] = []), l[t].push(n[0]), l[t].push(n[1]));
              }),
            n++,
            f &&
              (u.genFace(t, e, s, m, a, o, l, c, h, n),
              r++,
              (n = 0),
              (s = []),
              (a = []),
              (o = []),
              (l = []),
              (c = []),
              (h = [])));
        }),
        t
      );
    }
    getNormalNewell(e) {
      let t = new a.Pq0(0, 0, 0);
      for (let r = 0; r < e.length; r++) {
        let n = e[r],
          i = e[(r + 1) % e.length];
        ((t.x += (n.y - i.y) * (n.z + i.z)),
          (t.y += (n.z - i.z) * (n.x + i.x)),
          (t.z += (n.x - i.x) * (n.y + i.y)));
      }
      return (t.normalize(), t);
    }
    getNormalTangentAndBitangent(e) {
      let t = this.getNormalNewell(e),
        r = (Math.abs(t.z) > 0.5 ? new a.Pq0(0, 1, 0) : new a.Pq0(0, 0, 1)).cross(t).normalize(),
        n = t.clone().cross(r).normalize();
      return { normal: t, tangent: r, bitangent: n };
    }
    flattenVertex(e, t, r) {
      return new a.I9Y(e.dot(t), e.dot(r));
    }
    genFace(e, t, r, n, i, s, o, l, c, h) {
      let u;
      if (h > 3) {
        let e = [],
          n = t.baseVertexPositions || t.vertexPositions;
        for (let t = 0; t < r.length; t += 3) e.push(new a.Pq0(n[r[t]], n[r[t + 1]], n[r[t + 2]]));
        let { tangent: i, bitangent: s } = this.getNormalTangentAndBitangent(e),
          o = [];
        for (let t of e) o.push(this.flattenVertex(t, i, s));
        u = a.xJ6.triangulateShape(o, []);
      } else u = [[0, 1, 2]];
      for (let [a, h, p] of u)
        (e.vertex.push(t.vertexPositions[r[3 * a]]),
          e.vertex.push(t.vertexPositions[r[3 * a + 1]]),
          e.vertex.push(t.vertexPositions[r[3 * a + 2]]),
          e.vertex.push(t.vertexPositions[r[3 * h]]),
          e.vertex.push(t.vertexPositions[r[3 * h + 1]]),
          e.vertex.push(t.vertexPositions[r[3 * h + 2]]),
          e.vertex.push(t.vertexPositions[r[3 * p]]),
          e.vertex.push(t.vertexPositions[r[3 * p + 1]]),
          e.vertex.push(t.vertexPositions[r[3 * p + 2]]),
          t.skeleton &&
            (e.vertexWeights.push(l[4 * a]),
            e.vertexWeights.push(l[4 * a + 1]),
            e.vertexWeights.push(l[4 * a + 2]),
            e.vertexWeights.push(l[4 * a + 3]),
            e.vertexWeights.push(l[4 * h]),
            e.vertexWeights.push(l[4 * h + 1]),
            e.vertexWeights.push(l[4 * h + 2]),
            e.vertexWeights.push(l[4 * h + 3]),
            e.vertexWeights.push(l[4 * p]),
            e.vertexWeights.push(l[4 * p + 1]),
            e.vertexWeights.push(l[4 * p + 2]),
            e.vertexWeights.push(l[4 * p + 3]),
            e.weightsIndices.push(c[4 * a]),
            e.weightsIndices.push(c[4 * a + 1]),
            e.weightsIndices.push(c[4 * a + 2]),
            e.weightsIndices.push(c[4 * a + 3]),
            e.weightsIndices.push(c[4 * h]),
            e.weightsIndices.push(c[4 * h + 1]),
            e.weightsIndices.push(c[4 * h + 2]),
            e.weightsIndices.push(c[4 * h + 3]),
            e.weightsIndices.push(c[4 * p]),
            e.weightsIndices.push(c[4 * p + 1]),
            e.weightsIndices.push(c[4 * p + 2]),
            e.weightsIndices.push(c[4 * p + 3])),
          t.color &&
            (e.colors.push(s[3 * a]),
            e.colors.push(s[3 * a + 1]),
            e.colors.push(s[3 * a + 2]),
            e.colors.push(s[3 * h]),
            e.colors.push(s[3 * h + 1]),
            e.colors.push(s[3 * h + 2]),
            e.colors.push(s[3 * p]),
            e.colors.push(s[3 * p + 1]),
            e.colors.push(s[3 * p + 2])),
          t.material &&
            "AllSame" !== t.material.mappingType &&
            (e.materialIndex.push(n), e.materialIndex.push(n), e.materialIndex.push(n)),
          t.normal &&
            (e.normal.push(i[3 * a]),
            e.normal.push(i[3 * a + 1]),
            e.normal.push(i[3 * a + 2]),
            e.normal.push(i[3 * h]),
            e.normal.push(i[3 * h + 1]),
            e.normal.push(i[3 * h + 2]),
            e.normal.push(i[3 * p]),
            e.normal.push(i[3 * p + 1]),
            e.normal.push(i[3 * p + 2])),
          t.uv &&
            t.uv.forEach(function (t, r) {
              (void 0 === e.uvs[r] && (e.uvs[r] = []),
                e.uvs[r].push(o[r][2 * a]),
                e.uvs[r].push(o[r][2 * a + 1]),
                e.uvs[r].push(o[r][2 * h]),
                e.uvs[r].push(o[r][2 * h + 1]),
                e.uvs[r].push(o[r][2 * p]),
                e.uvs[r].push(o[r][2 * p + 1]));
            }));
    }
    addMorphTargets(e, t, r, i) {
      if (0 === r.length) return;
      ((e.morphTargetsRelative = !0), (e.morphAttributes.position = []));
      let s = i.clone().setPosition(0, 0, 0),
        a = this;
      r.forEach(function (r) {
        r.rawTargets.forEach(function (r) {
          let i = n.Objects.Geometry[r.geoID];
          void 0 !== i && a.genMorphGeometry(e, t, i, s, r.name);
        });
      });
    }
    genMorphGeometry(e, t, r, n, i) {
      let s = void 0 !== t.Vertices ? t.Vertices.a : [],
        o = void 0 !== t.PolygonVertexIndex ? t.PolygonVertexIndex.a : [],
        l = void 0 !== r.Vertices ? r.Vertices.a : [],
        c = void 0 !== r.Indexes ? r.Indexes.a : [],
        h = new Float32Array(3 * e.attributes.position.count);
      for (let e = 0; e < c.length; e++) {
        let t = 3 * c[e];
        ((h[t] = l[3 * e]), (h[t + 1] = l[3 * e + 1]), (h[t + 2] = l[3 * e + 2]));
      }
      let u = this.genBuffers({ vertexIndices: o, vertexPositions: h, baseVertexPositions: s }),
        p = new a.qtW(u.vertex, 3);
      ((p.name = i || r.attrName), p.applyMatrix4(n), e.morphAttributes.position.push(p));
    }
    parseNormals(e) {
      let t = e.MappingInformationType,
        r = e.ReferenceInformationType,
        n = e.Normals.a,
        i = [];
      return (
        "IndexToDirect" === r &&
          ("NormalIndex" in e
            ? (i = e.NormalIndex.a)
            : "NormalsIndex" in e && (i = e.NormalsIndex.a)),
        { dataSize: 3, buffer: n, indices: i, mappingType: t, referenceType: r }
      );
    }
    parseUVs(e) {
      let t = e.MappingInformationType,
        r = e.ReferenceInformationType,
        n = e.UV.a,
        i = [];
      return (
        "IndexToDirect" === r && (i = e.UVIndex.a),
        { dataSize: 2, buffer: n, indices: i, mappingType: t, referenceType: r }
      );
    }
    parseVertexColors(e) {
      let t = e.MappingInformationType,
        r = e.ReferenceInformationType,
        n = e.Colors.a,
        i = [];
      "IndexToDirect" === r && (i = e.ColorIndex.a);
      for (let e = 0, t = new a.Q1f(); e < n.length; e += 4)
        (t.fromArray(n, e), a.ppV.colorSpaceToWorking(t, a.er$), t.toArray(n, e));
      return { dataSize: 4, buffer: n, indices: i, mappingType: t, referenceType: r };
    }
    parseMaterialIndices(e) {
      let t = e.MappingInformationType,
        r = e.ReferenceInformationType;
      if ("NoMappingInformation" === t)
        return { dataSize: 1, buffer: [0], indices: [0], mappingType: "AllSame", referenceType: r };
      let n = e.Materials.a,
        i = [];
      for (let e = 0; e < n.length; ++e) i.push(e);
      return { dataSize: 1, buffer: n, indices: i, mappingType: t, referenceType: r };
    }
    parseNurbsGeometry(e) {
      let t,
        r,
        n = parseInt(e.Order);
      if (isNaN(n))
        return (
          console.error(
            "THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",
            e.Order,
            e.id,
          ),
          new a.LoY()
        );
      let i = n - 1,
        s = e.KnotVector.a,
        o = [],
        l = e.Points.a;
      for (let e = 0, t = l.length; e < t; e += 4) o.push(new a.IUQ().fromArray(l, e));
      if ("Closed" === e.Form) o.push(o[0]);
      else if ("Periodic" === e.Form) {
        ((t = i), (r = s.length - 1 - t));
        for (let e = 0; e < i; ++e) o.push(o[e]);
      }
      let c = new C(i, s, o, t, r).getPoints(12 * o.length);
      return new a.LoY().setFromPoints(c);
    }
  }
  class U {
    parse() {
      let e = [],
        t = this.parseClips();
      if (void 0 !== t)
        for (let r in t) {
          let n = t[r],
            i = this.addClip(n);
          e.push(i);
        }
      return e;
    }
    parseClips() {
      if (void 0 === n.Objects.AnimationCurve) return;
      let e = this.parseAnimationCurveNodes();
      this.parseAnimationCurves(e);
      let t = this.parseAnimationLayers(e);
      return this.parseAnimStacks(t);
    }
    parseAnimationCurveNodes() {
      let e = n.Objects.AnimationCurveNode,
        t = new Map();
      for (let r in e) {
        let n = e[r];
        if (null !== n.attrName.match(/S|R|T|DeformPercent/)) {
          let e = { id: n.id, attr: n.attrName, curves: {} };
          t.set(e.id, e);
        }
      }
      return t;
    }
    parseAnimationCurves(e) {
      let t = n.Objects.AnimationCurve;
      for (let r in t) {
        let n = { id: t[r].id, times: t[r].KeyTime.a.map(V), values: t[r].KeyValueFloat.a },
          s = i.get(n.id);
        if (void 0 !== s) {
          let t = s.parents[0].ID,
            r = s.parents[0].relationship;
          r.match(/X/)
            ? (e.get(t).curves.x = n)
            : r.match(/Y/)
              ? (e.get(t).curves.y = n)
              : r.match(/Z/)
                ? (e.get(t).curves.z = n)
                : r.match(/DeformPercent/) && e.has(t) && (e.get(t).curves.morph = n);
        }
      }
    }
    parseAnimationLayers(e) {
      let t = n.Objects.AnimationLayer,
        r = new Map();
      for (let o in t) {
        let t = [],
          l = i.get(parseInt(o));
        void 0 !== l &&
          (l.children.forEach(function (r, o) {
            if (e.has(r.ID)) {
              let l = e.get(r.ID);
              if (void 0 !== l.curves.x || void 0 !== l.curves.y || void 0 !== l.curves.z) {
                if (void 0 === t[o]) {
                  let e = i.get(r.ID).parents.filter(function (e) {
                    return void 0 !== e.relationship;
                  });
                  if (0 === e.length) return;
                  let l = e[0].ID;
                  if (void 0 !== l) {
                    let e = n.Objects.Model[l.toString()];
                    if (void 0 === e)
                      return void console.warn("THREE.FBXLoader: Encountered a unused curve.", r);
                    let i = {
                      modelName: e.attrName ? a.Nwf.sanitizeNodeName(e.attrName) : "",
                      ID: e.id,
                      initialPosition: [0, 0, 0],
                      initialRotation: [0, 0, 0],
                      initialScale: [1, 1, 1],
                    };
                    (s.traverse(function (t) {
                      t.ID === e.id &&
                        ((i.transform = t.matrix),
                        t.userData.transformData &&
                          ((i.eulerOrder = t.userData.transformData.eulerOrder),
                          t.userData.transformData.rotation &&
                            (i.initialRotation = t.userData.transformData.rotation)));
                    }),
                      i.transform || (i.transform = new a.kn4()),
                      "PreRotation" in e && (i.preRotation = e.PreRotation.value),
                      "PostRotation" in e && (i.postRotation = e.PostRotation.value),
                      (t[o] = i));
                  }
                }
                t[o] && (t[o][l.attr] = l);
              } else if (void 0 !== l.curves.morph) {
                if (void 0 === t[o]) {
                  let e = i.get(r.ID).parents.filter(function (e) {
                    return void 0 !== e.relationship;
                  });
                  if (0 === e.length) return;
                  let s = e[0].ID,
                    l = i.get(s).parents[0].ID,
                    c = i.get(l).parents[0].ID,
                    h = i.get(c).parents[0].ID,
                    u = n.Objects.Model[h],
                    p = {
                      modelName: u.attrName ? a.Nwf.sanitizeNodeName(u.attrName) : "",
                      morphName: n.Objects.Deformer[s].attrName,
                    };
                  t[o] = p;
                }
                t[o][l.attr] = l;
              }
            }
          }),
          r.set(parseInt(o), t));
      }
      return r;
    }
    parseAnimStacks(e) {
      let t = n.Objects.AnimationStack,
        r = {};
      for (let n in t) {
        let s = i.get(parseInt(n)).children;
        s.length > 1 &&
          console.warn(
            "THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.",
          );
        let a = e.get(s[0].ID);
        r[n] = { name: t[n].attrName, layer: a };
      }
      return r;
    }
    addClip(e) {
      let t = [],
        r = this;
      return (
        e.layer.forEach(function (e) {
          t = t.concat(r.generateTracks(e));
        }),
        new a.tz3(e.name, -1, t)
      );
    }
    generateTracks(e) {
      let t = [],
        r = new a.Pq0(),
        n = new a.Pq0();
      if (
        (e.transform && e.transform.decompose(r, new a.PTz(), n),
        (r = r.toArray()),
        (n = n.toArray()),
        void 0 !== e.T && Object.keys(e.T.curves).length > 0)
      ) {
        let n = this.generateVectorTrack(e.modelName, e.T.curves, r, "position");
        void 0 !== n && t.push(n);
      }
      if (void 0 !== e.R && Object.keys(e.R.curves).length > 0) {
        let r = this.generateRotationTrack(
          e.modelName,
          e.R.curves,
          e.preRotation,
          e.postRotation,
          e.eulerOrder,
          e.initialRotation,
        );
        void 0 !== r && t.push(r);
      }
      if (void 0 !== e.S && Object.keys(e.S.curves).length > 0) {
        let r = this.generateVectorTrack(e.modelName, e.S.curves, n, "scale");
        void 0 !== r && t.push(r);
      }
      if (void 0 !== e.DeformPercent) {
        let r = this.generateMorphTrack(e);
        void 0 !== r && t.push(r);
      }
      return t;
    }
    generateVectorTrack(e, t, r, n) {
      let i = this.getTimesForAllAxes(t),
        s = this.getKeyframeTrackValues(i, t, r);
      return new a.RiT(e + "." + n, i, s);
    }
    generateRotationTrack(e, t, r, n, i, s) {
      let o, l;
      if (void 0 !== t.x || void 0 !== t.y || void 0 !== t.z) {
        let e = this.getTimesForAllAxes(t);
        if (e.length > 0) {
          let r = s || [0, 0, 0],
            n = this.synchronizeCurve(t.x, e, r[0]),
            a = this.synchronizeCurve(t.y, e, r[1]),
            c = this.synchronizeCurve(t.z, e, r[2]),
            h = this.interpolateRotations(n, a, c, i);
          ((o = h[0]), (l = h[1]));
        }
      }
      let c = $(0);
      (void 0 !== r &&
        ((r = r.map(a.cj9.degToRad)).push(c),
        (r = new a.O9p().fromArray(r)),
        (r = new a.PTz().setFromEuler(r))),
        void 0 !== n &&
          ((n = n.map(a.cj9.degToRad)).push(c),
          (n = new a.O9p().fromArray(n)),
          (n = new a.PTz().setFromEuler(n).invert())));
      let h = new a.PTz(),
        u = new a.O9p(),
        p = [];
      if (l && o) {
        for (let e = 0; e < l.length; e += 3)
          (u.set(l[e], l[e + 1], l[e + 2], i),
            h.setFromEuler(u),
            void 0 !== r && h.premultiply(r),
            void 0 !== n && h.multiply(n),
            e > 2 &&
              0 > new a.PTz().fromArray(p, ((e - 3) / 3) * 4).dot(h) &&
              h.set(-h.x, -h.y, -h.z, -h.w),
            h.toArray(p, (e / 3) * 4));
        return new a.MBL(e + ".quaternion", o, p);
      }
    }
    generateMorphTrack(e) {
      let t = e.DeformPercent.curves.morph,
        r = t.values.map(function (e) {
          return e / 100;
        }),
        n = s.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];
      return new a.Hit(e.modelName + ".morphTargetInfluences[" + n + "]", t.times, r);
    }
    getTimesForAllAxes(e) {
      let t = [];
      if (
        (void 0 !== e.x && (t = t.concat(e.x.times)),
        void 0 !== e.y && (t = t.concat(e.y.times)),
        void 0 !== e.z && (t = t.concat(e.z.times)),
        (t = t.sort(function (e, t) {
          return e - t;
        })).length > 1)
      ) {
        let e = 1,
          r = t[0];
        for (let n = 1; n < t.length; n++) {
          let i = t[n];
          i !== r && ((t[e] = i), (r = i), e++);
        }
        t = t.slice(0, e);
      }
      return t;
    }
    getKeyframeTrackValues(e, t, r) {
      let n = [],
        i = -1,
        s = -1,
        a = -1;
      return (
        e.forEach(function (e) {
          if (
            (t.x && (i = t.x.times.indexOf(e)),
            t.y && (s = t.y.times.indexOf(e)),
            t.z && (a = t.z.times.indexOf(e)),
            -1 !== i)
          ) {
            let e = t.x.values[i];
            (n.push(e), (r[0] = e));
          } else n.push(r[0]);
          if (-1 !== s) {
            let e = t.y.values[s];
            (n.push(e), (r[1] = e));
          } else n.push(r[1]);
          if (-1 !== a) {
            let e = t.z.values[a];
            (n.push(e), (r[2] = e));
          } else n.push(r[2]);
        }),
        n
      );
    }
    synchronizeCurve(e, t, r) {
      if (void 0 === e) return { times: t, values: t.map(() => r) };
      if (e.times.length === t.length) return e;
      let n = [];
      for (let i = 0; i < t.length; i++) n.push(this.sampleCurveValue(e, t[i], r));
      return { times: t, values: n };
    }
    sampleCurveValue(e, t, r) {
      let n = e.times,
        i = e.values;
      if (t <= n[0]) return i[0];
      if (t >= n[n.length - 1]) return i[i.length - 1];
      for (let e = 0; e < n.length - 1; e++)
        if (t >= n[e] && t <= n[e + 1]) {
          if (n[e] === t) return i[e];
          let r = (t - n[e]) / (n[e + 1] - n[e]);
          return i[e] * (1 - r) + i[e + 1] * r;
        }
      return r;
    }
    interpolateRotations(e, t, r, n) {
      let i = [],
        s = [];
      (i.push(e.times[0]),
        s.push(a.cj9.degToRad(e.values[0])),
        s.push(a.cj9.degToRad(t.values[0])),
        s.push(a.cj9.degToRad(r.values[0])));
      for (let o = 1; o < e.values.length; o++) {
        let l = [e.values[o - 1], t.values[o - 1], r.values[o - 1]];
        if (isNaN(l[0]) || isNaN(l[1]) || isNaN(l[2])) continue;
        let c = l.map(a.cj9.degToRad),
          h = [e.values[o], t.values[o], r.values[o]];
        if (isNaN(h[0]) || isNaN(h[1]) || isNaN(h[2])) continue;
        let u = h.map(a.cj9.degToRad),
          p = [h[0] - l[0], h[1] - l[1], h[2] - l[2]],
          d = [Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])];
        if (d[0] >= 180 || d[1] >= 180 || d[2] >= 180) {
          let t = Math.max(...d) / 180,
            r = new a.O9p(...c, n),
            l = new a.O9p(...u, n),
            h = new a.PTz().setFromEuler(r),
            p = new a.PTz().setFromEuler(l);
          0 > h.dot(p) && p.set(-p.x, -p.y, -p.z, -p.w);
          let m = e.times[o - 1],
            f = e.times[o] - m,
            g = new a.PTz(),
            y = new a.O9p();
          for (let e = 0; e < 1; e += 1 / t)
            (g.copy(h.clone().slerp(p.clone(), e)),
              i.push(m + e * f),
              y.setFromQuaternion(g, n),
              s.push(y.x),
              s.push(y.y),
              s.push(y.z));
        } else
          (i.push(e.times[o]),
            s.push(a.cj9.degToRad(e.values[o])),
            s.push(a.cj9.degToRad(t.values[o])),
            s.push(a.cj9.degToRad(r.values[o])));
      }
      return [i, s];
    }
  }
  class j {
    getPrevNode() {
      return this.nodeStack[this.currentIndent - 2];
    }
    getCurrentNode() {
      return this.nodeStack[this.currentIndent - 1];
    }
    getCurrentProp() {
      return this.currentProp;
    }
    pushStack(e) {
      (this.nodeStack.push(e), (this.currentIndent += 1));
    }
    popStack() {
      (this.nodeStack.pop(), (this.currentIndent -= 1));
    }
    setCurrentProp(e, t) {
      ((this.currentProp = e), (this.currentPropName = t));
    }
    parse(e) {
      ((this.currentIndent = 0),
        (this.allNodes = new G()),
        (this.nodeStack = []),
        (this.currentProp = []),
        (this.currentPropName = ""));
      let t = this,
        r = e.split(/[\r\n]+/);
      return (
        r.forEach(function (e, n) {
          let i = e.match(/^[\s\t]*;/),
            s = e.match(/^[\s\t]*$/);
          if (i || s) return;
          let a = e.match("^\\t{" + t.currentIndent + "}(\\w+):(.*){", ""),
            o = e.match("^\\t{" + t.currentIndent + "}(\\w+):[\\s\\t\\r\\n](.*)"),
            l = e.match("^\\t{" + (t.currentIndent - 1) + "}}");
          a
            ? t.parseNodeBegin(e, a)
            : o
              ? t.parseNodeProperty(e, o, r[++n])
              : l
                ? t.popStack()
                : e.match(/^[^\s\t}]/) && t.parseNodePropertyContinued(e);
        }),
        this.allNodes
      );
    }
    parseNodeBegin(e, t) {
      let r = t[1].trim().replace(/^"/, "").replace(/"$/, ""),
        n = t[2].split(",").map(function (e) {
          return e.trim().replace(/^"/, "").replace(/"$/, "");
        }),
        i = { name: r },
        s = this.parseNodeAttr(n),
        a = this.getCurrentNode();
      (0 === this.currentIndent
        ? this.allNodes.add(r, i)
        : r in a
          ? ("PoseNode" === r
              ? a.PoseNode.push(i)
              : void 0 !== a[r].id && ((a[r] = {}), (a[r][a[r].id] = a[r])),
            "" !== s.id && (a[r][s.id] = i))
          : "number" == typeof s.id
            ? ((a[r] = {}), (a[r][s.id] = i))
            : "Properties70" !== r && ("PoseNode" === r ? (a[r] = [i]) : (a[r] = i)),
        "number" == typeof s.id && (i.id = s.id),
        "" !== s.name && (i.attrName = s.name),
        "" !== s.type && (i.attrType = s.type),
        this.pushStack(i));
    }
    parseNodeAttr(e) {
      let t = e[0];
      "" !== e[0] && isNaN((t = parseInt(e[0]))) && (t = e[0]);
      let r = "",
        n = "";
      return (
        e.length > 1 && ((r = e[1].replace(/^(\w+)::/, "")), (n = e[2])),
        { id: t, name: r, type: n }
      );
    }
    parseNodeProperty(e, t, r) {
      let n = t[1].replace(/^"/, "").replace(/"$/, "").trim(),
        i = t[2].replace(/^"/, "").replace(/"$/, "").trim();
      "Content" === n && "," === i && (i = r.replace(/"/g, "").replace(/,$/, "").trim());
      let s = this.getCurrentNode();
      if ("Properties70" === s.name) return void this.parseNodeSpecialProperty(e, n, i);
      if ("C" === n) {
        let e = i.split(",").slice(1),
          t = parseInt(e[0]),
          r = parseInt(e[1]),
          a = i.split(",").slice(3);
        ((a = a.map(function (e) {
          return e.trim().replace(/^"/, "");
        })),
          (n = "connections"),
          (function (e, t) {
            for (let r = 0, n = e.length, i = t.length; r < i; r++, n++) e[n] = t[r];
          })((i = [t, r]), a),
          void 0 === s[n] && (s[n] = []));
      }
      ("Node" === n && (s.id = i),
        n in s && Array.isArray(s[n]) ? s[n].push(i) : "a" !== n ? (s[n] = i) : (s.a = i),
        this.setCurrentProp(s, n),
        "a" === n && "," !== i.slice(-1) && (s.a = J(i)));
    }
    parseNodePropertyContinued(e) {
      let t = this.getCurrentNode();
      ((t.a += e), "," !== e.slice(-1) && (t.a = J(t.a)));
    }
    parseNodeSpecialProperty(e, t, r) {
      let n = r.split('",').map(function (e) {
          return e.trim().replace(/^\"/, "").replace(/\s/, "_");
        }),
        i = n[0],
        s = n[1],
        a = n[2],
        o = n[3],
        l = n[4];
      switch (s) {
        case "int":
        case "enum":
        case "bool":
        case "ULongLong":
        case "double":
        case "Number":
        case "FieldOfView":
          l = parseFloat(l);
          break;
        case "Color":
        case "ColorRGB":
        case "Vector3D":
        case "Lcl_Translation":
        case "Lcl_Rotation":
        case "Lcl_Scaling":
          l = J(l);
      }
      ((this.getPrevNode()[i] = { type: s, type2: a, flag: o, value: l }),
        this.setCurrentProp(this.getPrevNode(), i));
    }
  }
  class B {
    parse(e) {
      let t = new X(e);
      t.skip(23);
      let r = t.getUint32();
      if (r < 6400) throw Error("THREE.FBXLoader: FBX version not supported, FileVersion: " + r);
      let n = new G();
      for (; !this.endOfContent(t); ) {
        let e = this.parseNode(t, r);
        null !== e && n.add(e.name, e);
      }
      return n;
    }
    endOfContent(e) {
      return e.size() % 16 == 0
        ? ((e.getOffset() + 160 + 16) & -16) >= e.size()
        : e.getOffset() + 160 + 16 >= e.size();
    }
    parseNode(e, t) {
      let r = {},
        n = t >= 7500 ? e.getUint64() : e.getUint32(),
        i = t >= 7500 ? e.getUint64() : e.getUint32();
      t >= 7500 ? e.getUint64() : e.getUint32();
      let s = e.getUint8(),
        a = e.getString(s);
      if (0 === n) return null;
      let o = [];
      for (let t = 0; t < i; t++) o.push(this.parseProperty(e));
      let l = o.length > 0 ? o[0] : "",
        c = o.length > 1 ? o[1] : "",
        h = o.length > 2 ? o[2] : "";
      for (r.singleProperty = 1 === i && e.getOffset() === n; n > e.getOffset(); ) {
        let n = this.parseNode(e, t);
        null !== n && this.parseSubNode(a, r, n);
      }
      return (
        (r.propertyList = o),
        "number" == typeof l && (r.id = l),
        "" !== c && (r.attrName = c),
        "" !== h && (r.attrType = h),
        "" !== a && (r.name = a),
        r
      );
    }
    parseSubNode(e, t, r) {
      if (!0 === r.singleProperty) {
        let e = r.propertyList[0];
        Array.isArray(e) ? ((t[r.name] = r), (r.a = e)) : (t[r.name] = e);
      } else if ("Connections" === e && "C" === r.name) {
        let e = [];
        (r.propertyList.forEach(function (t, r) {
          0 !== r && e.push(t);
        }),
          void 0 === t.connections && (t.connections = []),
          t.connections.push(e));
      } else if ("Properties70" === r.name)
        Object.keys(r).forEach(function (e) {
          t[e] = r[e];
        });
      else if ("Properties70" === e && "P" === r.name) {
        let e,
          n = r.propertyList[0],
          i = r.propertyList[1],
          s = r.propertyList[2],
          a = r.propertyList[3];
        (0 === n.indexOf("Lcl ") && (n = n.replace("Lcl ", "Lcl_")),
          0 === i.indexOf("Lcl ") && (i = i.replace("Lcl ", "Lcl_")),
          (e =
            "Color" === i ||
            "ColorRGB" === i ||
            "Vector" === i ||
            "Vector3D" === i ||
            0 === i.indexOf("Lcl_")
              ? [r.propertyList[4], r.propertyList[5], r.propertyList[6]]
              : r.propertyList[4]),
          (t[n] = { type: i, type2: s, flag: a, value: e }));
      } else
        void 0 === t[r.name]
          ? "number" == typeof r.id
            ? ((t[r.name] = {}), (t[r.name][r.id] = r))
            : (t[r.name] = r)
          : "PoseNode" === r.name
            ? (Array.isArray(t[r.name]) || (t[r.name] = [t[r.name]]), t[r.name].push(r))
            : void 0 === t[r.name][r.id] && (t[r.name][r.id] = r);
    }
    parseProperty(e) {
      let t,
        r = e.getString(1);
      switch (r) {
        case "C":
          return e.getBoolean();
        case "D":
          return e.getFloat64();
        case "F":
          return e.getFloat32();
        case "I":
          return e.getInt32();
        case "L":
          return e.getInt64();
        case "R":
          return ((t = e.getUint32()), e.getArrayBuffer(t));
        case "S":
          return ((t = e.getUint32()), e.getString(t));
        case "Y":
          return e.getInt16();
        case "b":
        case "c":
        case "d":
        case "f":
        case "i":
        case "l":
          var n, i;
          let s = e.getUint32(),
            a = e.getUint32(),
            o = e.getUint32();
          if (0 === a)
            switch (r) {
              case "b":
              case "c":
                return e.getBooleanArray(s);
              case "d":
                return e.getFloat64Array(s);
              case "f":
                return e.getFloat32Array(s);
              case "i":
                return e.getInt32Array(s);
              case "l":
                return e.getInt64Array(s);
            }
          let l = new X(
            N(
              (n = new Uint8Array(e.getArrayBuffer(o))).subarray(
                ((i = void 0),
                ((15 & n[0]) != 8 || n[0] >> 4 > 7 || ((n[0] << 8) | n[1]) % 31) &&
                  k(6, "invalid zlib data"),
                ((n[1] >> 5) & 1) == +!i &&
                  k(6, "invalid zlib data: " + (32 & n[1] ? "need" : "unexpected") + " dictionary"),
                ((n[1] >> 3) & 4) + 2),
                -4,
              ),
              { i: 2 },
              void 0,
              void 0,
            ).buffer,
          );
          switch (r) {
            case "b":
            case "c":
              return l.getBooleanArray(s);
            case "d":
              return l.getFloat64Array(s);
            case "f":
              return l.getFloat32Array(s);
            case "i":
              return l.getInt32Array(s);
            case "l":
              return l.getInt64Array(s);
          }
          break;
        default:
          throw Error("THREE.FBXLoader: Unknown property type " + r);
      }
    }
  }
  class X {
    constructor(e, t) {
      ((this.dv = new DataView(e)),
        (this.offset = 0),
        (this.littleEndian = void 0 === t || t),
        (this._textDecoder = new TextDecoder()));
    }
    getOffset() {
      return this.offset;
    }
    size() {
      return this.dv.buffer.byteLength;
    }
    skip(e) {
      this.offset += e;
    }
    getBoolean() {
      return (1 & this.getUint8()) == 1;
    }
    getBooleanArray(e) {
      let t = [];
      for (let r = 0; r < e; r++) t.push(this.getBoolean());
      return t;
    }
    getUint8() {
      let e = this.dv.getUint8(this.offset);
      return ((this.offset += 1), e);
    }
    getInt16() {
      let e = this.dv.getInt16(this.offset, this.littleEndian);
      return ((this.offset += 2), e);
    }
    getInt32() {
      let e = this.dv.getInt32(this.offset, this.littleEndian);
      return ((this.offset += 4), e);
    }
    getInt32Array(e) {
      let t = [];
      for (let r = 0; r < e; r++) t.push(this.getInt32());
      return t;
    }
    getUint32() {
      let e = this.dv.getUint32(this.offset, this.littleEndian);
      return ((this.offset += 4), e);
    }
    getInt64() {
      let e, t;
      return (this.littleEndian
        ? ((e = this.getUint32()), (t = this.getUint32()))
        : ((t = this.getUint32()), (e = this.getUint32())),
      0x80000000 & t)
        ? ((t = ~t),
          0xffffffff == (e = ~e) && (t = (t + 1) | 0),
          -(0x100000000 * t + (e = (e + 1) | 0)))
        : 0x100000000 * t + e;
    }
    getInt64Array(e) {
      let t = [];
      for (let r = 0; r < e; r++) t.push(this.getInt64());
      return t;
    }
    getUint64() {
      let e, t;
      return (
        this.littleEndian
          ? ((e = this.getUint32()), (t = this.getUint32()))
          : ((t = this.getUint32()), (e = this.getUint32())),
        0x100000000 * t + e
      );
    }
    getFloat32() {
      let e = this.dv.getFloat32(this.offset, this.littleEndian);
      return ((this.offset += 4), e);
    }
    getFloat32Array(e) {
      let t = [];
      for (let r = 0; r < e; r++) t.push(this.getFloat32());
      return t;
    }
    getFloat64() {
      let e = this.dv.getFloat64(this.offset, this.littleEndian);
      return ((this.offset += 8), e);
    }
    getFloat64Array(e) {
      let t = [];
      for (let r = 0; r < e; r++) t.push(this.getFloat64());
      return t;
    }
    getArrayBuffer(e) {
      let t = this.dv.buffer.slice(this.offset, this.offset + e);
      return ((this.offset += e), t);
    }
    getString(e) {
      let t = this.offset,
        r = new Uint8Array(this.dv.buffer, t, e);
      this.skip(e);
      let n = r.indexOf(0);
      return (n >= 0 && (r = new Uint8Array(this.dv.buffer, t, n)), this._textDecoder.decode(r));
    }
  }
  class G {
    add(e, t) {
      this[e] = t;
    }
  }
  function q(e) {
    let t = e.match(/FBXVersion: (\d+)/);
    if (t) return parseInt(t[1]);
    throw Error("THREE.FBXLoader: Cannot find the version number for the file given.");
  }
  function V(e) {
    return e / 46186158e3;
  }
  let Y = [];
  function K(e, t, r, n) {
    let i;
    switch (n.mappingType) {
      case "ByPolygonVertex":
        i = e;
        break;
      case "ByPolygon":
        i = t;
        break;
      case "ByVertice":
        i = r;
        break;
      case "AllSame":
        i = n.indices[0];
        break;
      default:
        console.warn("THREE.FBXLoader: unknown attribute mapping type " + n.mappingType);
    }
    "IndexToDirect" === n.referenceType && (i = n.indices[i]);
    let s = i * n.dataSize,
      a = s + n.dataSize;
    var o = Y,
      l = n.buffer,
      c = s,
      h = a;
    for (let e = c, t = 0; e < h; e++, t++) o[t] = l[e];
    return o;
  }
  let Z = new a.O9p(),
    W = new a.Pq0();
  function Q(e) {
    let t = new a.kn4(),
      r = new a.kn4(),
      n = new a.kn4(),
      i = new a.kn4(),
      s = new a.kn4(),
      o = new a.kn4(),
      l = new a.kn4(),
      c = new a.kn4(),
      h = new a.kn4(),
      u = new a.kn4(),
      p = new a.kn4(),
      d = new a.kn4(),
      m = e.inheritType ? e.inheritType : 0;
    e.translation && t.setPosition(W.fromArray(e.translation));
    let f = $(0);
    if (e.preRotation) {
      let t = e.preRotation.map(a.cj9.degToRad);
      (t.push(f), r.makeRotationFromEuler(Z.fromArray(t)));
    }
    if (e.rotation) {
      let t = e.rotation.map(a.cj9.degToRad);
      (t.push(e.eulerOrder || f), n.makeRotationFromEuler(Z.fromArray(t)));
    }
    if (e.postRotation) {
      let t = e.postRotation.map(a.cj9.degToRad);
      (t.push(f), i.makeRotationFromEuler(Z.fromArray(t)), i.invert());
    }
    (e.scale && s.scale(W.fromArray(e.scale)),
      e.scalingOffset && l.setPosition(W.fromArray(e.scalingOffset)),
      e.scalingPivot && o.setPosition(W.fromArray(e.scalingPivot)),
      e.rotationOffset && c.setPosition(W.fromArray(e.rotationOffset)),
      e.rotationPivot && h.setPosition(W.fromArray(e.rotationPivot)),
      e.parentMatrixWorld && (p.copy(e.parentMatrix), u.copy(e.parentMatrixWorld)));
    let g = r.clone().multiply(n).multiply(i),
      y = new a.kn4();
    y.extractRotation(u);
    let v = new a.kn4();
    v.copyPosition(u);
    let w = v.clone().invert().multiply(u),
      x = y.clone().invert().multiply(w),
      T = new a.kn4();
    if (0 === m) T.copy(y).multiply(g).multiply(x).multiply(s);
    else if (1 === m) T.copy(y).multiply(x).multiply(g).multiply(s);
    else {
      let e = new a.kn4().scale(new a.Pq0().setFromMatrixScale(p)).clone().invert(),
        t = x.clone().multiply(e);
      T.copy(y).multiply(g).multiply(t).multiply(s);
    }
    let b = h.clone().invert(),
      A = o.clone().invert(),
      I = t
        .clone()
        .multiply(c)
        .multiply(h)
        .multiply(r)
        .multiply(n)
        .multiply(i)
        .multiply(b)
        .multiply(l)
        .multiply(o)
        .multiply(s)
        .multiply(A),
      P = new a.kn4().copyPosition(I),
      E = u.clone().multiply(P);
    return (d.copyPosition(E), (I = d.clone().multiply(T)).premultiply(u.invert()), I);
  }
  function $(e) {
    let t = ["ZYX", "YZX", "XZY", "ZXY", "YXZ", "XYZ"];
    return 6 === (e = e || 0)
      ? (console.warn(
          "THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect.",
        ),
        t[0])
      : t[e];
  }
  function J(e) {
    return e.split(",").map(function (e) {
      return parseFloat(e);
    });
  }
  function ee(e, t, r) {
    return (
      void 0 === t && (t = 0),
      void 0 === r && (r = e.byteLength),
      new TextDecoder().decode(new Uint8Array(e, t, r))
    );
  }
};
export default factory;

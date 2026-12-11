// Webpack 28221
const factory = (l, e, t) => {
  t.d(e, { AO: () => ln, L: () => lh, _u: () => lr });
  var r = Uint8Array,
    o = Uint16Array,
    c = Int32Array,
    i = new r([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0,
      0,
    ]),
    a = new r([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13,
      13, 0, 0,
    ]),
    s = new r([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    h = function (l, e) {
      for (var t = new o(31), r = 0; r < 31; ++r) t[r] = e += 1 << l[r - 1];
      for (var i = new c(t[30]), r = 1; r < 30; ++r)
        for (var a = t[r]; a < t[r + 1]; ++a) i[a] = ((a - t[r]) << 5) | r;
      return { b: t, r: i };
    },
    n = h(i, 2),
    v = n.b,
    f = n.r;
  ((v[28] = 258), (f[258] = 28));
  for (var x = h(a, 0), d = x.b, m = x.r, p = new o(32768), g = 0; g < 32768; ++g) {
    var u = ((43690 & g) >> 1) | ((21845 & g) << 1);
    ((u = ((61680 & (u = ((52428 & u) >> 2) | ((13107 & u) << 2))) >> 4) | ((3855 & u) << 4)),
      (p[g] = (((65280 & u) >> 8) | ((255 & u) << 8)) >> 1));
  }
  for (
    var j = function (l, e, t) {
        for (var r, c = l.length, i = 0, a = new o(e); i < c; ++i) l[i] && ++a[l[i] - 1];
        var s = new o(e);
        for (i = 1; i < e; ++i) s[i] = (s[i - 1] + a[i - 1]) << 1;
        if (t) {
          r = new o(1 << e);
          var h = 15 - e;
          for (i = 0; i < c; ++i)
            if (l[i])
              for (
                var n = (i << 4) | l[i],
                  v = e - l[i],
                  f = s[l[i] - 1]++ << v,
                  x = f | ((1 << v) - 1);
                f <= x;
                ++f
              )
                r[p[f] >> h] = n;
        } else
          for (r = new o(c), i = 0; i < c; ++i) l[i] && (r[i] = p[s[l[i] - 1]++] >> (15 - l[i]));
        return r;
      },
      z = new r(288),
      g = 0;
    g < 144;
    ++g
  )
    z[g] = 8;
  for (var g = 144; g < 256; ++g) z[g] = 9;
  for (var g = 256; g < 280; ++g) z[g] = 7;
  for (var g = 280; g < 288; ++g) z[g] = 8;
  for (var w = new r(32), g = 0; g < 32; ++g) w[g] = 5;
  var M = j(z, 9, 0),
    C = j(z, 9, 1),
    y = j(w, 5, 0),
    V = j(w, 5, 1),
    H = function (l) {
      for (var e = l[0], t = 1; t < l.length; ++t) l[t] > e && (e = l[t]);
      return e;
    },
    A = function (l, e, t) {
      var r = (e / 8) | 0;
      return ((l[r] | (l[r + 1] << 8)) >> (7 & e)) & t;
    },
    F = function (l, e) {
      var t = (e / 8) | 0;
      return (l[t] | (l[t + 1] << 8) | (l[t + 2] << 16)) >> (7 & e);
    },
    b = function (l) {
      return ((l + 7) / 8) | 0;
    },
    L = function (l, e, t) {
      return (
        (null == e || e < 0) && (e = 0),
        (null == t || t > l.length) && (t = l.length),
        new r(l.subarray(e, t))
      );
    },
    B = [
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
    R = function (l, e, t) {
      var r = Error(e || B[l]);
      if (((r.code = l), Error.captureStackTrace && Error.captureStackTrace(r, R), !t)) throw r;
      return r;
    },
    E = function (l, e, t, o) {
      var c = l.length,
        h = o ? o.length : 0;
      if (!c || (e.f && !e.l)) return t || new r(0);
      var n = !t,
        f = n || 2 != e.i,
        x = e.i;
      n && (t = new r(3 * c));
      var m = function (l) {
          var e = t.length;
          if (l > e) {
            var o = new r(Math.max(2 * e, l));
            (o.set(t), (t = o));
          }
        },
        p = e.f || 0,
        g = e.p || 0,
        u = e.b || 0,
        z = e.l,
        w = e.d,
        M = e.m,
        y = e.n,
        B = 8 * c;
      do {
        if (!z) {
          p = A(l, g, 1);
          var E = A(l, g + 1, 3);
          if (((g += 3), E))
            if (1 == E) ((z = C), (w = V), (M = 9), (y = 5));
            else if (2 == E) {
              var T = A(l, g, 31) + 257,
                G = A(l, g + 10, 15) + 4,
                k = T + A(l, g + 5, 31) + 1;
              g += 14;
              for (var I = new r(k), S = new r(19), D = 0; D < G; ++D) S[s[D]] = A(l, g + 3 * D, 7);
              g += 3 * G;
              for (var O = H(S), P = (1 << O) - 1, U = j(S, O, 1), D = 0; D < k; ) {
                var $ = U[A(l, g, P)];
                g += 15 & $;
                var N = $ >> 4;
                if (N < 16) I[D++] = N;
                else {
                  var _ = 0,
                    W = 0;
                  for (
                    16 == N
                      ? ((W = 3 + A(l, g, 3)), (g += 2), (_ = I[D - 1]))
                      : 17 == N
                        ? ((W = 3 + A(l, g, 7)), (g += 3))
                        : 18 == N && ((W = 11 + A(l, g, 127)), (g += 7));
                    W--;

                  )
                    I[D++] = _;
                }
              }
              var q = I.subarray(0, T),
                K = I.subarray(T);
              ((M = H(q)), (y = H(K)), (z = j(q, M, 1)), (w = j(K, y, 1)));
            } else R(1);
          else {
            var N = b(g) + 4,
              Z = l[N - 4] | (l[N - 3] << 8),
              Q = N + Z;
            if (Q > c) {
              x && R(0);
              break;
            }
            (f && m(u + Z),
              t.set(l.subarray(N, Q), u),
              (e.b = u += Z),
              (e.p = g = 8 * Q),
              (e.f = p));
            continue;
          }
          if (g > B) {
            x && R(0);
            break;
          }
        }
        f && m(u + 131072);
        for (var Y = (1 << M) - 1, J = (1 << y) - 1, X = g; ; X = g) {
          var _ = z[F(l, g) & Y],
            ll = _ >> 4;
          if ((g += 15 & _) > B) {
            x && R(0);
            break;
          }
          if ((_ || R(2), ll < 256)) t[u++] = ll;
          else if (256 == ll) {
            ((X = g), (z = null));
            break;
          } else {
            var le = ll - 254;
            if (ll > 264) {
              var D = ll - 257,
                lt = i[D];
              ((le = A(l, g, (1 << lt) - 1) + v[D]), (g += lt));
            }
            var lr = w[F(l, g) & J],
              lo = lr >> 4;
            (lr || R(3), (g += 15 & lr));
            var K = d[lo];
            if (lo > 3) {
              var lt = a[lo];
              ((K += F(l, g) & ((1 << lt) - 1)), (g += lt));
            }
            if (g > B) {
              x && R(0);
              break;
            }
            f && m(u + 131072);
            var lc = u + le;
            if (u < K) {
              var li = h - K,
                la = Math.min(K, lc);
              for (li + u < 0 && R(3); u < la; ++u) t[u] = o[li + u];
            }
            for (; u < lc; ++u) t[u] = t[u - K];
          }
        }
        ((e.l = z),
          (e.p = X),
          (e.b = u),
          (e.f = p),
          z && ((p = 1), (e.m = M), (e.d = w), (e.n = y)));
      } while (!p);
      return u != t.length && n ? L(t, 0, u) : t.subarray(0, u);
    },
    T = function (l, e, t) {
      t <<= 7 & e;
      var r = (e / 8) | 0;
      ((l[r] |= t), (l[r + 1] |= t >> 8));
    },
    G = function (l, e, t) {
      t <<= 7 & e;
      var r = (e / 8) | 0;
      ((l[r] |= t), (l[r + 1] |= t >> 8), (l[r + 2] |= t >> 16));
    },
    k = function (l, e) {
      for (var t = [], c = 0; c < l.length; ++c) l[c] && t.push({ s: c, f: l[c] });
      var i = t.length,
        a = t.slice();
      if (!i) return { t: $, l: 0 };
      if (1 == i) {
        var s = new r(t[0].s + 1);
        return ((s[t[0].s] = 1), { t: s, l: 1 });
      }
      (t.sort(function (l, e) {
        return l.f - e.f;
      }),
        t.push({ s: -1, f: 25001 }));
      var h = t[0],
        n = t[1],
        v = 0,
        f = 1,
        x = 2;
      for (t[0] = { s: -1, f: h.f + n.f, l: h, r: n }; f != i - 1; )
        ((h = t[t[v].f < t[x].f ? v++ : x++]),
          (n = t[v != f && t[v].f < t[x].f ? v++ : x++]),
          (t[f++] = { s: -1, f: h.f + n.f, l: h, r: n }));
      for (var d = a[0].s, c = 1; c < i; ++c) a[c].s > d && (d = a[c].s);
      var m = new o(d + 1),
        p = I(t[f - 1], m, 0);
      if (p > e) {
        var c = 0,
          g = 0,
          u = p - e,
          j = 1 << u;
        for (
          a.sort(function (l, e) {
            return m[e.s] - m[l.s] || l.f - e.f;
          });
          c < i;
          ++c
        ) {
          var z = a[c].s;
          if (m[z] > e) ((g += j - (1 << (p - m[z]))), (m[z] = e));
          else break;
        }
        for (g >>= u; g > 0; ) {
          var w = a[c].s;
          m[w] < e ? (g -= 1 << (e - m[w]++ - 1)) : ++c;
        }
        for (; c >= 0 && g; --c) {
          var M = a[c].s;
          m[M] == e && (--m[M], ++g);
        }
        p = e;
      }
      return { t: new r(m), l: p };
    },
    I = function (l, e, t) {
      return -1 == l.s ? Math.max(I(l.l, e, t + 1), I(l.r, e, t + 1)) : (e[l.s] = t);
    },
    S = function (l) {
      for (var e = l.length; e && !l[--e]; );
      for (
        var t = new o(++e),
          r = 0,
          c = l[0],
          i = 1,
          a = function (l) {
            t[r++] = l;
          },
          s = 1;
        s <= e;
        ++s
      )
        if (l[s] == c && s != e) ++i;
        else {
          if (!c && i > 2) {
            for (; i > 138; i -= 138) a(32754);
            i > 2 && (a(i > 10 ? ((i - 11) << 5) | 28690 : ((i - 3) << 5) | 12305), (i = 0));
          } else if (i > 3) {
            for (a(c), --i; i > 6; i -= 6) a(8304);
            i > 2 && (a(((i - 3) << 5) | 8208), (i = 0));
          }
          for (; i--; ) a(c);
          ((i = 1), (c = l[s]));
        }
      return { c: t.subarray(0, r), n: e };
    },
    D = function (l, e) {
      for (var t = 0, r = 0; r < e.length; ++r) t += l[r] * e[r];
      return t;
    },
    O = function (l, e, t) {
      var r = t.length,
        o = b(e + 2);
      ((l[o] = 255 & r), (l[o + 1] = r >> 8), (l[o + 2] = 255 ^ l[o]), (l[o + 3] = 255 ^ l[o + 1]));
      for (var c = 0; c < r; ++c) l[o + c + 4] = t[c];
      return (o + 4 + r) * 8;
    },
    P = function (l, e, t, r, c, h, n, v, f, x, d) {
      (T(e, d++, t), ++c[256]);
      for (
        var m,
          p,
          g,
          u,
          C = k(c, 15),
          V = C.t,
          H = C.l,
          A = k(h, 15),
          F = A.t,
          b = A.l,
          L = S(V),
          B = L.c,
          R = L.n,
          E = S(F),
          I = E.c,
          P = E.n,
          U = new o(19),
          $ = 0;
        $ < B.length;
        ++$
      )
        ++U[31 & B[$]];
      for (var $ = 0; $ < I.length; ++$) ++U[31 & I[$]];
      for (var N = k(U, 7), _ = N.t, W = N.l, q = 19; q > 4 && !_[s[q - 1]]; --q);
      var K = (x + 5) << 3,
        Z = D(c, z) + D(h, w) + n,
        Q = D(c, V) + D(h, F) + n + 14 + 3 * q + D(U, _) + 2 * U[16] + 3 * U[17] + 7 * U[18];
      if (f >= 0 && K <= Z && K <= Q) return O(e, d, l.subarray(f, f + x));
      if ((T(e, d, 1 + (Q < Z)), (d += 2), Q < Z)) {
        ((m = j(V, H, 0)), (p = V), (g = j(F, b, 0)), (u = F));
        var Y = j(_, W, 0);
        (T(e, d, R - 257), T(e, d + 5, P - 1), T(e, d + 10, q - 4), (d += 14));
        for (var $ = 0; $ < q; ++$) T(e, d + 3 * $, _[s[$]]);
        d += 3 * q;
        for (var J = [B, I], X = 0; X < 2; ++X)
          for (var ll = J[X], $ = 0; $ < ll.length; ++$) {
            var le = 31 & ll[$];
            (T(e, d, Y[le]),
              (d += _[le]),
              le > 15 && (T(e, d, (ll[$] >> 5) & 127), (d += ll[$] >> 12)));
          }
      } else ((m = M), (p = z), (g = y), (u = w));
      for (var $ = 0; $ < v; ++$) {
        var lt = r[$];
        if (lt > 255) {
          var le = (lt >> 18) & 31;
          (G(e, d, m[le + 257]),
            (d += p[le + 257]),
            le > 7 && (T(e, d, (lt >> 23) & 31), (d += i[le])));
          var lr = 31 & lt;
          (G(e, d, g[lr]), (d += u[lr]), lr > 3 && (G(e, d, (lt >> 5) & 8191), (d += a[lr])));
        } else (G(e, d, m[lt]), (d += p[lt]));
      }
      return (G(e, d, m[256]), d + p[256]);
    },
    U = new c([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
    $ = new r(0),
    N = function (l, e, t, s, h, n) {
      var v = n.z || l.length,
        x = new r(s + v + 5 * (1 + Math.ceil(v / 7e3)) + h),
        d = x.subarray(s, x.length - h),
        p = n.l,
        g = 7 & (n.r || 0);
      if (e) {
        g && (d[0] = n.r >> 3);
        for (
          var u = U[e - 1],
            j = u >> 13,
            z = 8191 & u,
            w = (1 << t) - 1,
            M = n.p || new o(32768),
            C = n.h || new o(w + 1),
            y = Math.ceil(t / 3),
            V = 2 * y,
            H = function (e) {
              return (l[e] ^ (l[e + 1] << y) ^ (l[e + 2] << V)) & w;
            },
            A = new c(25e3),
            F = new o(288),
            B = new o(32),
            R = 0,
            E = 0,
            T = n.i || 0,
            G = 0,
            k = n.w || 0,
            I = 0;
          T + 2 < v;
          ++T
        ) {
          var S = H(T),
            D = 32767 & T,
            $ = C[S];
          if (((M[D] = $), (C[S] = D), k <= T)) {
            var N = v - T;
            if ((R > 7e3 || G > 24576) && (N > 423 || !p)) {
              ((g = P(l, d, 0, A, F, B, E, G, I, T - I, g)), (G = R = E = 0), (I = T));
              for (var _ = 0; _ < 286; ++_) F[_] = 0;
              for (var _ = 0; _ < 30; ++_) B[_] = 0;
            }
            var W = 2,
              q = 0,
              K = z,
              Z = (D - $) & 32767;
            if (N > 2 && S == H(T - Z))
              for (
                var Q = Math.min(j, N) - 1, Y = Math.min(32767, T), J = Math.min(258, N);
                Z <= Y && --K && D != $;

              ) {
                if (l[T + W] == l[T + W - Z]) {
                  for (var X = 0; X < J && l[T + X] == l[T + X - Z]; ++X);
                  if (X > W) {
                    if (((W = X), (q = Z), X > Q)) break;
                    for (var ll = Math.min(Z, X - 2), le = 0, _ = 0; _ < ll; ++_) {
                      var lt = (T - Z + _) & 32767,
                        lr = M[lt],
                        lo = (lt - lr) & 32767;
                      lo > le && ((le = lo), ($ = lt));
                    }
                  }
                }
                (($ = M[(D = $)]), (Z += (D - $) & 32767));
              }
            if (q) {
              A[G++] = 0x10000000 | (f[W] << 18) | m[q];
              var lc = 31 & f[W],
                li = 31 & m[q];
              ((E += i[lc] + a[li]), ++F[257 + lc], ++B[li], (k = T + W), ++R);
            } else ((A[G++] = l[T]), ++F[l[T]]);
          }
        }
        for (T = Math.max(T, k); T < v; ++T) ((A[G++] = l[T]), ++F[l[T]]);
        ((g = P(l, d, p, A, F, B, E, G, I, T - I, g)),
          p ||
            ((n.r = (7 & g) | (d[(g / 8) | 0] << 3)),
            (g -= 7),
            (n.h = C),
            (n.p = M),
            (n.i = T),
            (n.w = k)));
      } else {
        for (var T = n.w || 0; T < v + p; T += 65535) {
          var la = T + 65535;
          (la >= v && ((d[(g / 8) | 0] = p), (la = v)), (g = O(d, g + 1, l.subarray(T, la))));
        }
        n.i = v;
      }
      return L(x, 0, s + b(g) + h);
    },
    _ = (function () {
      for (var l = new Int32Array(256), e = 0; e < 256; ++e) {
        for (var t = e, r = 9; --r; ) t = (1 & t && -0x12477ce0) ^ (t >>> 1);
        l[e] = t;
      }
      return l;
    })(),
    W = function () {
      var l = -1;
      return {
        p: function (e) {
          for (var t = l, r = 0; r < e.length; ++r) t = _[(255 & t) ^ e[r]] ^ (t >>> 8);
          l = t;
        },
        d: function () {
          return ~l;
        },
      };
    },
    q = function (l, e, t, o, c) {
      if (!c && ((c = { l: 1 }), e.dictionary)) {
        var i = e.dictionary.subarray(-32768),
          a = new r(i.length + l.length);
        (a.set(i), a.set(l, i.length), (l = a), (c.w = i.length));
      }
      return N(
        l,
        null == e.level ? 6 : e.level,
        null == e.mem
          ? c.l
            ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(l.length))))
            : 20
          : 12 + e.mem,
        t,
        o,
        c,
      );
    },
    K = function (l, e) {
      var t = {};
      for (var r in l) t[r] = l[r];
      for (var r in e) t[r] = e[r];
      return t;
    },
    Z = function (l, e) {
      return l[e] | (l[e + 1] << 8);
    },
    Q = function (l, e) {
      return (l[e] | (l[e + 1] << 8) | (l[e + 2] << 16) | (l[e + 3] << 24)) >>> 0;
    },
    Y = function (l, e) {
      return Q(l, e) + 0x100000000 * Q(l, e + 4);
    },
    J = function (l, e, t) {
      for (; t; ++e) ((l[e] = t), (t >>>= 8));
    },
    X = function (l, e, t, o) {
      for (var c in l) {
        var i = l[c],
          a = e + c,
          s = o;
        (Array.isArray(i) && ((s = K(o, i[1])), (i = i[0])),
          ArrayBuffer.isView(i)
            ? (t[a] = [i, s])
            : ((t[(a += "/")] = [new r(0), s]), X(i, a, t, o)));
      }
    },
    ll = "u" > typeof TextEncoder && new TextEncoder(),
    le = "u" > typeof TextDecoder && new TextDecoder();
  try {
    le.decode($, { stream: !0 });
  } catch (l) {}
  var lt = function (l) {
    for (var e = "", t = 0; ; ) {
      var r = l[t++],
        o = (r > 127) + (r > 223) + (r > 239);
      if (t + o > l.length) return { s: e, r: L(l, t - 1) };
      o
        ? 3 == o
          ? (e += String.fromCharCode(
              55296 |
                ((r =
                  (((15 & r) << 18) |
                    ((63 & l[t++]) << 12) |
                    ((63 & l[t++]) << 6) |
                    (63 & l[t++])) -
                  65536) >>
                  10),
              56320 | (1023 & r),
            ))
          : 1 & o
            ? (e += String.fromCharCode(((31 & r) << 6) | (63 & l[t++])))
            : (e += String.fromCharCode(((15 & r) << 12) | ((63 & l[t++]) << 6) | (63 & l[t++])))
        : (e += String.fromCharCode(r));
    }
  };
  function lr(l, e) {
    if (e) {
      for (var t = new r(l.length), o = 0; o < l.length; ++o) t[o] = l.charCodeAt(o);
      return t;
    }
    if (ll) return ll.encode(l);
    for (
      var c = l.length,
        i = new r(l.length + (l.length >> 1)),
        a = 0,
        s = function (l) {
          i[a++] = l;
        },
        o = 0;
      o < c;
      ++o
    ) {
      if (a + 5 > i.length) {
        var h = new r(a + 8 + ((c - o) << 1));
        (h.set(i), (i = h));
      }
      var n = l.charCodeAt(o);
      n < 128 || e
        ? s(n)
        : (n < 2048
            ? s(192 | (n >> 6))
            : (n > 55295 && n < 57344
                ? (s(240 | ((n = (65536 + (1047552 & n)) | (1023 & l.charCodeAt(++o))) >> 18)),
                  s(128 | ((n >> 12) & 63)))
                : s(224 | (n >> 12)),
              s(128 | ((n >> 6) & 63))),
          s(128 | (63 & n)));
    }
    return L(i, 0, a);
  }
  var lo = function (l, e, t) {
      var r = Z(l, e + 28),
        o = Z(l, e + 30),
        c = (function (l, e) {
          if (e) {
            for (var t = "", r = 0; r < l.length; r += 16384)
              t += String.fromCharCode.apply(null, l.subarray(r, r + 16384));
            return t;
          }
          if (le) return le.decode(l);
          var o = lt(l),
            c = o.s,
            t = o.r;
          return (t.length && R(8), c);
        })(l.subarray(e + 46, e + 46 + r), !(2048 & Z(l, e + 8))),
        i = e + 46 + r,
        a = lc(l, i, o, t, Q(l, e + 20), Q(l, e + 24), Q(l, e + 42)),
        s = a[0],
        h = a[1],
        n = a[2];
      return [Z(l, e + 10), s, h, c, i + o + Z(l, e + 32), n];
    },
    lc = function (l, e, t, r, o, c, i) {
      var a = 0xffffffff == o,
        s = 0xffffffff == c,
        h = 0xffffffff == i,
        n = e + t;
      if (r && a + s + h) {
        for (; e + 4 < n; e += 4 + Z(l, e + 2))
          if (1 == Z(l, e))
            return [
              a ? Y(l, e + 4 + 8 * s) : o,
              s ? Y(l, e + 4) : c,
              h ? Y(l, e + 4 + 8 * (s + a)) : i,
              1,
            ];
        r < 2 && R(13);
      }
      return [o, c, i, 0];
    },
    li = function (l) {
      var e = 0;
      if (l)
        for (var t in l) {
          var r = l[t].length;
          (r > 65535 && R(9), (e += r + 4));
        }
      return e;
    },
    la = function (l, e, t, r, o, c, i, a) {
      var s = r.length,
        h = t.extra,
        n = a && a.length,
        v = li(h);
      (J(l, e, null != i ? 0x2014b50 : 0x4034b50),
        (e += 4),
        null != i && ((l[e++] = 20), (l[e++] = t.os)),
        (l[e] = 20),
        (e += 2),
        (l[e++] = (t.flag << 1) | (c < 0 && 8)),
        (l[e++] = o && 8),
        (l[e++] = 255 & t.compression),
        (l[e++] = t.compression >> 8));
      var f = new Date(null == t.mtime ? Date.now() : t.mtime),
        x = f.getFullYear() - 1980;
      if (
        ((x < 0 || x > 119) && R(10),
        J(
          l,
          e,
          (x << 25) |
            ((f.getMonth() + 1) << 21) |
            (f.getDate() << 16) |
            (f.getHours() << 11) |
            (f.getMinutes() << 5) |
            (f.getSeconds() >> 1),
        ),
        (e += 4),
        -1 != c && (J(l, e, t.crc), J(l, e + 4, c < 0 ? -c - 2 : c), J(l, e + 8, t.size)),
        J(l, e + 12, s),
        J(l, e + 14, v),
        (e += 16),
        null != i && (J(l, e, n), J(l, e + 6, t.attrs), J(l, e + 10, i), (e += 14)),
        l.set(r, e),
        (e += s),
        v)
      )
        for (var d in h) {
          var m = h[d],
            p = m.length;
          (J(l, e, +d), J(l, e + 2, p), l.set(m, e + 4), (e += 4 + p));
        }
      return (n && (l.set(a, e), (e += n)), e);
    },
    ls = function (l, e, t, r, o) {
      (J(l, e, 0x6054b50), J(l, e + 8, t), J(l, e + 10, t), J(l, e + 12, r), J(l, e + 16, o));
    };
  function lh(l, e) {
    e || (e = {});
    var t = {},
      o = [];
    X(l, "", t, e);
    var c = 0,
      i = 0;
    for (var a in t) {
      var s = t[a],
        h = s[0],
        n = s[1],
        v = 8 * (0 != n.level),
        f = lr(a),
        x = f.length,
        d = n.comment,
        m = d && lr(d),
        p = m && m.length,
        g = li(n.extra);
      x > 65535 && R(11);
      var u = v ? q(h, n || {}, 0, 0) : h,
        j = u.length,
        z = W();
      (z.p(h),
        o.push(
          K(n, {
            size: h.length,
            crc: z.d(),
            c: u,
            f: f,
            m: m,
            u: x != a.length || (m && d.length != p),
            o: c,
            compression: v,
          }),
        ),
        (c += 30 + x + g + j),
        (i += 76 + 2 * (x + g) + (p || 0) + j));
    }
    for (var w = new r(i + 22), M = c, C = i - c, y = 0; y < o.length; ++y) {
      var f = o[y];
      la(w, f.o, f, f.f, f.u, f.c.length);
      var V = 30 + f.f.length + li(f.extra);
      (w.set(f.c, f.o + V),
        la(w, c, f, f.f, f.u, f.c.length, f.o, f.m),
        (c += 16 + V + (f.m ? f.m.length : 0)));
    }
    return (ls(w, c, o.length, C, M), w);
  }
  function ln(l, e) {
    for (var t = {}, o = l.length - 22; 0x6054b50 != Q(l, o); --o)
      (!o || l.length - o > 65558) && R(13);
    var c = Z(l, o + 8);
    if (!c) return {};
    var i = Q(l, o + 16),
      a = 0x7064b50 == Q(l, o - 20);
    if (a) {
      var s = Q(l, o - 12);
      (a = 0x6064b50 == Q(l, s)) && ((c = Q(l, s + 32)), (i = Q(l, s + 48)));
    }
    for (var h = e && e.filter, n = 0; n < c; ++n) {
      var v,
        f = lo(l, i, a),
        x = f[0],
        d = f[1],
        m = f[2],
        p = f[3],
        g = f[4],
        u = f[5],
        j = u + 30 + Z(l, u + 26) + Z(l, u + 28);
      ((i = g),
        (!h || h({ name: p, size: d, originalSize: m, compression: x })) &&
          (x
            ? 8 == x
              ? (t[p] = E(
                  l.subarray(j, j + d),
                  { i: 2 },
                  (v = { out: new r(m) }).out,
                  v && v.dictionary,
                ))
              : R(14, "unknown compression type " + x)
            : (t[p] = L(l, j, j + d))));
    }
    return t;
  }
  "function" == typeof queueMicrotask && queueMicrotask;
};
export default factory;

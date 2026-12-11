// Webpack 99062
const factory = (e, t, r) => {
  "use strict";
  var n = r(47650);
  function a(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var r = 2; r < arguments.length; r++) t += "&args[]=" + encodeURIComponent(arguments[r]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var u = { stream: !0 },
    l = Object.prototype.hasOwnProperty,
    o = new Map();
  function i(e) {
    var t = r(e);
    return "function" != typeof t.then || "fulfilled" === t.status
      ? null
      : (t.then(
          function (e) {
            ((t.status = "fulfilled"), (t.value = e));
          },
          function (e) {
            ((t.status = "rejected"), (t.reason = e));
          },
        ),
        t);
  }
  function s() {}
  function c(e) {
    for (var t = e[1], n = [], a = 0; a < t.length; ) {
      var u = t[a++],
        l = t[a++],
        c = o.get(u);
      void 0 === c
        ? (d.set(u, l),
          (l = r.e(u)),
          n.push(l),
          (c = o.set.bind(o, u, null)),
          l.then(c, s),
          o.set(u, l))
        : null !== c && n.push(c);
    }
    return 4 === e.length
      ? 0 === n.length
        ? i(e[0])
        : Promise.all(n).then(function () {
            return i(e[0]);
          })
      : 0 < n.length
        ? Promise.all(n)
        : null;
  }
  function f(e) {
    var t = r(e[0]);
    if (4 === e.length && "function" == typeof t.then)
      if ("fulfilled" === t.status) t = t.value;
      else throw t.reason;
    return "*" === e[2]
      ? t
      : "" === e[2]
        ? t.__esModule
          ? t.default
          : t
        : l.call(t, e[2])
          ? t[e[2]]
          : void 0;
  }
  var d = new Map(),
    p = r.u;
  r.u = function (e) {
    var t = d.get(e);
    return void 0 !== t ? t : p(e);
  };
  var h = n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    y = Symbol.for("react.transitional.element"),
    g = Symbol.for("react.lazy"),
    _ = Symbol.iterator,
    v = Symbol.asyncIterator,
    m = Array.isArray,
    b = Object.getPrototypeOf,
    P = Object.prototype,
    S = new WeakMap();
  function R(e, t, r) {
    S.has(e) || S.set(e, { id: t, originalBind: e.bind, bound: r });
  }
  var E = Object.prototype,
    T = Array.prototype,
    O = Symbol();
  function j(e, t, r) {
    ((this.status = e), (this.value = t), (this.reason = r));
  }
  function w(e) {
    switch (e.status) {
      case "resolved_model":
        H(e);
        break;
      case "resolved_module":
        B(e);
    }
    switch (e.status) {
      case "fulfilled":
        return e.value;
      case "pending":
      case "pending_weak":
      case "blocked":
      case "halted":
        throw e;
      default:
        throw e.reason;
    }
  }
  function A(e, t, r, n) {
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      "function" == typeof u ? u(r) : X(e, u, r);
    }
  }
  function C(e, t, r) {
    for (var n = 0; n < t.length; n++) {
      var a = t[n];
      "function" == typeof a ? a(r) : Y(e, a.handler, r);
    }
  }
  function M(e, t) {
    var r = t.handler.chunk;
    if (null === r) return null;
    if (r === e) return t.handler;
    if (null !== (t = r.value))
      for (r = 0; r < t.length; r++) {
        var n = t[r];
        if ("function" != typeof n && null !== (n = M(e, n))) return n;
      }
    return null;
  }
  function x(e, t, r, n) {
    switch (t.status) {
      case "fulfilled":
        A(e, r, t.value, t);
        break;
      case "blocked":
        for (var a = 0; a < r.length; a++) {
          var u = r[a];
          if ("function" != typeof u) {
            var l = M(t, u);
            if (null !== l)
              switch (
                (X(e, u, l.value),
                r.splice(a, 1),
                a--,
                null !== n && -1 !== (u = n.indexOf(u)) && n.splice(u, 1),
                t.status)
              ) {
                case "fulfilled":
                  A(e, r, t.value, t);
                  return;
                case "rejected":
                  null !== n && C(e, n, t.reason);
                  return;
              }
          }
        }
      case "pending":
        if (t.value) for (e = 0; e < r.length; e++) t.value.push(r[e]);
        else t.value = r;
        if (t.reason) {
          if (n) for (r = 0; r < n.length; r++) t.reason.push(n[r]);
        } else t.reason = n;
        break;
      case "rejected":
        n && C(e, n, t.reason);
    }
  }
  function N(e, t, r) {
    if ("pending" !== t.status && "pending_weak" !== t.status && "blocked" !== t.status)
      t.reason.error(r);
    else {
      var n = t.reason;
      ((t.status = "rejected"), (t.reason = r), null !== n && C(e, n, r));
    }
  }
  function I(e, t) {
    var r = {};
    return new j("resolved_model", t, ((r[O] = e), r));
  }
  function F(e, t, r) {
    var n = {};
    return new j(
      "resolved_model",
      (r ? '{"done":true,"value":' : '{"done":false,"value":') + t + "}",
      ((n[O] = e), n),
    );
  }
  function L(e, t, r, n) {
    D(e, t, (n ? '{"done":true,"value":' : '{"done":false,"value":') + r + "}");
  }
  function D(e, t, r) {
    if ("pending" !== t.status && "pending_weak" !== t.status) t.reason.enqueueModel(r);
    else {
      var n = t.value,
        a = t.reason;
      ((t.status = "resolved_model"),
        (t.value = r),
        ((r = {})[O] = e),
        (t.reason = r),
        null !== n && (H(t), x(e, t, n, a)));
    }
  }
  function U(e, t, r) {
    if ("pending" === t.status || "pending_weak" === t.status || "blocked" === t.status) {
      var n = t.value,
        a = t.reason;
      ((t.status = "resolved_module"),
        (t.value = r),
        (t.reason = null),
        null !== n && (B(t), x(e, t, n, a)));
    }
  }
  ((j.prototype = Object.create(Promise.prototype)),
    Object.defineProperty(j.prototype, "then", {
      writable: !0,
      enumerable: !0,
      configurable: !0,
      value: function (e, t) {
        switch (this.status) {
          case "resolved_model":
            H(this);
            break;
          case "resolved_module":
            B(this);
        }
        switch (this.status) {
          case "fulfilled":
            "function" == typeof e && e(this.value);
            break;
          case "pending":
          case "pending_weak":
          case "blocked":
            ("function" == typeof e &&
              (null === this.value && (this.value = []), this.value.push(e)),
              "function" == typeof t &&
                (null === this.reason && (this.reason = []), this.reason.push(t)));
            break;
          case "halted":
            break;
          default:
            "function" == typeof t && t(this.reason);
        }
      },
    }));
  var k = null;
  function H(e) {
    var t = k;
    k = null;
    var r = e.value,
      n = e.reason[O];
    ((e.status = "blocked"), (e.value = null), (e.reason = null));
    try {
      var a = ey(n, r);
      if (((r = k), null !== r)) {
        if (r.errored) {
          "blocked" === e.status && N(n, e, r.reason);
          return;
        }
        ((r.value = a), (r.chunk = e));
      }
      var u = e.value,
        l = e.reason;
      if (((e.value = null), (e.reason = null), null !== u)) {
        for (var o = null, i = null, s = 0; s < u.length; s++) {
          var c = u[s];
          if ("function" != typeof c && null !== M(e, c)) {
            if ((null === o && (o = []), o.push(c), null !== l)) {
              var f = l.indexOf(c);
              -1 !== f && l.splice(f, 1);
            }
          } else (null === i && (i = []), i.push(c));
        }
        if ((null !== i && ((e.value = i), (e.reason = l)), null !== o))
          for (u = 0; u < o.length; u++) X(n, o[u], a);
      }
      "blocked" !== e.status || (null !== r && 0 < r.deps) || q(n, e, a, null);
    } catch (t) {
      ((e.status = "rejected"), (e.reason = t));
    } finally {
      k = t;
    }
  }
  function B(e) {
    try {
      var t = f(e.value);
      ((e.status = "fulfilled"), (e.value = t), (e.reason = null));
    } catch (t) {
      ((e.status = "rejected"), (e.reason = t));
    }
  }
  function V(e, t) {
    ((e._closed = !0),
      (e._closedReason = t),
      e._chunks.forEach(function (r) {
        "pending" === r.status
          ? N(e, r, t)
          : "fulfilled" === r.status && null !== r.reason && r.reason.error(t);
      }));
  }
  function $(e) {
    return { $$typeof: g, _payload: e, _init: w };
  }
  function K(e, t) {
    var r = e._chunks,
      n = r.get(t);
    return (
      n ||
        ((n = e._closed
          ? e._allowPartialStream
            ? new j("halted", null, null)
            : new j("rejected", null, e._closedReason)
          : new j("pending", null, null)),
        r.set(t, n)),
      n
    );
  }
  function q(e, t, r, n) {
    var a = t.value;
    ((t.status = "fulfilled"), (t.value = r), (t.reason = n), null !== a && A(e, a, r, t));
  }
  function G(e, t) {
    if (0 === t.deps && !t.errored) {
      var r = t.chunk;
      null !== r && "blocked" === r.status && q(e, r, t.value, t.reason);
    }
  }
  function X(e, t, r) {
    var n = t.handler,
      u = t.parentObject,
      o = t.key,
      i = t.map,
      s = t.path;
    try {
      for (var c = 1; c < s.length; c++) {
        for (; "object" == typeof r && null !== r && r.$$typeof === g; ) {
          var f = r._payload;
          if (f === n.chunk) r = n.value;
          else {
            switch (f.status) {
              case "resolved_model":
                H(f);
                break;
              case "resolved_module":
                B(f);
            }
            switch (f.status) {
              case "fulfilled":
                r = f.value;
                continue;
              case "blocked":
                var d = M(f, t);
                if (null !== d) {
                  r = d.value;
                  continue;
                }
              case "pending":
              case "pending_weak":
                (s.splice(0, c - 1),
                  null === f.value ? (f.value = [t]) : f.value.push(t),
                  null === f.reason ? (f.reason = [t]) : f.reason.push(t));
                return;
              case "halted":
                return;
              default:
                Y(e, t.handler, f.reason);
                return;
            }
          }
        }
        var p = s[c];
        if ("object" == typeof r && null !== r && l.call(r, p)) r = r[p];
        else throw Error(a(570));
      }
      for (; "object" == typeof r && null !== r && r.$$typeof === g; ) {
        var h = r._payload;
        if (h === n.chunk) r = n.value;
        else {
          switch (h.status) {
            case "resolved_model":
              H(h);
              break;
            case "resolved_module":
              B(h);
          }
          if ("fulfilled" === h.status) {
            r = h.value;
            continue;
          }
          break;
        }
      }
      var _ = i(e, r, u, o);
      if (
        ("__proto__" !== o && (u[o] = _),
        "" === o && null === n.value && (n.value = _),
        u[0] === y && "object" == typeof n.value && null !== n.value && n.value.$$typeof === y)
      ) {
        var v = n.value;
        "3" === o && (v.props = _);
      }
    } catch (r) {
      Y(e, t.handler, r);
      return;
    }
    (n.deps--, G(e, n));
  }
  function Y(e, t, r) {
    t.errored ||
      ((t.errored = !0),
      (t.value = null),
      (t.reason = r),
      null !== (t = t.chunk) && "blocked" === t.status && N(e, t, r));
  }
  function W(e, t, r, n, a, u) {
    return (
      k
        ? ((n = k), n.deps++)
        : (n = k = { parent: null, chunk: null, value: null, reason: null, deps: 1, errored: !1 }),
      (t = { handler: n, parentObject: t, key: r, map: a, path: u }),
      null === e.value ? (e.value = [t]) : e.value.push(t),
      null === e.reason ? (e.reason = [t]) : e.reason.push(t),
      null
    );
  }
  function z(e, t, r, n) {
    if ("then" === n) return null;
    var u = t.id;
    if ("string" != typeof u) return null;
    if (!e._serverReferenceConfig)
      return (function (e, t) {
        function r() {
          var e = Array.prototype.slice.call(arguments);
          return a
            ? "fulfilled" === a.status
              ? t(n, a.value.concat(e))
              : Promise.resolve(a).then(function (r) {
                  return t(n, r.concat(e));
                })
            : t(n, e);
        }
        var n = e.id,
          a = e.bound;
        return (R(r, n, a), r);
      })(t, e._callServer);
    var l = (function (e, t) {
        var r = "",
          n = e[t];
        if (n) r = n.name;
        else {
          var u = t.lastIndexOf("#");
          if ((-1 !== u && ((r = t.slice(u + 1)), (n = e[t.slice(0, u)])), !n))
            throw Error(a(589, t));
        }
        return n.async ? [n.id, n.chunks, r, 1] : [n.id, n.chunks, r];
      })(e._serverReferenceConfig, u),
      o = t.bound;
    if ((t = c(l))) o instanceof j && (t = Promise.all([t, o]));
    else {
      if (!(o instanceof j)) return (R((t = f(l)), u, o), t);
      t = Promise.resolve(o);
    }
    if (k) {
      var i = k;
      i.deps++;
    } else i = k = { parent: null, chunk: null, value: null, reason: null, deps: 1, errored: !1 };
    return (
      t.then(
        function () {
          var t = f(l);
          if (o) {
            var a = o.value;
            ((a = m(a) ? a.slice(0) : []).unshift(null), (t = t.bind.apply(t, a)));
          }
          (R(t, u, o),
            "__proto__" !== n && (r[n] = t),
            "" === n && null === i.value && (i.value = t),
            r[0] === y &&
              "object" == typeof i.value &&
              null !== i.value &&
              i.value.$$typeof === y &&
              ((a = i.value), "3" === n) &&
              (a.props = t),
            i.deps--,
            G(e, i));
        },
        function (t) {
          if (!i.errored) {
            var r = i;
            ((r.errored = !0),
              (r.value = null),
              (r.reason = t),
              null !== (r = i.chunk) && "blocked" === r.status && N(e, r, t));
          }
        },
      ),
      null
    );
  }
  var Q = [];
  function J(e, t, r, n, u) {
    var o = parseInt(t, 16);
    switch (((t = -1 === t.indexOf(":") ? Q : t.split(":")), (o = K(e, o)).status)) {
      case "resolved_model":
        H(o);
        break;
      case "resolved_module":
        B(o);
    }
    switch (o.status) {
      case "fulfilled":
        o = o.value;
        for (var i = 1; i < t.length; i++) {
          for (; "object" == typeof o && null !== o && o.$$typeof === g; ) {
            switch ((o = o._payload).status) {
              case "resolved_model":
                H(o);
                break;
              case "resolved_module":
                B(o);
            }
            switch (o.status) {
              case "fulfilled":
                o = o.value;
                break;
              case "blocked":
              case "pending":
              case "pending_weak":
                return W(o, r, n, e, u, t.slice(i - 1));
              case "halted":
                return (
                  k
                    ? ((e = k), e.deps++)
                    : (k = {
                        parent: null,
                        chunk: null,
                        value: null,
                        reason: null,
                        deps: 1,
                        errored: !1,
                      }),
                  null
                );
              default:
                return (
                  k
                    ? (((e = k).errored = !0), (e.value = null), (e.reason = o.reason))
                    : (k = {
                        parent: null,
                        chunk: null,
                        value: null,
                        reason: o.reason,
                        deps: 0,
                        errored: !0,
                      }),
                  null
                );
            }
          }
          var s = t[i];
          if ("object" != typeof o || null === o || (b(o) !== E && b(o) !== T) || !l.call(o, s))
            throw Error(a(570));
          o = o[s];
        }
        for (; "object" == typeof o && null !== o && o.$$typeof === g; ) {
          switch ((t = o._payload).status) {
            case "resolved_model":
              H(t);
              break;
            case "resolved_module":
              B(t);
          }
          if ("fulfilled" === t.status) {
            o = t.value;
            continue;
          }
          break;
        }
        return u(e, o, r, n);
      case "pending":
      case "pending_weak":
      case "blocked":
        return W(o, r, n, e, u, t);
      case "halted":
        return (
          k
            ? ((e = k), e.deps++)
            : (k = { parent: null, chunk: null, value: null, reason: null, deps: 1, errored: !1 }),
          null
        );
      default:
        return (
          k
            ? (((e = k).errored = !0), (e.value = null), (e.reason = o.reason))
            : (k = {
                parent: null,
                chunk: null,
                value: null,
                reason: o.reason,
                deps: 0,
                errored: !0,
              }),
          null
        );
    }
  }
  function Z(e, t) {
    return new Map(t);
  }
  function ee(e, t) {
    return new Set(t);
  }
  function et(e, t) {
    return new Blob(t.slice(1), { type: t[0] });
  }
  function er(e, t) {
    e = new FormData();
    for (var r = 0; r < t.length; r++) e.append(t[r][0], t[r][1]);
    return e;
  }
  function en(e, t) {
    return t[Symbol.iterator]();
  }
  function ea(e, t, r, n) {
    return "then" === n && "function" == typeof t ? null : t;
  }
  function eu() {
    throw Error(a(466));
  }
  function el(e, t, r, n, a, u, l, o) {
    var i = new Map();
    ((this._bundlerConfig = e),
      (this._serverReferenceConfig = t),
      (this._moduleLoading = r),
      (this._callServer = void 0 !== n ? n : eu),
      (this._encodeFormAction = a),
      (this._nonce = u),
      (this._chunks = i),
      (this._stringDecoder = (function () {
        return new TextDecoder("utf-8", {
          ignoreBOM: 0 < arguments.length && void 0 !== arguments[0] && arguments[0],
        });
      })(!0)),
      (this._closed = !1),
      (this._closedReason = null),
      (this._allowPartialStream = o),
      (this._tempRefs = l));
  }
  function eo(e, t, r) {
    var n = (e = e._chunks).get(t);
    n && "pending" !== n.status
      ? n.reason.enqueueValue(r)
      : ((r = new j("fulfilled", r, null)), e.set(t, r));
  }
  function ei(e, t, r, n) {
    var a = e._chunks,
      u = a.get(t);
    u
      ? "pending" === u.status &&
        ((t = u.value),
        (u.status = "fulfilled"),
        (u.value = r),
        (u.reason = n),
        null !== t && A(e, t, u.value, u))
      : ((e = new j("fulfilled", r, n)), a.set(t, e));
  }
  function es(e, t, r) {
    var n = null,
      a = !1;
    r = new ReadableStream({
      type: r,
      start: function (e) {
        n = e;
      },
    });
    var u = null;
    ei(e, t, r, {
      enqueueValue: function (e) {
        null === u
          ? n.enqueue(e)
          : u.then(function () {
              n.enqueue(e);
            });
      },
      enqueueModel: function (t) {
        if (null === u) {
          var r = I(e, t);
          (H(r),
            "fulfilled" === r.status
              ? n.enqueue(r.value)
              : (r.then(
                  function (e) {
                    return n.enqueue(e);
                  },
                  function (e) {
                    return n.error(e);
                  },
                ),
                (u = r)));
        } else {
          r = u;
          var a = new j("pending", null, null);
          (a.then(
            function (e) {
              return n.enqueue(e);
            },
            function (e) {
              return n.error(e);
            },
          ),
            (u = a),
            r.then(function () {
              (u === a && (u = null), D(e, a, t));
            }));
        }
      },
      close: function () {
        if (!a)
          if (((a = !0), null === u)) n.close();
          else {
            var e = u;
            ((u = null),
              e.then(function () {
                return n.close();
              }));
          }
      },
      error: function (e) {
        if (!a)
          if (((a = !0), null === u)) n.error(e);
          else {
            var t = u;
            ((u = null),
              t.then(function () {
                return n.error(e);
              }));
          }
      },
    });
  }
  function ec() {
    return this;
  }
  function ef(e, t, r) {
    var n = [],
      u = !1,
      l = 0,
      o = {};
    ((o[v] = function () {
      var e,
        t = 0;
      return (
        ((e = {
          next: (e = function (e) {
            if (void 0 !== e) throw Error(a(524));
            if (t === n.length) {
              if (u) return new j("fulfilled", { done: !0, value: void 0 }, null);
              n[t] = new j("pending", null, null);
            }
            return n[t++];
          }),
        })[v] = ec),
        e
      );
    }),
      ei(e, t, r ? o[v]() : o, {
        enqueueValue: function (t) {
          if (l === n.length) n[l] = new j("fulfilled", { done: !1, value: t }, null);
          else {
            var r = n[l],
              a = r.value,
              u = r.reason;
            ((r.status = "fulfilled"),
              (r.value = { done: !1, value: t }),
              (r.reason = null),
              null !== a && x(e, r, a, u));
          }
          l++;
        },
        enqueueModel: function (t) {
          (l === n.length ? (n[l] = F(e, t, !1)) : L(e, n[l], t, !1), l++);
        },
        close: function (t) {
          if (!u)
            for (
              u = !0, l === n.length ? (n[l] = F(e, t, !0)) : L(e, n[l], t, !0), l++;
              l < n.length;

            )
              L(e, n[l++], '"$undefined"', !0);
        },
        error: function (t) {
          if (!u)
            for (u = !0, l === n.length && (n[l] = new j("pending", null, null)); l < n.length; )
              N(e, n[l++], t);
        },
      }));
  }
  function ed() {
    var e = Error(a(441));
    return ((e.stack = "Error: " + e.message), e);
  }
  function ep(e, t) {
    for (var r = e.length, n = t.length, a = 0; a < r; a++) n += e[a].byteLength;
    n = new Uint8Array(n);
    for (var u = (a = 0); u < r; u++) {
      var l = e[u];
      (n.set(l, a), (a += l.byteLength));
    }
    return (n.set(t, a), n);
  }
  function eh(e, t, r, n, a, u) {
    eo(
      e,
      t,
      (a = new a(
        (r = 0 === r.length && 0 == n.byteOffset % u ? n : ep(r, n)).buffer,
        r.byteOffset,
        r.byteLength / u,
      )),
    );
  }
  function ey(e, t) {
    return (function e(t, r, n, u) {
      if ("string" == typeof r)
        return "$" === r[0]
          ? (function (e, t, r, n) {
              if ("$" === n[0]) {
                if ("$" === n)
                  return (
                    null !== k &&
                      "0" === r &&
                      (k = {
                        parent: k,
                        chunk: null,
                        value: null,
                        reason: null,
                        deps: 0,
                        errored: !1,
                      }),
                    y
                  );
                switch (n[1]) {
                  case "$":
                    return n.slice(1);
                  case "L":
                    return $((e = K(e, (t = parseInt(n.slice(2), 16)))));
                  case "@":
                    return K(e, (t = parseInt(n.slice(2), 16)));
                  case "w":
                  case "H":
                  case "u":
                    return;
                  case "S":
                    return Symbol.for(n.slice(2));
                  case "h":
                    return J(e, (n = n.slice(2)), t, r, z);
                  case "T":
                    if (((t = "$" + n.slice(2)), null == (e = e._tempRefs))) throw Error(a(511));
                    return e.get(t);
                  case "Q":
                    return J(e, (n = n.slice(2)), t, r, Z);
                  case "W":
                    return J(e, (n = n.slice(2)), t, r, ee);
                  case "B":
                    return J(e, (n = n.slice(2)), t, r, et);
                  case "K":
                    return J(e, (n = n.slice(2)), t, r, er);
                  case "Z":
                    return ed();
                  case "i":
                    return J(e, (n = n.slice(2)), t, r, en);
                  case "I":
                    return 1 / 0;
                  case "-":
                    return "$-0" === n ? -0 : -1 / 0;
                  case "N":
                    return 0 / 0;
                  case "D":
                    return new Date(Date.parse(n.slice(2)));
                  case "n":
                    return BigInt(n.slice(2));
                  default:
                    return J(e, (n = n.slice(1)), t, r, ea);
                }
              }
              return n;
            })(t, n, u, r)
          : r;
      if ("object" != typeof r || null === r) return r;
      if (m(r)) {
        for (var o = 0; o < r.length; o++) r[o] = e(t, r[o], r, "" + o);
        return r[0] === y
          ? (r[0] === y
              ? ((t = { $$typeof: y, type: r[1], key: r[2], ref: null, props: r[3] }),
                null !== k &&
                  ((k = (r = k).parent),
                  r.errored
                    ? (t = $((t = new j("rejected", null, r.reason))))
                    : 0 < r.deps &&
                      ((o = new j("blocked", null, null)),
                      (r.value = t),
                      (r.chunk = o),
                      (t = $(o)))))
              : (t = r),
            t)
          : r;
      }
      for (o in r)
        l.call(r, o) &&
          ("__proto__" === o
            ? delete r[o]
            : void 0 !== (n = e(t, r[o], r, o))
              ? (r[o] = n)
              : delete r[o]);
      return r;
    })(e, (t = JSON.parse(t)), { "": t }, "");
  }
  function eg(e) {
    e._allowPartialStream
      ? ((e._closed = !0),
        e._chunks.forEach(function (e) {
          "pending" === e.status
            ? ((e.status = "halted"), (e.value = null), (e.reason = null))
            : "fulfilled" === e.status && null !== e.reason && e.reason.close('"$undefined"');
        }))
      : V(e, Error(a(412)));
  }
  function e_(e) {
    return new el(
      null,
      null,
      null,
      e && e.callServer ? e.callServer : void 0,
      void 0,
      void 0,
      e && e.temporaryReferences ? e.temporaryReferences : void 0,
      !!e && !!e.unstable_allowPartialStream && e.unstable_allowPartialStream,
    );
  }
  function ev(e, t, r) {
    function n(t) {
      V(e, t);
    }
    var l = { _rowState: 0, _rowID: 0, _rowTag: 0, _rowLength: 0, _buffer: [] },
      o = t.getReader();
    o.read()
      .then(function t(i) {
        var s = i.value;
        if (i.done) return r();
        var f = 0,
          d = l._rowState;
        i = l._rowID;
        for (var p = l._rowTag, y = l._rowLength, g = l._buffer, _ = s.length; f < _; ) {
          var v = -1;
          switch (d) {
            case 0:
              58 === (v = s[f++]) ? (d = 1) : (i = (i << 4) | (96 < v ? v - 87 : v - 48));
              continue;
            case 1:
              84 === (d = s[f]) ||
              65 === d ||
              79 === d ||
              111 === d ||
              98 === d ||
              85 === d ||
              83 === d ||
              115 === d ||
              76 === d ||
              108 === d ||
              71 === d ||
              103 === d ||
              77 === d ||
              109 === d ||
              86 === d
                ? ((p = d), (d = 2), f++)
                : (64 < d && 91 > d) || 35 === d || 114 === d || 120 === d
                  ? ((p = d), (d = 3), f++)
                  : ((p = 0), (d = 3));
              continue;
            case 2:
              44 === (v = s[f++]) ? (d = 4) : (y = (y << 4) | (96 < v ? v - 87 : v - 48));
              continue;
            case 3:
              v = s.indexOf(10, f);
              break;
            case 4:
              (v = f + y) > s.length && (v = -1);
          }
          var m = s.byteOffset + f;
          if (-1 < v)
            ((y = new Uint8Array(s.buffer, m, v - f)),
              98 === p
                ? eo(e, i, v === _ ? y : y.slice())
                : (function (e, t, r, n, l, o) {
                    switch (n) {
                      case 65:
                        eo(e, r, ep(l, o).buffer);
                        return;
                      case 79:
                        eh(e, r, l, o, Int8Array, 1);
                        return;
                      case 111:
                        eo(e, r, 0 === l.length ? o : ep(l, o));
                        return;
                      case 85:
                        eh(e, r, l, o, Uint8ClampedArray, 1);
                        return;
                      case 83:
                        eh(e, r, l, o, Int16Array, 2);
                        return;
                      case 115:
                        eh(e, r, l, o, Uint16Array, 2);
                        return;
                      case 76:
                        eh(e, r, l, o, Int32Array, 4);
                        return;
                      case 108:
                        eh(e, r, l, o, Uint32Array, 4);
                        return;
                      case 71:
                        eh(e, r, l, o, Float32Array, 4);
                        return;
                      case 103:
                        eh(e, r, l, o, Float64Array, 8);
                        return;
                      case 77:
                        eh(e, r, l, o, BigInt64Array, 8);
                        return;
                      case 109:
                        eh(e, r, l, o, BigUint64Array, 8);
                        return;
                      case 86:
                        eh(e, r, l, o, DataView, 1);
                        return;
                    }
                    t = e._stringDecoder;
                    for (var i = "", s = 0; s < l.length; s++) i += t.decode(l[s], u);
                    switch (((l = i += t.decode(o)), n)) {
                      case 73:
                        !(function (e, t, r) {
                          var n = e._chunks,
                            u = n.get(t),
                            l = k;
                          k = null;
                          try {
                            var o = ey(e, r);
                            if (null !== k) throw Error(a(608));
                          } finally {
                            k = l;
                          }
                          var i = (function (e, t) {
                            if (e) {
                              var r = e[t[0]];
                              if ((e = r && r[t[2]])) r = e.name;
                              else {
                                if (!(e = r && r["*"])) throw Error(a(588, t[0]));
                                r = t[2];
                              }
                              return 4 === t.length ? [e.id, e.chunks, r, 1] : [e.id, e.chunks, r];
                            }
                            return t;
                          })(e._bundlerConfig, o);
                          if ((r = c(i))) {
                            if (u) {
                              var s = u;
                              s.status = "blocked";
                            } else ((s = new j("blocked", null, null)), n.set(t, s));
                            r.then(
                              function () {
                                return U(e, s, i);
                              },
                              function (t) {
                                return N(e, s, t);
                              },
                            );
                          } else
                            u ? U(e, u, i) : ((u = new j("resolved_module", i, null)), n.set(t, u));
                        })(e, r, l);
                        break;
                      case 72:
                        switch (((r = l[0]), (e = ey(e, (l = l.slice(1)))), (l = h.d), r)) {
                          case "D":
                            l.D(e);
                            break;
                          case "C":
                            "string" == typeof e ? l.C(e) : l.C(e[0], e[1]);
                            break;
                          case "L":
                            ((r = e[0]), (n = e[1]), 3 === e.length ? l.L(r, n, e[2]) : l.L(r, n));
                            break;
                          case "m":
                            "string" == typeof e ? l.m(e) : l.m(e[0], e[1]);
                            break;
                          case "X":
                            "string" == typeof e ? l.X(e) : l.X(e[0], e[1]);
                            break;
                          case "S":
                            "string" == typeof e
                              ? l.S(e)
                              : l.S(
                                  e[0],
                                  0 === e[1] ? void 0 : e[1],
                                  3 === e.length ? e[2] : void 0,
                                );
                            break;
                          case "M":
                            "string" == typeof e ? l.M(e) : l.M(e[0], e[1]);
                        }
                        break;
                      case 69:
                        ((o = (n = e._chunks).get(r)),
                          (l = JSON.parse(l)),
                          ((t = ed()).digest = l.digest),
                          o ? N(e, o, t) : ((e = new j("rejected", null, t)), n.set(r, e)));
                        break;
                      case 84:
                        (n = (e = e._chunks).get(r)) && "pending" !== n.status
                          ? n.reason.enqueueValue(l)
                          : ((l = new j("fulfilled", l, null)), e.set(r, l));
                        break;
                      case 78:
                      case 68:
                      case 74:
                      case 87:
                        throw Error(a(504));
                      case 82:
                        es(e, r, void 0);
                        break;
                      case 114:
                        es(e, r, "bytes");
                        break;
                      case 88:
                        ef(e, r, !1);
                        break;
                      case 120:
                        ef(e, r, !0);
                        break;
                      case 67:
                        (r = e._chunks.get(r)) &&
                          "fulfilled" === r.status &&
                          r.reason.close("" === l ? '"$undefined"' : l);
                        break;
                      default:
                        (o = (n = e._chunks).get(r)) ? D(e, o, l) : ((e = I(e, l)), n.set(r, e));
                    }
                  })(e, l, i, p, g, y),
              (f = v),
              3 === d && f++,
              (y = i = p = d = 0),
              (g.length = 0));
          else {
            ((s = new Uint8Array(s.buffer, m, s.byteLength - f)),
              98 === p ? ((y -= s.byteLength), eo(e, i, s)) : (g.push(s), (y -= s.byteLength)));
            break;
          }
        }
        return (
          (l._rowState = d),
          (l._rowID = i),
          (l._rowTag = p),
          (l._rowLength = y),
          o.read().then(t).catch(n)
        );
      })
      .catch(n);
  }
  ((t.createFromFetch = function (e, t) {
    var r = e_(t);
    return (
      e.then(
        function (e) {
          ev(r, e.body, eg.bind(null, r));
        },
        function (e) {
          V(r, e);
        },
      ),
      K(r, 0)
    );
  }),
    (t.createFromReadableStream = function (e, t) {
      return (ev((t = e_(t)), e, eg.bind(null, t)), K(t, 0));
    }),
    (t.createServerReference = function (e, t) {
      function r() {
        var r = Array.prototype.slice.call(arguments);
        return t(e, r);
      }
      return (R(r, e, null), r);
    }),
    (t.createTemporaryReferenceSet = function () {
      return new Map();
    }),
    (t.encodeReply = function (e, t) {
      return new Promise(function (r, n) {
        !(function (e, t, r, n, u) {
          function l() {
            null !== j && j.abort("The reply ended.");
          }
          function o(e) {
            ((O = !0), l(), r(e));
          }
          function i(e) {
            ((O = !0), l(), n(e));
          }
          function s(e, t) {
            t = new Blob([new Uint8Array(t.buffer, t.byteOffset, t.byteLength)]);
            var r = p++;
            return (
              null === R && (R = new FormData()),
              R.append("" + r, t),
              "$" + e + r.toString(16)
            );
          }
          function c(e, r) {
            if (null === r) return null;
            if ("object" == typeof r) {
              switch (r.$$typeof) {
                case y:
                  if (void 0 !== t && -1 === e.indexOf(":")) {
                    var n,
                      u,
                      l,
                      d,
                      O,
                      j,
                      w = E.get(this);
                    if (void 0 !== w) return (t.set(w + ":" + e, r), "$T");
                  }
                  if (void 0 !== t && T === r) return ((T = null), "$T");
                  throw Error(a(510, ""));
                case g:
                  w = r._payload;
                  var A = r._init;
                  (null === R && (R = new FormData()), h++);
                  try {
                    var C = A(w),
                      M = p++,
                      x = f(C, M);
                    return (R.append("" + M, x), "$" + M.toString(16));
                  } catch (e) {
                    if ("object" == typeof e && null !== e && "function" == typeof e.then) {
                      h++;
                      var N = p++;
                      return (
                        (w = function () {
                          try {
                            var e = f(r, N),
                              t = R;
                            (t.append("" + N, e), h--, 0 === h && o(t));
                          } catch (e) {
                            i(e);
                          }
                        }),
                        e.then(w, w),
                        "$" + N.toString(16)
                      );
                    }
                    return (i(e), null);
                  } finally {
                    h--;
                  }
              }
              if (((w = E.get(r)), "function" == typeof r.then)) {
                if (void 0 !== w)
                  if (T !== r) return w;
                  else T = null;
                (null === R && (R = new FormData()), h++);
                var I = p++;
                return (
                  (e = "$@" + I.toString(16)),
                  E.set(r, e),
                  r.then(function (e) {
                    try {
                      var t = E.get(e),
                        r = void 0 !== t ? JSON.stringify(t) : f(e, I);
                      ((e = R).append("" + I, r), h--, 0 === h && o(e));
                    } catch (e) {
                      i(e);
                    }
                  }, i),
                  e
                );
              }
              if (void 0 !== w)
                if (T !== r) return w;
                else T = null;
              else
                -1 === e.indexOf(":") &&
                  void 0 !== (w = E.get(this)) &&
                  ((e = w + ":" + e), E.set(r, e), void 0 !== t && t.set(e, r));
              if (m(r)) return r;
              if (r instanceof FormData) {
                null === R && (R = new FormData());
                var F = R,
                  L = "_" + (e = p++) + "_";
                return (
                  r.forEach(function (e, t) {
                    F.append(L + t, e);
                  }),
                  "$K" + e.toString(16)
                );
              }
              if (r instanceof Map)
                return (
                  (e = p++),
                  (w = f(Array.from(r), e)),
                  null === R && (R = new FormData()),
                  R.append("" + e, w),
                  "$Q" + e.toString(16)
                );
              if (r instanceof Set)
                return (
                  (e = p++),
                  (w = f(Array.from(r), e)),
                  null === R && (R = new FormData()),
                  R.append("" + e, w),
                  "$W" + e.toString(16)
                );
              if (r instanceof ArrayBuffer)
                return (
                  (e = new Blob([r])),
                  (w = p++),
                  null === R && (R = new FormData()),
                  R.append("" + w, e),
                  "$A" + w.toString(16)
                );
              if (r instanceof Int8Array) return s("O", r);
              if (r instanceof Uint8Array) return s("o", r);
              if (r instanceof Uint8ClampedArray) return s("U", r);
              if (r instanceof Int16Array) return s("S", r);
              if (r instanceof Uint16Array) return s("s", r);
              if (r instanceof Int32Array) return s("L", r);
              if (r instanceof Uint32Array) return s("l", r);
              if (r instanceof Float32Array) return s("G", r);
              if (r instanceof Float64Array) return s("g", r);
              if (r instanceof BigInt64Array) return s("M", r);
              if (r instanceof BigUint64Array) return s("m", r);
              if (r instanceof DataView) return s("V", r);
              if ("function" == typeof Blob && r instanceof Blob)
                return (
                  null === R && (R = new FormData()),
                  (e = p++),
                  R.append("" + e, r),
                  "$B" + e.toString(16)
                );
              if (
                (e =
                  null === (n = r) || "object" != typeof n
                    ? null
                    : "function" == typeof (n = (_ && n[_]) || n["@@iterator"])
                      ? n
                      : null)
              )
                return (w = e.call(r)) === r
                  ? ((e = p++),
                    (w = f(Array.from(w), e)),
                    null === R && (R = new FormData()),
                    R.append("" + e, w),
                    "$i" + e.toString(16))
                  : Array.from(w);
              if ("function" == typeof ReadableStream && r instanceof ReadableStream)
                return (function (e) {
                  try {
                    var t,
                      r,
                      n,
                      a,
                      u,
                      l,
                      s,
                      f,
                      d,
                      y = e.getReader({ mode: "byob" });
                  } catch (u) {
                    return (
                      (t = e.getReader()),
                      null === R && (R = new FormData()),
                      (r = R),
                      h++,
                      (a = "S" + (n = p++)),
                      t.read().then(function e(n) {
                        if (n.done) (r.append(a, "C"), 0 == --h && o(r));
                        else
                          try {
                            var u = JSON.stringify(n.value, c);
                            (r.append(a, u), t.read().then(e, i));
                          } catch (e) {
                            i(e);
                          }
                      }, i),
                      "$R" + n.toString(16)
                    );
                  }
                  return (
                    (u = y),
                    null === R && (R = new FormData()),
                    (l = R),
                    h++,
                    (s = p++),
                    (f = []),
                    (d = "S" + s),
                    u.read(new Uint8Array(1024)).then(function e(t) {
                      t.done
                        ? ((t = p++),
                          l.append("" + t, new Blob(f)),
                          l.append(d, '"$o' + t.toString(16) + '"'),
                          l.append(d, "C"),
                          0 == --h && o(l))
                        : (f.push(t.value), u.read(new Uint8Array(1024)).then(e, i));
                    }, i),
                    "$r" + s.toString(16)
                  );
                })(r);
              if ("function" == typeof (e = r[v]))
                return (
                  (u = r),
                  (l = e.call(r)),
                  null === R && (R = new FormData()),
                  (d = R),
                  h++,
                  (O = p++),
                  (u = u === l),
                  (j = "S" + O),
                  l.next().then(function e(t) {
                    if (t.done) {
                      if (void 0 === t.value) d.append(j, "C");
                      else
                        try {
                          var r = JSON.stringify(t.value, c);
                          d.append(j, "C" + r);
                        } catch (e) {
                          i(e);
                          return;
                        }
                      0 == --h && o(d);
                    } else
                      try {
                        var n = JSON.stringify(t.value, c);
                        (d.append(j, n), l.next().then(e, i));
                      } catch (e) {
                        i(e);
                      }
                  }, i),
                  "$" + (u ? "x" : "X") + O.toString(16)
                );
              if ((e = b(r)) !== P && (null === e || null !== b(e))) {
                if (void 0 === t) throw Error(a(499, ""));
                return "$T";
              }
              return r;
            }
            if ("string" == typeof r)
              return "Z" === r[r.length - 1] && this[e] instanceof Date
                ? "$D" + r
                : (e = "$" === r[0] ? "$" + r : r);
            if ("boolean" == typeof r) return r;
            if ("number" == typeof r)
              return Number.isFinite(r)
                ? 0 === r && -1 / 0 == 1 / r
                  ? "$-0"
                  : r
                : 1 / 0 === r
                  ? "$Infinity"
                  : -1 / 0 === r
                    ? "$-Infinity"
                    : "$NaN";
            if (void 0 === r) return "$undefined";
            if ("function" == typeof r) {
              if (void 0 !== (w = S.get(r)))
                return (
                  void 0 !== (e = E.get(r)) ||
                    ((e = JSON.stringify({ id: w.id, bound: w.bound }, c)),
                    null === R && (R = new FormData()),
                    (w = p++),
                    R.set("" + w, e),
                    (e = "$h" + w.toString(16)),
                    E.set(r, e)),
                  e
                );
              if (void 0 !== t && -1 === e.indexOf(":") && void 0 !== (w = E.get(this)))
                return (t.set(w + ":" + e, r), "$T");
              throw Error(a(469));
            }
            if ("symbol" == typeof r) {
              if (void 0 !== t && -1 === e.indexOf(":") && void 0 !== (w = E.get(this)))
                return (t.set(w + ":" + e, r), "$T");
              throw Error(a(517, ""));
            }
            if ("bigint" == typeof r) return "$n" + r.toString(10);
            throw Error(a(472, typeof r));
          }
          function f(e, r) {
            return (
              "object" == typeof e &&
                null !== e &&
                ((r = "$" + r.toString(16)), E.set(e, r), void 0 !== t && t.set(r, e)),
              (T = e),
              JSON.stringify(e, c)
            );
          }
          function d() {
            (l(), 0 < h && ((h = 0), null === R ? o(w) : o(R)));
          }
          var p = 1,
            h = 0,
            R = null,
            E = new WeakMap(),
            T = e,
            O = !1,
            j = null,
            w = f(e, 0);
          (null === R ? o(w) : (R.set("0", w), 0 === h && o(R)),
            void 0 === u ||
              O ||
              (u.aborted
                ? d()
                : ((j = new AbortController()),
                  u.addEventListener(
                    "abort",
                    function () {
                      d();
                    },
                    { signal: j.signal },
                  ))));
        })(
          e,
          t && t.temporaryReferences ? t.temporaryReferences : void 0,
          r,
          n,
          t ? t.signal : void 0,
        );
      });
    }),
    (t.registerServerReference = function (e, t) {
      return (R(e, t, null), e);
    }));
};
export default factory;

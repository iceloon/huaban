// Webpack 34268
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { J: () => j });
  var n = r(12115),
    i = r(92191),
    a = r(43527),
    o = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1],
    l = (e, t) => e.map((e, r) => e * t ** r).reduce((e, t) => e + t),
    u = (e, t) => (r) => l(o(e, t), r),
    c = function () {
      for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
      if (1 === t.length)
        switch (t[0]) {
          case "linear":
            return [0, 0, 1, 1];
          case "ease":
            return [0.25, 0.1, 0.25, 1];
          case "ease-in":
            return [0.42, 0, 1, 1];
          case "ease-out":
            return [0.42, 0, 0.58, 1];
          case "ease-in-out":
            return [0, 0, 0.58, 1];
          default:
            var n = ((e) => {
              var t,
                r = e.split("(");
              if (2 !== r.length || "cubic-bezier" !== r[0]) return null;
              var n = null == (t = r[1]) || null == (t = t.split(")")[0]) ? void 0 : t.split(",");
              if (null == n || 4 !== n.length) return null;
              var i = n.map((e) => parseFloat(e));
              return [i[0], i[1], i[2], i[3]];
            })(t[0]);
            if (n) return n;
        }
      return 4 === t.length ? t : [0, 0, 1, 1];
    },
    s = function () {
      return ((e, t, r, n) => {
        var i = u(e, r),
          a = u(t, n),
          c = (t) =>
            l(
              [
                ...o(e, r)
                  .map((e, t) => e * t)
                  .slice(1),
                0,
              ],
              t,
            ),
          s = (e) => (e > 1 ? 1 : e < 0 ? 0 : e),
          f = (e) => {
            for (var t = e > 1 ? 1 : e, r = t, n = 0; n < 8; ++n) {
              var o = i(r) - t,
                l = c(r);
              if (1e-4 > Math.abs(o - t) || l < 1e-4) break;
              r = s(r - o / l);
            }
            return a(r);
          };
        return ((f.isStepper = !1), f);
      })(...c(...arguments));
    },
    f = function () {
      for (
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = e.stiff,
          r = void 0 === t ? 100 : t,
          n = e.damping,
          i = void 0 === n ? 8 : n,
          a = e.dt,
          o = void 0 === a ? 16.67 : a,
          l = [0],
          u = 0,
          c = 0,
          s = 0;
        s < 1e4;

      ) {
        var f = c * i;
        if (
          ((c += ((-(u - 1) * r - f) * o) / 1e3),
          (u += (c * o) / 1e3),
          l.push(u),
          1e-4 > Math.abs(u - 1) && 1e-4 > Math.abs(c))
        )
          break;
        s++;
      }
      l[l.length - 1] = 1;
      var d = l.length - 1;
      return (e) => {
        if (e <= 0) return 0;
        if (e >= 1) return 1;
        var t,
          r,
          n,
          i = e * d,
          a = Math.floor(i);
        return (
          (null != (t = l[a]) ? t : 0) +
          ((null != (r = l[a + 1]) ? r : 0) - (null != (n = l[a]) ? n : 0)) * (i - a)
        );
      };
    },
    d = (0, n.createContext)((e, t, r) => {
      var n,
        i = (a) => {
          var o = t.tick(a);
          if ("active" === t.getState()) {
            if ((r(t.getInterpolated()), 1 === t.getProgress())) {
              (t.complete(), (n = void 0));
              return;
            }
            n = e.setTimeout(i, o);
            return;
          }
          n = e.setTimeout(i, o);
        };
      return (
        (n = e.setTimeout(i, 0)),
        () => {
          var e;
          return null == (e = n) ? void 0 : e();
        }
      );
    });
  d.Provider;
  var h = r(89933),
    p = r(40060),
    v = "init",
    y = "pending",
    g = "active";
  function m(e) {
    return Math.max(0, e);
  }
  class b {
    getAnimationStartedTime() {
      return this.animationStartedTime;
    }
    getBeginStartedTime() {
      return this.beginStartedTime;
    }
    constructor(e) {
      var t, r, n;
      ((r =
        "symbol" ==
        typeof (n = (function (e, t) {
          if ("object" != typeof e || !e) return e;
          var r = e[Symbol.toPrimitive];
          if (void 0 !== r) {
            var n = r.call(e, t || "default");
            if ("object" != typeof n) return n;
            throw TypeError("@@toPrimitive must return a primitive value.");
          }
          return ("string" === t ? String : Number)(e);
        })((r = "state"), "string"))
          ? n
          : n + "") in this
        ? Object.defineProperty(this, r, {
            value: v,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (this[r] = v),
        (this.animationId = e.animationId),
        (this.onAnimationEnd = e.onAnimationEnd),
        (this.animationDuration = m(e.animationDuration)),
        (this.animationBegin = m(e.animationBegin)),
        (this.progress = 0),
        (this.from = e.from),
        (this.to = e.to),
        (this.easing = e.easing),
        null == (t = e.onAnimationStart) || t.call(e));
    }
    getState() {
      return this.state;
    }
    getEasing() {
      return this.easing;
    }
    getAnimationDuration() {
      return this.animationDuration;
    }
    tick(e) {
      if (this.getState() === v)
        return ((this.state = y), (this.beginStartedTime = e), this.animationBegin);
      if (this.getState() === y) {
        if (null == this.beginStartedTime) throw Error();
        var t = e - this.beginStartedTime;
        return t >= this.animationBegin
          ? ((this.state = g), (this.animationStartedTime = e), this.nextAnimationUpdate(0))
          : m(this.animationBegin - t);
      }
      if (this.getState() === g) {
        if (null == this.animationStartedTime) throw Error();
        var r = e - this.animationStartedTime;
        return (this.setProgress(r / this.animationDuration), this.nextAnimationUpdate(r));
      }
      return 0;
    }
    setProgress(e) {
      this.progress = Math.min(1, Math.max(0, e));
    }
    getProgress() {
      return this.progress;
    }
    complete() {
      if (((this.progress = 1), "active" === this.state)) {
        var e;
        null == (e = this.onAnimationEnd) || e.call(this);
      }
      this.state = "completed";
    }
    getFrom() {
      return this.from;
    }
    getTo() {
      return this.to;
    }
    getAnimationId() {
      return this.animationId;
    }
    getAnimationBegin() {
      return this.animationBegin;
    }
  }
  class x extends b {
    nextAnimationUpdate() {
      return 0;
    }
    getInterpolated() {
      return this.easing((0, i.GW)(this.getFrom(), this.getTo(), this.getProgress()));
    }
  }
  class w {
    setTimeout(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        r = performance.now(),
        n = null,
        i = (a) => {
          a - r >= t ? e(a) : (n = requestAnimationFrame(i));
        };
      return (
        (n = requestAnimationFrame(i)),
        () => {
          null != n && cancelAnimationFrame(n);
        }
      );
    }
  }
  function O(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var A = {
    begin: 0,
    duration: 1e3,
    easing: "ease",
    isActive: !0,
    canBegin: !0,
    onAnimationEnd: () => {},
    onAnimationStart: () => {},
  };
  function j(e) {
    var t,
      r,
      o,
      l = (0, a.e)(e, A),
      u = l.animationId,
      c = l.isActive,
      v = l.canBegin,
      y = l.duration,
      g = l.easing,
      m = l.begin,
      b = l.onAnimationEnd,
      j = l.onAnimationStart,
      E = l.children,
      M = (0, p.j)(),
      S = "auto" === c ? !h.m.isSsr && !M : c,
      P =
        ((t = l.animationController),
        (r = (0, n.useContext)(d)),
        (0, n.useMemo)(() => (null != t ? t : r), [t, r])),
      k =
        (function (e) {
          if (Array.isArray(e)) return e;
        })((o = (0, n.useState)(+!S))) ||
        (function (e) {
          var t = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
          if (null != t) {
            var r,
              n,
              i,
              a,
              o = [],
              l = !0,
              u = !1;
            try {
              ((i = (t = t.call(e)).next), !1);
              for (; !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length); l = !0);
            } catch (e) {
              ((u = !0), (n = e));
            } finally {
              try {
                if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
              } finally {
                if (u) throw n;
              }
            }
            return o;
          }
        })(o) ||
        (function (e) {
          if (e) {
            if ("string" == typeof e) return O(e, 2);
            var t = {}.toString.call(e).slice(8, -1);
            return (
              "Object" === t && e.constructor && (t = e.constructor.name),
              "Map" === t || "Set" === t
                ? Array.from(e)
                : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                  ? O(e, 2)
                  : void 0
            );
          }
        })(o) ||
        (function () {
          throw TypeError(
            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        })(),
      _ = k[0],
      I = k[1];
    return (
      (0, n.useEffect)(() => {
        S || I(1);
      }, [S]),
      (0, n.useEffect)(() => {
        var e = ((e) => {
          if ("string" == typeof e)
            switch (e) {
              case "ease":
              case "ease-in-out":
              case "ease-out":
              case "ease-in":
              case "linear":
                return s(e);
              case "spring":
                return f();
              default:
                if ("cubic-bezier" === e.split("(")[0]) return s(e);
            }
          return "function" == typeof e ? e : null;
        })(g);
        return S && v && null != e
          ? P(
              new w(),
              new x({
                animationId: u,
                easing: e,
                animationDuration: y,
                animationBegin: m,
                onAnimationStart: j,
                onAnimationEnd: b,
                from: 0,
                to: 1,
              }),
              I,
            )
          : i.lQ;
      }, [P, u, S, v, y, g, m, j, b]),
      E(Number(_))
    );
  }
};
export default factory;

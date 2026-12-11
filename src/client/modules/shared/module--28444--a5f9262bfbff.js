// Webpack 28444
const factory = function (e, t, r) {
  !(function (e, t, r) {
    "use strict";
    function s(e) {
      return e && "object" == typeof e && "default" in e ? e : { default: e };
    }
    var i = s(t),
      n = s(r);
    function o(e, t) {
      (null == t || t > e.length) && (t = e.length);
      for (var r = 0, s = Array(t); r < t; r++) s[r] = e[r];
      return s;
    }
    function a(e, t) {
      var r = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(e);
        (t &&
          (s = s.filter(function (t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable;
          })),
          r.push.apply(r, s));
      }
      return r;
    }
    function l(e) {
      for (var t = 1; t < arguments.length; t++) {
        var r = null != arguments[t] ? arguments[t] : {};
        t % 2
          ? a(Object(r), !0).forEach(function (t) {
              var s, i;
              ((s = t),
                (i = r[t]),
                (s = (function (e) {
                  var t = (function (e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                      var s = r.call(e, t || "default");
                      if ("object" != typeof s) return s;
                      throw TypeError("@@toPrimitive must return a primitive value.");
                    }
                    return ("string" === t ? String : Number)(e);
                  })(e, "string");
                  return "symbol" == typeof t ? t : t + "";
                })(s)) in e
                  ? Object.defineProperty(e, s, {
                      value: i,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                    })
                  : (e[s] = i));
            })
          : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
            : a(Object(r)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
              });
      }
      return e;
    }
    function c(e, t) {
      if (null == e) return {};
      var r,
        s,
        i = (function (e, t) {
          if (null == e) return {};
          var r = {};
          for (var s in e)
            if ({}.hasOwnProperty.call(e, s)) {
              if (t.includes(s)) continue;
              r[s] = e[s];
            }
          return r;
        })(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (s = 0; s < n.length; s++)
          ((r = n[s]), t.includes(r) || ({}.propertyIsEnumerable.call(e, r) && (i[r] = e[r])));
      }
      return i;
    }
    var u = [
        "animationData",
        "loop",
        "autoplay",
        "initialSegment",
        "onComplete",
        "onLoopComplete",
        "onEnterFrame",
        "onSegmentStart",
        "onConfigReady",
        "onDataReady",
        "onDataFailed",
        "onLoadedImages",
        "onDOMLoaded",
        "onDestroy",
        "lottieRef",
        "renderer",
        "name",
        "assetsPath",
        "rendererSettings",
      ],
      d = function (e, t) {
        var s,
          a = e.animationData,
          d = e.loop,
          h = e.autoplay,
          p = e.initialSegment,
          g = e.onComplete,
          m = e.onLoopComplete,
          f = e.onEnterFrame,
          b = e.onSegmentStart,
          _ = e.onConfigReady,
          v = e.onDataReady,
          y = e.onDataFailed,
          S = e.onLoadedImages,
          w = e.onDOMLoaded,
          x = e.onDestroy;
        (e.lottieRef, e.renderer, e.name, e.assetsPath, e.rendererSettings);
        var I = c(e, u),
          E =
            (function (e) {
              if (Array.isArray(e)) return e;
            })((s = r.useState(!1))) ||
            (function (e) {
              var t =
                null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
              if (null != t) {
                var r,
                  s,
                  i,
                  n,
                  o = [],
                  a = !0,
                  l = !1;
                try {
                  ((i = (t = t.call(e)).next), !1);
                  for (; !(a = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length); a = !0);
                } catch (e) {
                  ((l = !0), (s = e));
                } finally {
                  try {
                    if (!a && null != t.return && ((n = t.return()), Object(n) !== n)) return;
                  } finally {
                    if (l) throw s;
                  }
                }
                return o;
              }
            })(s) ||
            (function (e) {
              if (e) {
                if ("string" == typeof e) return o(e, 2);
                var t = {}.toString.call(e).slice(8, -1);
                return (
                  "Object" === t && e.constructor && (t = e.constructor.name),
                  "Map" === t || "Set" === t
                    ? Array.from(e)
                    : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? o(e, 2)
                      : void 0
                );
              }
            })(s) ||
            (function () {
              throw TypeError(
                "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
              );
            })(),
          T = E[0],
          C = E[1],
          A = r.useRef(),
          M = r.useRef(null),
          R = function () {
            var t,
              r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (M.current) {
              null == (t = A.current) || t.destroy();
              var s = l(l(l({}, e), r), {}, { container: M.current });
              return (
                (A.current = i.default.loadAnimation(s)),
                C(!!A.current),
                function () {
                  var e;
                  (null == (e = A.current) || e.destroy(), (A.current = void 0));
                }
              );
            }
          };
        return (
          r.useEffect(
            function () {
              var e = R();
              return function () {
                return null == e ? void 0 : e();
              };
            },
            [a, d],
          ),
          r.useEffect(
            function () {
              A.current && (A.current.autoplay = !!h);
            },
            [h],
          ),
          r.useEffect(
            function () {
              !A.current ||
                (p
                  ? Array.isArray(p) &&
                    p.length &&
                    ((A.current.currentRawFrame < p[0] || A.current.currentRawFrame > p[1]) &&
                      (A.current.currentRawFrame = p[0]),
                    A.current.setSegment(p[0], p[1]))
                  : A.current.resetSegments(!0));
            },
            [p],
          ),
          r.useEffect(
            function () {
              var e = [
                { name: "complete", handler: g },
                { name: "loopComplete", handler: m },
                { name: "enterFrame", handler: f },
                { name: "segmentStart", handler: b },
                { name: "config_ready", handler: _ },
                { name: "data_ready", handler: v },
                { name: "data_failed", handler: y },
                { name: "loaded_images", handler: S },
                { name: "DOMLoaded", handler: w },
                { name: "destroy", handler: x },
              ].filter(function (e) {
                return null != e.handler;
              });
              if (e.length) {
                var t = e.map(function (e) {
                  var t;
                  return (
                    null == (t = A.current) || t.addEventListener(e.name, e.handler),
                    function () {
                      var t;
                      null == (t = A.current) || t.removeEventListener(e.name, e.handler);
                    }
                  );
                });
                return function () {
                  t.forEach(function (e) {
                    return e();
                  });
                };
              }
            },
            [g, m, f, b, _, v, y, S, w, x],
          ),
          {
            View: n.default.createElement("div", l({ style: t, ref: M }, I)),
            play: function () {
              var e;
              null == (e = A.current) || e.play();
            },
            stop: function () {
              var e;
              null == (e = A.current) || e.stop();
            },
            pause: function () {
              var e;
              null == (e = A.current) || e.pause();
            },
            setSpeed: function (e) {
              var t;
              null == (t = A.current) || t.setSpeed(e);
            },
            goToAndStop: function (e, t) {
              var r;
              null == (r = A.current) || r.goToAndStop(e, t);
            },
            goToAndPlay: function (e, t) {
              var r;
              null == (r = A.current) || r.goToAndPlay(e, t);
            },
            setDirection: function (e) {
              var t;
              null == (t = A.current) || t.setDirection(e);
            },
            playSegments: function (e, t) {
              var r;
              null == (r = A.current) || r.playSegments(e, t);
            },
            setSubframe: function (e) {
              var t;
              null == (t = A.current) || t.setSubframe(e);
            },
            getDuration: function (e) {
              var t;
              return null == (t = A.current) ? void 0 : t.getDuration(e);
            },
            destroy: function () {
              var e;
              (null == (e = A.current) || e.destroy(), (A.current = void 0));
            },
            animationContainerRef: M,
            animationLoaded: T,
            animationItem: A.current,
          }
        );
      },
      h = function (e) {
        var t = e.wrapperRef,
          s = e.animationItem,
          i = e.mode,
          n = e.actions;
        r.useEffect(
          function () {
            var e,
              r,
              o,
              a,
              l,
              c = t.current;
            if (c && s && n.length)
              switch ((s.stop(), i)) {
                case "scroll":
                  return (
                    (e = null),
                    (r = function () {
                      var t,
                        r,
                        i,
                        o =
                          ((r = (t = c.getBoundingClientRect()).top),
                          (i = t.height),
                          (window.innerHeight - r) / (window.innerHeight + i)),
                        a = n.find(function (e) {
                          var t = e.visibility;
                          return t && o >= t[0] && o <= t[1];
                        });
                      if (a) {
                        if ("seek" === a.type && a.visibility && 2 === a.frames.length) {
                          var l =
                            a.frames[0] +
                            Math.ceil(
                              ((o - a.visibility[0]) / (a.visibility[1] - a.visibility[0])) *
                                a.frames[1],
                            );
                          s.goToAndStop(l - s.firstFrame - 1, !0);
                        }
                        ("loop" === a.type &&
                          (null === e || e !== a.frames
                            ? (s.playSegments(a.frames, !0), (e = a.frames))
                            : s.isPaused && (s.playSegments(a.frames, !0), (e = a.frames))),
                          "play" === a.type && s.isPaused && (s.resetSegments(!0), s.play()),
                          "stop" === a.type && s.goToAndStop(a.frames[0] - s.firstFrame - 1, !0));
                      }
                    }),
                    document.addEventListener("scroll", r),
                    function () {
                      document.removeEventListener("scroll", r);
                    }
                  );
                case "cursor":
                  return (
                    (o = function (e, t) {
                      var r = e,
                        i = t;
                      if (-1 !== r && -1 !== i) {
                        var o,
                          a,
                          l,
                          u,
                          d,
                          h =
                            ((o = r),
                            (a = i),
                            (u = (l = c.getBoundingClientRect()).top),
                            (d = l.left),
                            { x: (o - d) / l.width, y: (a - u) / l.height });
                        ((r = h.x), (i = h.y));
                      }
                      var p = n.find(function (e) {
                        var t = e.position;
                        return t && Array.isArray(t.x) && Array.isArray(t.y)
                          ? r >= t.x[0] && r <= t.x[1] && i >= t.y[0] && i <= t.y[1]
                          : !(!t || Number.isNaN(t.x) || Number.isNaN(t.y)) &&
                              r === t.x &&
                              i === t.y;
                      });
                      if (p) {
                        if (
                          "seek" === p.type &&
                          p.position &&
                          Array.isArray(p.position.x) &&
                          Array.isArray(p.position.y) &&
                          2 === p.frames.length
                        ) {
                          var g = (r - p.position.x[0]) / (p.position.x[1] - p.position.x[0]),
                            m = (i - p.position.y[0]) / (p.position.y[1] - p.position.y[0]);
                          (s.playSegments(p.frames, !0),
                            s.goToAndStop(
                              Math.ceil(((g + m) / 2) * (p.frames[1] - p.frames[0])),
                              !0,
                            ));
                        }
                        ("loop" === p.type && s.playSegments(p.frames, !0),
                          "play" === p.type &&
                            (s.isPaused && s.resetSegments(!1), s.playSegments(p.frames)),
                          "stop" === p.type && s.goToAndStop(p.frames[0], !0));
                      }
                    }),
                    (a = function (e) {
                      o(e.clientX, e.clientY);
                    }),
                    (l = function () {
                      o(-1, -1);
                    }),
                    c.addEventListener("mousemove", a),
                    c.addEventListener("mouseout", l),
                    function () {
                      (c.removeEventListener("mousemove", a), c.removeEventListener("mouseout", l));
                    }
                  );
              }
          },
          [i, s],
        );
      },
      p = function (e) {
        var t = e.actions,
          r = e.mode,
          s = e.lottieObj,
          i = s.animationItem,
          n = s.View;
        return (
          h({ actions: t, animationItem: i, mode: r, wrapperRef: s.animationContainerRef }),
          n
        );
      },
      g = ["style", "interactivity"];
    (Object.defineProperty(e, "LottiePlayer", {
      enumerable: !0,
      get: function () {
        return i.default;
      },
    }),
      (e.default = function (e) {
        var t,
          s,
          i,
          n = e.style,
          o = e.interactivity,
          a = d(c(e, g), n),
          l = a.View,
          u = a.play,
          h = a.stop,
          m = a.pause,
          f = a.setSpeed,
          b = a.goToAndStop,
          _ = a.goToAndPlay,
          v = a.setDirection,
          y = a.playSegments,
          S = a.setSubframe,
          w = a.getDuration,
          x = a.destroy,
          I = a.animationContainerRef,
          E = a.animationLoaded,
          T = a.animationItem;
        return (
          r.useEffect(
            function () {
              e.lottieRef &&
                (e.lottieRef.current = {
                  play: u,
                  stop: h,
                  pause: m,
                  setSpeed: f,
                  goToAndPlay: _,
                  goToAndStop: b,
                  setDirection: v,
                  playSegments: y,
                  setSubframe: S,
                  getDuration: w,
                  destroy: x,
                  animationContainerRef: I,
                  animationLoaded: E,
                  animationItem: T,
                });
            },
            [null == (t = e.lottieRef) ? void 0 : t.current],
          ),
          p({
            lottieObj: {
              View: l,
              play: u,
              stop: h,
              pause: m,
              setSpeed: f,
              goToAndStop: b,
              goToAndPlay: _,
              setDirection: v,
              playSegments: y,
              setSubframe: S,
              getDuration: w,
              destroy: x,
              animationContainerRef: I,
              animationLoaded: E,
              animationItem: T,
            },
            actions: null != (s = null == o ? void 0 : o.actions) ? s : [],
            mode: null != (i = null == o ? void 0 : o.mode) ? i : "scroll",
          })
        );
      }),
      (e.useLottie = d),
      (e.useLottieInteractivity = p),
      Object.defineProperty(e, "__esModule", { value: !0 }));
  })(t, r(83512), r(12115));
};
export default factory;

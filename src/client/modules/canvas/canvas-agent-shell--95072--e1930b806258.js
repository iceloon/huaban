// Webpack 95072 · CanvasAgentShell and conversation session storage
const factory = (e, t, a) => {
  (a.r(t), a.d(t, { CanvasAgentShell: () => e2 }));
  var i = a(95155),
    n = a(12115),
    s = a(52554),
    r = a(93506),
    o = a(9376),
    l = a(80661),
    c = a(54747),
    d = a(90630),
    u = a(5583),
    m = a(40980);
  let p = [0.5, 1, 2, 4, 8, 16];
  function h({ position: e = "bottom", height: t = 72, className: a }) {
    return (0, i.jsx)("div", {
      className: (0, m.cn)("edge-blur", a),
      "data-position": e,
      "aria-hidden": "true",
      style: { height: t },
      children: p.map((t, a) => {
        let n,
          s,
          r,
          o,
          l,
          c,
          d =
            ((n = "bottom" === e ? "to bottom" : "to top"),
            (r = Math.max(0, (a - 1) * (s = 100 / p.length))),
            (o = a * s),
            (l = Math.min(100, (a + 1.25) * s)),
            (c = Math.min(100, (a + 2.25) * s)),
            a === p.length - 1
              ? `linear-gradient(${n}, transparent ${r}%, black ${o}%)`
              : `linear-gradient(${n}, transparent ${r}%, black ${o}%, black ${l}%, transparent ${c}%)`),
          u = {
            backdropFilter: `blur(${t}px)`,
            WebkitBackdropFilter: `blur(${t}px)`,
            maskImage: d,
            WebkitMaskImage: d,
          };
        return (0, i.jsx)("span", { className: "edge-blur__layer", style: u }, t);
      }),
    });
  }
  let x = "[data-canvas-agent-mention='true']";
  function f(e) {
    return e.nodeType === Node.TEXT_NODE
      ? (e.nodeValue ?? "").replace(/\u00a0/g, " ")
      : e instanceof HTMLElement
        ? e.matches(x)
          ? `@${e.dataset.mentionLabel ?? ""}`
          : "BR" === e.tagName
            ? "\n"
            : Array.from(e.childNodes).map(f).join("")
        : "";
  }
  function g(e) {
    return Array.from(e.childNodes).map(f).join("");
  }
  function v(e, t) {
    return !!(t && e.contains(t.commonAncestorContainer));
  }
  function y(e, t) {
    let a,
      i = window.getSelection(),
      n = i?.rangeCount ? i.getRangeAt(0) : void 0,
      s = v(e, t)
        ? t.cloneRange()
        : v(e, n)
          ? n.cloneRange()
          : ((a = document.createRange()).selectNodeContents(e), a.collapse(!1), a);
    if (!s.collapsed) return s;
    let r =
      s.startContainer.nodeType === Node.TEXT_NODE
        ? s.startContainer
        : s.startContainer === e && s.startOffset > 0
          ? e.childNodes[s.startOffset - 1]
          : null;
    if (!(r instanceof Text)) return s;
    let o = s.startContainer === r ? s.startOffset : r.data.length,
      l = r.data.slice(0, o).match(/@[^@\s，。,:：]*$/);
    return (l?.index !== void 0 && (s.setStart(r, l.index), s.setEnd(r, o)), s);
  }
  function k(e, t, a) {
    if (!t.collapsed) return null;
    let i = null;
    if (t.startContainer === e) {
      let n = "previous" === a ? t.startOffset - 1 : t.startOffset;
      i = e.childNodes[n] ?? null;
    } else if (t.startContainer.nodeType === Node.TEXT_NODE) {
      let e = t.startContainer;
      ("previous" === a ? 0 === t.startOffset : t.startOffset === e.data.length) &&
        (i = "previous" === a ? e.previousSibling : e.nextSibling);
    }
    return i instanceof HTMLElement && i.matches(x) ? i : null;
  }
  let b = (0, n.forwardRef)(function (
      {
        className: e,
        placeholder: t,
        onTextChange: a,
        onSubmit: s,
        disabled: r = !1,
        validMentionNodeIds: o,
        onInvalidMentionsRemoved: l,
        onMentionImageError: c,
        onMentionQueryChange: d,
      },
      u,
    ) {
      let m = (0, n.useRef)(null),
        p = (0, n.useRef)(null),
        h = (0, n.useCallback)(() => {
          let e = m.current;
          if (!e) return;
          let t = window.getComputedStyle(e),
            a = Number.parseFloat(t.minHeight) || 0,
            i = Number.parseFloat(t.maxHeight) || 200,
            n = Number.parseFloat(t.lineHeight) || 24,
            s = (Number.parseFloat(t.paddingTop) || 0) + (Number.parseFloat(t.paddingBottom) || 0),
            r = g(e).trim().length > 0;
          e.style.setProperty("height", `${a}px`, "important");
          let o = e.scrollHeight,
            l = (function ({
              contentHeight: e,
              hasContent: t,
              lineHeight: a,
              maxHeight: i,
              minHeight: n,
              paddingBlock: s,
            }) {
              return t ? (e <= s + 5 * a ? n : Math.min(i, Math.max(n, e))) : n;
            })({
              contentHeight: o,
              hasContent: r,
              lineHeight: n,
              maxHeight: i,
              minHeight: a,
              paddingBlock: s,
            });
          (e.style.setProperty("height", `${l}px`, "important"),
            (e.style.overflowY = r && o > l ? "auto" : "hidden"));
        }, []),
        f = (0, n.useCallback)(() => {
          let e = m.current,
            t = window.getSelection();
          if (!e || !t?.rangeCount) return;
          let a = t.getRangeAt(0);
          e.contains(a.commonAncestorContainer) &&
            ((p.current = a.cloneRange()),
            d?.(
              (function (e, t) {
                var a;
                if (!t.collapsed || !v(e, t)) return;
                let i =
                  t.startContainer.nodeType === Node.TEXT_NODE
                    ? t.startContainer
                    : t.startContainer === e && t.startOffset > 0
                      ? e.childNodes[t.startOffset - 1]
                      : null;
                if (!(i instanceof Text)) return;
                let n = t.startContainer === i ? t.startOffset : i.data.length;
                return ((a = i.data.slice(0, n)), a.match(/@([^@\s，。,:：]*)$/)?.[1]);
              })(e, a),
            ));
        }, [d]),
        b = (0, n.useCallback)(() => {
          let e = m.current;
          if (!e) return "";
          let t = g(e);
          return (a(t), h(), f(), t);
        }, [a, h, f]);
      ((0, n.useImperativeHandle)(
        u,
        () => ({
          focus() {
            m.current?.focus();
          },
          clear() {
            (m.current?.replaceChildren(), (p.current = null), a(""), d?.(void 0), h());
          },
          insertMention(e) {
            let t = m.current;
            if (!t) return;
            t.focus();
            let a = y(t, p.current);
            a.deleteContents();
            let i = document.createElement("span");
            if (
              ((i.className = "canvas-agent-inline-mention"),
              (i.contentEditable = "false"),
              (i.dataset.canvasAgentMention = "true"),
              (i.dataset.mentionNodeId = e.nodeId),
              (i.dataset.mentionLabel = e.label),
              (i.title = e.label),
              i.setAttribute("aria-label", `已引用图片 ${e.label}`),
              Object.assign(i.style, {
                alignItems: "center",
                display: "inline-flex",
                height: "20px",
                justifyContent: "center",
                margin: "0 3px",
                overflow: "visible",
                position: "relative",
                verticalAlign: "-4px",
                width: "24px",
              }),
              e.src)
            ) {
              let t = document.createElement("img");
              ((t.src = e.src),
                (t.alt = ""),
                (t.draggable = !1),
                t.addEventListener(
                  "error",
                  () => {
                    c?.(e.nodeId, e.src);
                  },
                  { once: !0 },
                ),
                Object.assign(t.style, {
                  borderRadius: "4px",
                  display: "block",
                  height: "100%",
                  objectFit: "cover",
                  width: "100%",
                }),
                i.append(t));
            } else {
              let e = document.createElement("span");
              ((e.className = "canvas-agent-inline-mention__fallback"),
                (e.textContent = "图"),
                i.append(e));
            }
            let n = document.createElement("span");
            ((n.className = "canvas-agent-inline-mention__badge"),
              (n.textContent = e.alias),
              Object.assign(n.style, {
                alignItems: "center",
                bottom: "-4px",
                display: "flex",
                fontSize: "7px",
                height: "10px",
                justifyContent: "center",
                lineHeight: "1",
                position: "absolute",
                right: "-4px",
                width: "10px",
              }),
              i.append(n));
            let s = document.createTextNode("\xa0"),
              r = document.createDocumentFragment();
            (r.append(i, s), a.insertNode(r), a.setStartAfter(s), a.collapse(!0));
            let o = window.getSelection();
            (o?.removeAllRanges(), o?.addRange(a), (p.current = a.cloneRange()), b());
          },
        }),
        [c, d, a, h, b],
      ),
        (0, n.useEffect)(() => {
          h();
        }, [e, h]),
        (0, n.useEffect)(() => {
          let e = m.current;
          if (!e || "u" < typeof ResizeObserver) return;
          let t = e.getBoundingClientRect().width,
            a = new ResizeObserver(([a]) => {
              let i = a?.contentRect.width ?? e.getBoundingClientRect().width;
              0.5 > Math.abs(i - t) || ((t = i), h());
            });
          return (a.observe(e), () => a.disconnect());
        }, [h]));
      let w = o?.join("\0");
      (0, n.useEffect)(() => {
        let e = m.current;
        if (!e || void 0 === w) return;
        let t = new Set(w ? w.split("\0") : []),
          a = Array.from(e.querySelectorAll(x)).filter((e) => {
            let a = e.dataset.mentionNodeId;
            return !a || !t.has(a);
          });
        if (0 === a.length) return;
        let i = a.map((e) => e.dataset.mentionLabel || "未命名图片");
        for (let e of a) {
          let t = e.nextSibling;
          (t?.nodeType === Node.TEXT_NODE &&
            t.nodeValue?.startsWith("\xa0") &&
            (t.nodeValue = t.nodeValue.slice(1)),
            e.remove());
        }
        (b(), l?.(i));
      }, [l, b, w]);
      let j = (e) => {
        (e.stopPropagation(), e.nativeEvent.stopImmediatePropagation());
      };
      return (0, i.jsx)("div", {
        ref: m,
        className: e,
        contentEditable: !r,
        "data-placeholder": t,
        role: "textbox",
        "aria-label": t,
        "aria-multiline": "true",
        "aria-disabled": r,
        suppressContentEditableWarning: !0,
        onInput: (e) => {
          e.nativeEvent.isComposing || b();
        },
        onCompositionEnd: b,
        onKeyDown: (e) => {
          if (
            ((e.metaKey || e.ctrlKey || "Backspace" === e.key || "Delete" === e.key) &&
              (e.stopPropagation(), e.nativeEvent.stopImmediatePropagation()),
            e.nativeEvent.isComposing)
          )
            return;
          let t = m.current,
            a = window.getSelection(),
            i = t && a?.rangeCount ? a.getRangeAt(0) : void 0;
          if (
            t &&
            v(t, i) &&
            (("Backspace" === e.key && k(t, i, "previous")) ||
              ("Delete" === e.key && k(t, i, "next")))
          ) {
            e.preventDefault();
            let a = k(t, i, "Backspace" === e.key ? "previous" : "next");
            (a?.remove(), b());
            return;
          }
          if ("Enter" !== e.key || e.shiftKey) return;
          (e.preventDefault(), b());
          let n = g(t);
          n.trim() && !r && s(n);
        },
        onKeyUp: f,
        onMouseUp: f,
        onFocus: f,
        onBlur: () => {
          (f(), d?.(void 0));
        },
        onCopy: j,
        onCut: j,
        onPaste: (e) => {
          if (
            (e.stopPropagation(),
            e.nativeEvent.stopImmediatePropagation(),
            e.clipboardData.files.length > 0)
          )
            return;
          e.preventDefault();
          let t = e.clipboardData.getData("text/plain"),
            a = m.current;
          if (!a) return;
          let i = y(a, p.current);
          i.deleteContents();
          let n = document.createTextNode(t);
          (i.insertNode(n), i.setStartAfter(n), i.collapse(!0));
          let s = window.getSelection();
          (s?.removeAllRanges(), s?.addRange(i), b());
        },
      });
    }),
    w = "asui:canvas-agent:conversation-started-at",
    j = "asui:canvas-agent:conversation-sessions",
    N = "asui:canvas-agent:active-conversation-id";
  function A(e) {
    return "string" == typeof e && !Number.isNaN(Date.parse(e));
  }
  function S(e) {
    return (
      !!e &&
      "object" == typeof e &&
      "string" == typeof e.id &&
      e.id.length > 0 &&
      A(e.startedAt) &&
      A(e.updatedAt) &&
      "string" == typeof e.title &&
      Array.isArray(e.taskIds) &&
      e.taskIds.every((e) => "string" == typeof e)
    );
  }
  function E(e, t) {
    if (!(!e || Number.isNaN(Date.parse(t))))
      try {
        e.setItem(w, t);
      } catch {}
  }
  function C(e, t) {
    if (e)
      try {
        e.setItem(j, JSON.stringify(t));
      } catch {}
  }
  function $(e, t) {
    if (e && t)
      try {
        e.setItem(N, t);
      } catch {}
  }
  function I(e, t = `conversation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`) {
    return { id: t, startedAt: e, updatedAt: e, title: "新对话", taskIds: [] };
  }
  let D = /(?:视频|动起来|动画|运镜|镜头|首帧|尾帧|首尾帧|图生视频|image\s*to\s*video|video)/i;
  function P(e, t) {
    return t
      .filter((e) => "image" === e.mediaType || void 0 === e.mediaType)
      .map((t, a) => {
        let i = e.indexOf(`@${t.label}`),
          n = RegExp(`@${a + 1}(?!\\d)`).exec(e),
          s = [i, n?.index ?? -1].filter((e) => e >= 0);
        return { ...t, index: a, mentionIndex: s.length > 0 ? Math.min(...s) : -1 };
      })
      .filter((e) => e.mentionIndex >= 0)
      .sort((e, t) => e.mentionIndex - t.mentionIndex || e.index - t.index)
      .map((e) => e.nodeId);
  }
  function M(e, t) {
    let a = t.filter((e) => "image" === e.mediaType || void 0 === e.mediaType),
      i = P(e, t);
    return i.length > 0 ? i : a.map((e) => e.nodeId);
  }
  var B = a(69581),
    z = a(78233),
    _ = a(10805);
  function T(e) {
    return e.trim().toLocaleLowerCase().replace(/\s+/g, "-");
  }
  function R(e) {
    if (!e) return !1;
    let t = T(e);
    return "nb-fj" === t || "分镜-skill" === t;
  }
  function L(e) {
    if (!e) return !1;
    let t = T(e);
    return "封面-skill" === t || "gbro-cover-design" === t || "cover-design" === t;
  }
  function V(e) {
    if (!e) return !1;
    let t = T(e);
    return (
      "图片转-3d-skill" === t ||
      "图片转3d-skill" === t ||
      "image-to-3d" === t ||
      "img2threejs" === t
    );
  }
  function F(e) {
    return "procedural-three-model" === e || e?.startsWith("three-") || !1;
  }
  function O(e) {
    if (!e) return !1;
    let t = T(e);
    return "世界-skill" === t || "world-skill" === t || "scroll-world" === t;
  }
  function G(e) {
    if (!e) return !1;
    let t = T(e);
    return "guizang-social-card-skill" === t || "social-card-skill" === t;
  }
  function W(e) {
    if (!e) return !1;
    let t = T(e);
    return "人物写真-skill" === t || "female-portrait-director" === t;
  }
  function K(e) {
    if (!e) return !1;
    let t = T(e);
    return "story-to-handdrawn-video" === t || "手绘故事视频-skill" === t;
  }
  function U(e) {
    return R(e)
      ? "分镜 Skill"
      : L(e)
        ? "封面 Skill"
        : V(e)
          ? "图片转 3D Skill"
          : O(e)
            ? "世界 Skill"
            : G(e)
              ? "guizang-social-card-skill"
              : W(e)
                ? "人物写真 Skill"
                : K(e)
                  ? "story-to-handdrawn-video"
                  : (function (e) {
                        if (!e) return !1;
                        let t = T(e);
                        return (
                          "canvas-3d-sticker-stylizer" === t ||
                          "画布-3d-贴纸风格转换" === t ||
                          "3d-贴纸-skill" === t
                        );
                      })(e)
                    ? "画布 3D 贴纸风格转换"
                    : (function (e) {
                          if (!e) return !1;
                          let t = T(e);
                          return (
                            "ian-xiaohei-illustrations" === t ||
                            "ian-小蓝滴配图" === t ||
                            "小蓝滴配图-skill" === t
                          );
                        })(e)
                      ? "Ian 小蓝滴配图"
                      : (function (e) {
                            if (!e) return !1;
                            let t = T(e);
                            return (
                              "hbg-classical-poem-silk-video" === t || "古诗词丝绸视频-skill" === t
                            );
                          })(e)
                        ? "古诗词丝绸视频 Skill"
                        : e && "antibes-holiday" === T(e)
                          ? "Antibes Holiday Skill"
                          : !(function (e) {
                                if (!e) return !1;
                                let t = T(e);
                                return (
                                  "gc-still-image-motion-director" === t ||
                                  "静态图运镜导演-skill" === t
                                );
                              })(e)
                            ? !(function (e) {
                                if (!e) return !1;
                                let t = T(e);
                                return (
                                  "generate-brand-sticker-photo" === t || "品牌贴纸写真-skill" === t
                                );
                              })(e)
                              ? !(function (e) {
                                  if (!e) return !1;
                                  let t = T(e);
                                  return (
                                    "generate-metal-logo-sculpture" === t ||
                                    "金属-logo-雕塑-skill" === t
                                  );
                                })(e)
                                ? !(function (e) {
                                    if (!e) return !1;
                                    let t = T(e);
                                    return (
                                      "design-playful-app-icons" === t ||
                                      "playful-app-icons" === t ||
                                      "趣味-app-图标-skill" === t
                                    );
                                  })(e)
                                  ? !(function (e) {
                                      if (!e) return !1;
                                      let t = T(e);
                                      return (
                                        "prd-ui-design-skill" === t ||
                                        "prd-转-ui-skill" === t ||
                                        "prd-ui-skill" === t
                                      );
                                    })(e)
                                    ? e
                                    : "PRD UI 设计稿 Skill"
                                  : "design-playful-app-icons"
                                : "generate-metal-logo-sculpture"
                              : "品牌贴纸写真 Skill"
                            : "静态图运镜导演 Skill";
  }
  var H = a(28245),
    q = a(19211),
    X = a(62806),
    J = a(97650),
    Q = a(29625);
  let Z = `
  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
  vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1./6.,1./3.);
    const vec4 D=vec4(0.,.5,1.,2.);
    vec3 i=floor(v+dot(v,C.yyy));
    vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);
    vec3 l=1.-g;
    vec3 i1=min(g.xyz,l.zxy);
    vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;
    vec3 x2=x0-i2+C.yyy;
    vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(
              i.z+vec4(0.,i1.z,i2.z,1.))
            + i.y+vec4(0.,i1.y,i2.y,1.))
            + i.x+vec4(0.,i1.x,i2.x,1.));
    float n_=1./7.;
    vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z);
    vec4 y_=floor(j-7.*x_);
    vec4 x=x_*ns.x+ns.yyyy;
    vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);
    vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.+1.;
    vec4 s1=floor(b1)*2.+1.;
    vec4 sh=-step(h,vec4(0.));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
    vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);
    vec3 p1=vec3(a0.zw,h.y);
    vec3 p2=vec3(a1.xy,h.z);
    vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
    m=m*m;
    return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
`,
    Y = `
  uniform float uTime;
  uniform float uActive;
  uniform vec2 uLook;
  uniform float uReduce;

  varying vec3 vLocalPos;
  varying vec3 vViewPos;

  ${Z}

  void main(){
    vLocalPos = position;
    vec3 pos = position;
    float t = uTime * uReduce;

    float ax = sin(t * .27) * .16;
    float ay = sin(t * .19 + 1.7) * .20;
    float az = sin(t * .23 + 3.1) * .12;
    pos *= vec3(1. + ax, 1. + ay, 1. + az);

    float nLow = snoise(pos * .55 + vec3(t * .18, t * .13, -t * .15));
    float nMid = snoise(pos * 1.45 + vec3(-t * .22, t * .20, t * .18));
    vec3 lookDir = vec3(uLook, .55);
    float facing = clamp(dot(normalize(pos), normalize(lookDir)), 0., 1.);
    float bulge = pow(facing, 2.5) * (.08 + uActive * .10);
    float breath = sin(t * .55) * .022;
    float amp = mix(.20, .34, uActive);
    float displacement = (nLow * .66 + nMid * .34) * amp + bulge + breath;

    pos += normal * displacement;
    vec4 mv = modelViewMatrix * vec4(pos, 1.);
    vViewPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,
    ee = `
  precision highp float;

  uniform vec3 uBase;
  uniform vec3 uRimA;
  uniform vec3 uRimB;
  uniform vec3 uSpeckA;
  uniform vec3 uSpeckB;
  uniform float uActive;

  varying vec3 vLocalPos;
  varying vec3 vViewPos;

  ${Z}

  void main(){
    vec3 dx = dFdx(vViewPos);
    vec3 dy = dFdy(vViewPos);
    vec3 n = normalize(cross(dx, dy));
    vec3 v = normalize(-vViewPos);
    float fres = 1. - clamp(dot(n, v), 0., 1.);

    vec3 keyDir = normalize(vec3(-.45, .70, .85));
    vec3 fillDir = normalize(vec3(.65, -.35, .55));
    float diffKey = max(0., dot(n, keyDir));
    float diffFill = max(0., dot(n, fillDir));
    vec3 lit = uBase * (.30 + diffKey * .95 + diffFill * .45);

    vec3 dirCyan = normalize(vec3(-.70, .55, .50));
    vec3 dirMagenta = normalize(vec3(.75, -.30, .50));
    float rimPower = mix(2.2, 1.7, uActive);
    float rimCyan = pow(max(0., dot(n, dirCyan)), 1.3) * pow(fres, rimPower);
    float rimMagenta = pow(max(0., dot(n, dirMagenta)), 1.3) * pow(fres, rimPower);

    vec3 halfKey = normalize(keyDir + v);
    float specKey = pow(max(0., dot(n, halfKey)), 32.) * .55;
    vec3 col = lit
      + uRimA * rimCyan * mix(1.10, 1.55, uActive)
      + uRimB * rimMagenta * mix(1., 1.45, uActive)
      + specKey * vec3(.80, .95, 1.);

    float speckBig = snoise(vLocalPos * 10.);
    float speckSmall = snoise(vLocalPos * 24. + 1.7);
    float speckMask = max(
      smoothstep(.66, .74, speckBig),
      smoothstep(.72, .78, speckSmall) * .40
    );
    float colorPick = snoise(vLocalPos * 4. + 5.3);
    vec3 speckColor = mix(uSpeckA, uSpeckB, smoothstep(.55, .75, colorPick));
    float speckBody = 1. - smoothstep(.55, .95, fres);
    col += speckColor * speckMask * speckBody * .85;

    gl_FragColor = vec4(col, 1.);
  }
`,
    et = [
      { x: -0.65, y: 0, duration: 2400 },
      { x: 0.32, y: 0, duration: 2800 },
      { x: -0.24, y: 0, duration: 2200 },
      { x: 0, y: -0.55, duration: 2800 },
      { x: 0, y: 0, duration: 2600 },
    ],
    ea = [0.05, 0.075, 0.085],
    ei = [0.38, 0.86, 0.94],
    en = [0.64, 0.996, 0.267],
    es = [0.64, 0.996, 0.267],
    er = [0.4, 0.91, 1],
    eo = "rgba(163, 254, 68, 0.90)",
    el = "rgba(163, 254, 68, 0.70)";
  function ec() {
    let e = (0, n.useRef)(null),
      t = (0, n.useRef)(null),
      a = (0, n.useRef)({ width: 150, height: 150 }),
      s = (0, n.useRef)({ x: 0, y: 0 }),
      r = (0, n.useRef)({ x: 0, y: 0 }),
      o = (0, n.useRef)(!1),
      l = (0, n.useRef)(0),
      c = (0, n.useRef)(0),
      d = (0, H.d)(0),
      u = (0, H.d)(0),
      m = (0, q.z)(d, { stiffness: 200, damping: 22, mass: 0.4 }),
      p = (0, q.z)(u, { stiffness: 200, damping: 22, mass: 0.4 }),
      [h, x] = (0, n.useState)(0),
      [f, g] = (0, n.useState)(0.85);
    return (
      (0, n.useEffect)(() => {
        let e,
          i = t.current;
        if (!i) return;
        let n = i.clientWidth || 150,
          m = i.clientHeight || 150;
        a.current = { width: n, height: m };
        let p = new J.Z58(),
          h = new J.ubm(38, n / m, 0.1, 100);
        h.position.z = 4.4;
        try {
          e = new Q.JeP({ antialias: !0, alpha: !0 });
        } catch {
          i.dataset.webglUnavailable = "true";
          return;
        }
        (e.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)),
          e.setSize(n, m),
          e.setClearColor(0, 0),
          (e.outputColorSpace = J.er$),
          e.domElement.setAttribute("aria-hidden", "true"),
          i.appendChild(e.domElement));
        let x = new J.WBB(1, 4),
          f = {
            uTime: { value: 0 },
            uActive: { value: 0 },
            uLook: { value: new J.I9Y(0, 0) },
            uReduce: { value: 1 },
            uBase: { value: new J.Q1f(...ea) },
            uRimA: { value: new J.Q1f(...ei) },
            uRimB: { value: new J.Q1f(...en) },
            uSpeckA: { value: new J.Q1f(...es) },
            uSpeckB: { value: new J.Q1f(...er) },
          },
          g = new J.BKk({ vertexShader: Y, fragmentShader: ee, uniforms: f, transparent: !0 }),
          v = new J.eaF(x, g);
        p.add(v);
        let y = window.matchMedia("(prefers-reduced-motion: reduce)"),
          k = () => {
            f.uReduce.value = +!y.matches;
          };
        (k(), y.addEventListener("change", k));
        let b = new ResizeObserver(([t]) => {
          if (!t) return;
          let i = Math.max(1, Math.floor(t.contentRect.width)),
            n = Math.max(1, Math.floor(t.contentRect.height));
          ((a.current = { width: i, height: n }),
            e.setSize(i, n),
            (h.aspect = i / n),
            h.updateProjectionMatrix());
        });
        b.observe(i);
        let w = !0,
          j = new IntersectionObserver(([e]) => {
            w = !!e?.isIntersecting;
          });
        j.observe(i);
        let N = 0,
          A = window.performance.now(),
          S = () => {
            N = window.requestAnimationFrame(S);
            let t = window.performance.now();
            if (!w || t - A < 1e3 / 30) return;
            let i = Math.min((t - A) / 1e3, 0.05);
            ((A = t), (f.uTime.value += i));
            let n = 1 - Math.exp(-(6 * i));
            ((l.current += (c.current - l.current) * n), (f.uActive.value = l.current));
            let m = 1 - Math.exp(-i * (o.current ? 7 : 2.2)),
              x = r.current,
              g = s.current;
            ((x.x += (g.x - x.x) * m), (x.y += (g.y - x.y) * m), f.uLook.value.set(x.x, -x.y));
            let y = 0.12 + 0.06 * l.current;
            ((v.position.x += (x.x * y - v.position.x) * m),
              (v.position.y += (-x.y * y - v.position.y) * m));
            let k = 0.18 * a.current.width;
            (d.set(x.x * k),
              u.set(x.y * k),
              (v.rotation.y += 0.04 * i * f.uReduce.value),
              (v.rotation.x += 0.015 * i * f.uReduce.value),
              e.render(p, h));
          };
        return (
          S(),
          () => {
            (window.cancelAnimationFrame(N),
              y.removeEventListener("change", k),
              b.disconnect(),
              j.disconnect(),
              x.dispose(),
              g.dispose(),
              e.dispose(),
              e.domElement.remove());
          }
        );
      }, [d, u]),
      (0, n.useEffect)(() => {
        let t = e.current;
        if (!t) return;
        let a = (e, a) => {
            let i = t.getBoundingClientRect(),
              n = i.width / 2,
              r = Math.max(-1, Math.min(1, (e - i.left - n) / n)),
              l = Math.max(-1, Math.min(1, (a - i.top - n) / n)),
              d = 0.62 > Math.hypot(r, l);
            ((o.current = !0),
              (c.current = d ? 1 : 0.35),
              (s.current = d ? { x: r, y: l } : { x: 0.4 * r, y: 0.4 * l }),
              g(d ? 0.32 : 0.7));
          },
          i = (e) => a(e.clientX, e.clientY),
          n = (e) => {
            (a(e.clientX, e.clientY), x((e) => e + 1));
          },
          r = () => {
            ((o.current = !1), (c.current = 0), g(0.85), x((e) => e + 1));
          };
        return (
          t.addEventListener("pointermove", i),
          t.addEventListener("pointerenter", n),
          t.addEventListener("pointerleave", r),
          t.addEventListener("pointerdown", i),
          t.addEventListener("pointercancel", r),
          () => {
            (t.removeEventListener("pointermove", i),
              t.removeEventListener("pointerenter", n),
              t.removeEventListener("pointerleave", r),
              t.removeEventListener("pointerdown", i),
              t.removeEventListener("pointercancel", r));
          }
        );
      }, []),
      (0, n.useEffect)(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let e = 0,
          t = 0,
          a = () => {
            let i = et[e];
            (o.current || (s.current = { x: i.x, y: i.y }),
              (e = (e + 1) % et.length),
              (t = window.setTimeout(a, i.duration)));
          };
        return (a(), () => window.clearTimeout(t));
      }, []),
      (0, n.useEffect)(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let e = 0,
          t = () => {
            e = window.setTimeout(
              () => {
                (x((e) => e + 1), t());
              },
              3800 + 3200 * Math.random(),
            );
          };
        return (t(), () => window.clearTimeout(e));
      }, []),
      (0, i.jsxs)("div", {
        ref: e,
        className: "curious-ai-orb",
        "aria-hidden": "true",
        children: [
          (0, i.jsx)("div", { ref: t, className: "curious-ai-orb__canvas" }),
          (0, i.jsxs)(X.P.div, {
            className: "curious-ai-orb__eyes",
            style: { x: m, y: p },
            children: [
              (0, i.jsx)(ed, { open: f, blinkKey: h }),
              (0, i.jsx)(ed, { open: f, blinkKey: h }),
            ],
          }),
        ],
      })
    );
  }
  function ed({ open: e, blinkKey: t }) {
    return (0, i.jsx)(X.P.div, {
      className: "curious-ai-orb__eye",
      style: { background: eo, boxShadow: `0 0 4px ${eo}, 0 0 14px 1px ${el}, 0 0 28px 4px ${el}` },
      animate: { scaleY: e },
      transition: { type: "spring", stiffness: 240, damping: 22, mass: 0.4 },
      children: (0, i.jsx)(
        X.P.span,
        {
          initial: { scaleY: 1 },
          animate: { scaleY: [1, 0.05, 1] },
          transition: { duration: 0.18, times: [0, 0.45, 1], ease: "easeInOut" },
        },
        t,
      ),
    });
  }
  let eu = new Set(["completed", "partially-completed", "failed", "cancelled"]),
    em = new Set(["planning", "executing", "writing-canvas"]);
  function ep(e) {
    return eu.has(e.status);
  }
  function eh(e) {
    if (
      "completed" === e.status &&
      (e.interpretation?.intent === "conversation" || e.interpretation?.intent === "unsupported")
    )
      return e.interpretation.message;
    let t = e.interpretation?.summary,
      a = t ? `“${t}”` : "当前任务",
      i = e.resultNodeIds.length,
      n = i > 0 ? `${i} 个结果已写入画布` : "任务已处理完成";
    if ("completed" === e.status) return `已完成${a}，${n}。`;
    if ("partially-completed" === e.status) return `已部分完成${a}${i > 0 ? `，${n}` : ""}。`;
    if ("failed" === e.status) {
      let t;
      return `未能完成${a}：${((t = e.error?.message), t?.includes("Canvas Agent task revision conflict") ? "任务状态已同步，请点击重试继续。" : (t ?? "执行遇到问题，请稍后重试。"))}`;
    }
    return "cancelled" === e.status ? `已取消${a}。` : "正在处理当前任务。";
  }
  function ex(e) {
    if (e.interpretation?.intent !== "conversation") return !1;
    let t = e.interpretation.message;
    return t.includes("生成图片") && t.includes("生成视频");
  }
  var ef = a(47650);
  function eg({
    value: e,
    selectedSkill: t,
    onSkillChange: a,
    modelValue: s,
    onModelChange: r,
    compact: o = !1,
  }) {
    let l = (0, n.useRef)(null),
      u = (0, n.useRef)(null),
      [m, p] = (0, n.useState)([]),
      [h, x] = (0, n.useState)([]),
      [f, g] = (0, n.useState)(!1),
      [v, y] = (0, n.useState)({ left: 12, bottom: 12 }),
      [k, b] = (0, n.useState)("model"),
      [w, j] = (0, n.useState)(""),
      [N, A] = (0, n.useState)(!1),
      [S, E] = (0, n.useState)(""),
      [C, $] = (0, n.useState)(""),
      [I, D] = (0, n.useState)(""),
      P = async () => {
        let e = await fetch("/api/agent/skills", { cache: "no-store" }),
          t = await e.json();
        if (!e.ok) throw Error(t.error ?? "无法读取 Skill");
        (p(t.skills ?? []), x(t.discovered ?? []));
      };
    ((0, n.useEffect)(() => {
      let e = !0;
      return (
        (async () => {
          try {
            let t = await fetch("/api/agent/skills", { cache: "no-store" }),
              a = await t.json();
            if (!t.ok) throw Error(a.error ?? "无法读取 Skill");
            e && (p(a.skills ?? []), x(a.discovered ?? []));
          } catch (t) {
            e && D(t instanceof Error ? t.message : "无法读取 Skill");
          }
        })(),
        () => {
          e = !1;
        }
      );
    }, []),
      (0, n.useEffect)(() => {
        let e = () => {
          let e = (0, B.HU)();
          (j(e.agentModel.trim()),
            A(!!(e.agentBaseUrl.trim() && e.agentApiKey.trim() && e.agentModel.trim())));
        };
        return (e(), window.addEventListener(B.iF, e), () => window.removeEventListener(B.iF, e));
      }, []),
      (0, n.useEffect)(() => {
        !s || (N && w && s === w) || r("");
      }, [w, N, s, r]),
      (0, n.useEffect)(() => {
        if (!f) return;
        let e = () => {
            let e = l.current?.getBoundingClientRect();
            if (!e) return;
            let t = Math.min(324, window.innerWidth - 24);
            y({
              left: Math.min(Math.max(12, e.left), window.innerWidth - t - 12),
              bottom: Math.max(12, window.innerHeight - e.top + 10),
            });
          },
          t = (e) => {
            let t = e.target;
            l.current?.contains(t) || u.current?.contains(t) || g(!1);
          },
          a = (e) => {
            "Escape" === e.key && g(!1);
          };
        return (
          e(),
          document.addEventListener("pointerdown", t),
          document.addEventListener("keydown", a),
          window.addEventListener("resize", e),
          window.addEventListener("scroll", e, !0),
          () => {
            (document.removeEventListener("pointerdown", t),
              document.removeEventListener("keydown", a),
              window.removeEventListener("resize", e),
              window.removeEventListener("scroll", e, !0));
          }
        );
      }, [f]));
    let M = async (e, t) => {
        D("");
        let i = await fetch("/api/agent/skills/import", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ mode: e, sourcePath: t }),
          }),
          n = await i.json();
        if (!i.ok || !n.skill) throw Error(n.error ?? "Skill 导入失败");
        (await P(), a(n.skill), $(""), g(!1));
      },
      z = m.find((t) => t.id === e) ?? (t?.id === e ? t : void 0),
      _ = S.trim().toLocaleLowerCase(),
      T = new Set(m.map((e) => e.contentHash)),
      R = h.filter((e) => !T.has(e.contentHash)),
      L = _
        ? m.filter((e) => `${U(e.name)} ${e.name} ${e.description}`.toLocaleLowerCase().includes(_))
        : m,
      V = _
        ? R.filter((e) => `${U(e.name)} ${e.name} ${e.path}`.toLocaleLowerCase().includes(_))
        : R,
      F = z ? U(z.name) : s.trim() || "模型 / Skill",
      O = () => {
        C.trim() &&
          M("import", C.trim()).catch((e) => D(e instanceof Error ? e.message : "Skill 导入失败"));
      },
      G = () => {
        (g(!1), window.dispatchEvent(new Event("asui:open-api-config")));
      };
    return (0, i.jsxs)("div", {
      ref: l,
      className: `agent-skill-picker${o ? " is-compact" : ""}`,
      children: [
        (0, i.jsx)("button", {
          type: "button",
          className: `agent-skill-trigger${o ? " is-compact" : ""}`,
          onClick: () => g((e) => !e),
          "aria-expanded": f,
          "aria-haspopup": "dialog",
          "aria-label": `选择模型与 Skill：${F}`,
          title: `选择模型与 Skill：${F}`,
          children: o
            ? (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(c.n, { icon: d.BZII, size: 15, strokeWidth: 1.7 }),
                  (0, i.jsx)("span", { children: F }),
                  (0, i.jsx)(c.n, { icon: d.eWiX, size: 12, strokeWidth: 1.8 }),
                ],
              })
            : (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)("span", { children: z ? U(z.name) : "我的 Skill" }),
                  (0, i.jsx)(c.n, { icon: d.eWiX, size: 14, strokeWidth: 1.7 }),
                ],
              }),
        }),
        f &&
          "u" > typeof document &&
          (0, ef.createPortal)(
            (0, i.jsxs)("div", {
              ref: u,
              className: "agent-resource-popover",
              role: "dialog",
              "aria-label": "模型与 Skill 选择",
              style: v,
              onPointerDown: (e) => e.stopPropagation(),
              children: [
                (0, i.jsxs)("div", {
                  className: "agent-resource-tabs",
                  role: "tablist",
                  "aria-label": "选择类型",
                  children: [
                    (0, i.jsxs)("button", {
                      type: "button",
                      role: "tab",
                      id: "agent-resource-model-tab",
                      "aria-selected": "model" === k,
                      "aria-controls": "agent-resource-model-panel",
                      className: "model" === k ? "is-active" : void 0,
                      onClick: () => b("model"),
                      children: [
                        (0, i.jsx)(c.n, { icon: d.H12A, size: 14, strokeWidth: 1.7 }),
                        "模型",
                      ],
                    }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      role: "tab",
                      id: "agent-resource-skill-tab",
                      "aria-selected": "skill" === k,
                      "aria-controls": "agent-resource-skill-panel",
                      className: "skill" === k ? "is-active" : void 0,
                      onClick: () => b("skill"),
                      children: [
                        (0, i.jsx)(c.n, { icon: d.BZII, size: 14, strokeWidth: 1.7 }),
                        "Skill",
                      ],
                    }),
                  ],
                }),
                "model" === k
                  ? (0, i.jsxs)("div", {
                      id: "agent-resource-model-panel",
                      className: "agent-resource-panel",
                      role: "tabpanel",
                      "aria-labelledby": "agent-resource-model-tab",
                      children: [
                        (0, i.jsxs)("div", {
                          className: "agent-resource-heading",
                          children: [
                            (0, i.jsx)("strong", { children: "思考模型" }),
                            (0, i.jsx)("span", { children: "用于理解需求、规划与对话" }),
                          ],
                        }),
                        (0, i.jsxs)("button", {
                          type: "button",
                          className: `agent-resource-option${N && (!s.trim() || s === w) ? " is-selected" : ""}`,
                          onClick: () => {
                            N ? (r(w), g(!1)) : G();
                          },
                          children: [
                            (0, i.jsx)("span", {
                              className: "agent-resource-option-icon",
                              children: (0, i.jsx)(c.n, {
                                icon: d.H12A,
                                size: 15,
                                strokeWidth: 1.7,
                              }),
                            }),
                            (0, i.jsxs)("span", {
                              className: "agent-resource-option-copy",
                              children: [
                                (0, i.jsx)("strong", { children: N ? w : "未配置思考模型" }),
                                (0, i.jsx)("small", {
                                  children: N
                                    ? "Agent 对话与任务理解模型"
                                    : "请先在设置中填写 Base URL、API Key 和模型名",
                                }),
                              ],
                            }),
                            N &&
                              (!s.trim() || s === w) &&
                              (0, i.jsx)(c.n, { icon: d.XL2z, size: 16, strokeWidth: 1.8 }),
                          ],
                        }),
                        (0, i.jsxs)("button", {
                          type: "button",
                          className: "agent-resource-settings",
                          onClick: G,
                          children: [
                            (0, i.jsx)(c.n, { icon: d.AU2G, size: 13, strokeWidth: 1.7 }),
                            "前往设置添加或修改模型",
                          ],
                        }),
                      ],
                    })
                  : (0, i.jsxs)("div", {
                      id: "agent-resource-skill-panel",
                      className: "agent-resource-panel",
                      role: "tabpanel",
                      "aria-labelledby": "agent-resource-skill-tab",
                      children: [
                        (0, i.jsxs)("label", {
                          className: "agent-resource-search",
                          children: [
                            (0, i.jsx)(c.n, { icon: d.Bbl1, size: 14, strokeWidth: 1.7 }),
                            (0, i.jsx)("input", {
                              value: S,
                              onChange: (e) => E(e.target.value),
                              placeholder: "搜索 Skill",
                            }),
                          ],
                        }),
                        (0, i.jsxs)("div", {
                          className: "agent-resource-list",
                          children: [
                            (0, i.jsxs)("button", {
                              type: "button",
                              className: `agent-resource-option${!e ? " is-selected" : ""}`,
                              onClick: () => {
                                (a(), g(!1));
                              },
                              children: [
                                (0, i.jsx)("span", {
                                  className: "agent-resource-option-icon",
                                  children: (0, i.jsx)(c.n, {
                                    icon: d.BZII,
                                    size: 15,
                                    strokeWidth: 1.7,
                                  }),
                                }),
                                (0, i.jsxs)("span", {
                                  className: "agent-resource-option-copy",
                                  children: [
                                    (0, i.jsx)("strong", { children: "不使用 Skill" }),
                                    (0, i.jsx)("small", {
                                      children: "仅使用 Agent 的默认创作能力",
                                    }),
                                  ],
                                }),
                                !e && (0, i.jsx)(c.n, { icon: d.XL2z, size: 16, strokeWidth: 1.8 }),
                              ],
                            }),
                            L.map((t) =>
                              (0, i.jsxs)(
                                "button",
                                {
                                  type: "button",
                                  className: `agent-resource-option${t.id === e ? " is-selected" : ""}`,
                                  onClick: () => {
                                    (a(t), g(!1));
                                  },
                                  children: [
                                    (0, i.jsx)("span", {
                                      className: "agent-resource-option-icon",
                                      children: (0, i.jsx)(c.n, {
                                        icon: "builtin" === t.source.type ? d.ZAYI : d.BZII,
                                        size: 15,
                                        strokeWidth: 1.7,
                                      }),
                                    }),
                                    (0, i.jsxs)("span", {
                                      className: "agent-resource-option-copy",
                                      children: [
                                        (0, i.jsx)("strong", { children: U(t.name) }),
                                        (0, i.jsx)("small", { children: t.description }),
                                      ],
                                    }),
                                    t.id === e &&
                                      (0, i.jsx)(c.n, { icon: d.XL2z, size: 16, strokeWidth: 1.8 }),
                                  ],
                                },
                                t.id,
                              ),
                            ),
                            V.map((e) =>
                              (0, i.jsxs)(
                                "button",
                                {
                                  type: "button",
                                  className: "agent-resource-option",
                                  onClick: () =>
                                    void M("local", e.path).catch((e) =>
                                      D(e instanceof Error ? e.message : "Skill 调用失败"),
                                    ),
                                  children: [
                                    (0, i.jsx)("span", {
                                      className: "agent-resource-option-icon",
                                      children: (0, i.jsx)(c.n, {
                                        icon: d.q5em,
                                        size: 15,
                                        strokeWidth: 1.7,
                                      }),
                                    }),
                                    (0, i.jsxs)("span", {
                                      className: "agent-resource-option-copy",
                                      children: [
                                        (0, i.jsx)("strong", { children: U(e.name) }),
                                        (0, i.jsx)("small", {
                                          children: "本地 Skill \xb7 点击调用",
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                e.path,
                              ),
                            ),
                            0 === L.length &&
                              0 === V.length &&
                              _ &&
                              (0, i.jsx)("p", {
                                className: "agent-resource-empty",
                                children: "没有找到匹配的 Skill",
                              }),
                          ],
                        }),
                        (0, i.jsxs)("div", {
                          className: "agent-skill-import",
                          children: [
                            (0, i.jsx)(c.n, { icon: d.q5em, size: 15, strokeWidth: 1.7 }),
                            (0, i.jsx)("input", {
                              value: C,
                              "aria-label": "导入本地 Skill 路径",
                              onChange: (e) => $(e.target.value),
                              onKeyDown: (e) => {
                                "Enter" === e.key && (e.preventDefault(), O());
                              },
                              placeholder: "导入本地 Skill 路径",
                            }),
                            (0, i.jsx)("button", {
                              type: "button",
                              "aria-label": "导入 Skill",
                              onClick: O,
                              disabled: !C.trim(),
                              children: (0, i.jsx)(c.n, {
                                icon: d.w7aB,
                                size: 14,
                                strokeWidth: 1.7,
                              }),
                            }),
                          ],
                        }),
                        I &&
                          (0, i.jsx)("p", {
                            className: "agent-skill-error",
                            role: "alert",
                            children: I,
                          }),
                      ],
                    }),
              ],
            }),
            document.body,
          ),
      ],
    });
  }
  var ev = a(28444),
    ey = a.n(ev);
  let ek = JSON.parse(
      '{"v":"5.6.5","fr":30,"ip":0,"op":46,"w":32,"h":32,"nm":"loading V2","ddd":0,"assets":[],"layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Loading V2","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[16,16,0],"ix":2},"a":{"a":0,"k":[12,12,0],"ix":1},"s":{"a":0,"k":[100,100,100],"ix":6}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21,21],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":18,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":28,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":36,"s":[100,100]},{"t":46,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"7","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[15,21],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":15,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":25,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":33,"s":[100,100]},{"t":43,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,2.999],[3,2.999],[3,-2.999],[-3,-2.999]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21,15],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":15,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":25,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":33,"s":[100,100]},{"t":43,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"tr","p":{"a":0,"k":[18,18],"ix":2},"a":{"a":0,"k":[18,18],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"6","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-2.999,3],[2.999,3],[2.999,-3],[-2.999,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[9,21],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":12,"s":[0,0]},{"i":{"x":[0.833,0.833],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":22,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":30,"s":[100,100]},{"t":40,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[3,3],[-3,3],[-3,-3],[3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[15,15],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":12,"s":[0,0]},{"i":{"x":[0.833,0.833],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":22,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":30,"s":[100,100]},{"t":40,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21,9],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":12,"s":[0,0]},{"i":{"x":[0.833,0.833],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":22,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":30,"s":[100,100]},{"t":40,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false},{"ty":"tr","p":{"a":0,"k":[15,15],"ix":2},"a":{"a":0,"k":[15,15],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"5","np":3,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,21],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":9,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":19,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":27,"s":[100,100]},{"t":37,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[3,3],[-3,3],[-3,-3],[3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[9,15],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":9,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":19,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":27,"s":[100,100]},{"t":37,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[3,3],[-3,3],[-3,-3],[3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[15,9],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":9,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":19,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":27,"s":[100,100]},{"t":37,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21,3],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":9,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":19,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":27,"s":[100,100]},{"t":37,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":4,"mn":"ADBE Vector Group","hd":false},{"ty":"tr","p":{"a":0,"k":[12,12],"ix":2},"a":{"a":0,"k":[12,12],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"4","np":4,"cix":2,"bm":0,"ix":4,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,2.999],[3,2.999],[3,-2.999],[-3,-2.999]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,15],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":6,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":16,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":24,"s":[100,100]},{"t":34,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[3,3],[-3,3],[-3,-3],[3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[9,9],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":6,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":16,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":24,"s":[100,100]},{"t":34,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[15,3],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":6,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":16,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":24,"s":[100,100]},{"t":34,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false},{"ty":"tr","p":{"a":0,"k":[9,9],"ix":2},"a":{"a":0,"k":[9,9],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"3","np":3,"cix":2,"bm":0,"ix":5,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,9],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":3,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":13,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":21,"s":[100,100]},{"t":31,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-2.999,3],[2.999,3],[2.999,-3],[-2.999,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[9,3],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":3,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.167,0.167],"y":[0,0]},"t":13,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":21,"s":[100,100]},{"t":31,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"cube","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"tr","p":{"a":0,"k":[6,6],"ix":2},"a":{"a":0,"k":[6,6],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"2","np":2,"cix":2,"bm":0,"ix":6,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-3,3],[3,3],[3,-3],[-3,-3]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[3,3],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":0,"s":[0,0]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":10,"s":[100,100]},{"i":{"x":[0.667,0.667],"y":[1,1]},"o":{"x":[0.333,0.333],"y":[0,0]},"t":18,"s":[100,100]},{"t":28,"s":[0,0]}],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"1","np":2,"cix":2,"bm":0,"ix":7,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":46,"st":0,"bm":0}],"markers":[]}',
    ),
    eb = [163 / 255, 254 / 255, 68 / 255, 1],
    ew = structuredClone(ek);
  function ej({ active: e }) {
    let t = (0, n.useRef)(null),
      [a, s] = (0, n.useState)(!1);
    (0, n.useEffect)(() => {
      let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
        t = () => s(e.matches);
      return (t(), e.addEventListener("change", t), () => e.removeEventListener("change", t));
    }, []);
    let r = (0, n.useCallback)(() => {
      if (e && !a) {
        (t.current?.setSpeed(1), t.current?.play());
        return;
      }
      t.current?.goToAndStop(20, !0);
    }, [e, a]);
    return (
      (0, n.useEffect)(() => {
        r();
      }, [r]),
      (0, i.jsx)(ey(), {
        className: "agent-thinking-animation",
        animationData: ew,
        autoplay: e && !a,
        loop: e && !a,
        lottieRef: t,
        onDOMLoaded: r,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
        style: { width: 18, height: 18, flexShrink: 0 },
        "aria-hidden": "true",
      })
    );
  }
  function eN({ attachment: e, onRemove: t }) {
    let a = "ready" === e.status ? e.document.fileName : e.fileName,
      n = "ready" === e.status ? e.document.size : e.size;
    return (0, i.jsxs)("div", {
      className: `canvas-agent-prd-attachment is-${e.status}`,
      children: [
        (0, i.jsx)("span", {
          className: "canvas-agent-prd-attachment__icon",
          children: (0, i.jsx)(c.n, {
            icon: "uploading" === e.status ? d.Nzk2 : d.QcfV,
            size: 18,
            strokeWidth: 1.7,
            className: "uploading" === e.status ? "animate-spin" : void 0,
          }),
        }),
        (0, i.jsxs)("span", {
          className: "canvas-agent-prd-attachment__copy",
          children: [
            (0, i.jsx)("strong", { title: a, children: a }),
            (0, i.jsx)("small", {
              children:
                "uploading" === e.status
                  ? "正在读取文档"
                  : "error" === e.status
                    ? e.message
                    : `${e.document.format.toUpperCase()} \xb7 ${n >= 1048576 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`} \xb7 ${e.document.characterCount.toLocaleString()} 字`,
            }),
          ],
        }),
        (0, i.jsx)("button", {
          type: "button",
          onClick: t,
          "aria-label": `移除${a}`,
          title: "移除文档",
          children: (0, i.jsx)(c.n, { icon: d.ze4L, size: 13, strokeWidth: 1.8 }),
        }),
      ],
    });
  }
  !(function e(t) {
    if (t && "object" == typeof t) {
      if ("fl" === t.ty) {
        let e = t.c;
        e && Array.isArray(e.k) && (e.k = [...eb]);
      }
      Object.values(t).forEach(e);
    }
  })(ew);
  var eA = a(1823),
    eS = a(56825);
  let eE = { width: 640, height: 360 };
  function eC(e) {
    let t = Math.min(...e.map((e) => e.x)),
      a = Math.min(...e.map((e) => e.y));
    return {
      x: t,
      y: a,
      w: Math.max(...e.map((e) => e.x + e.w)) - t,
      h: Math.max(...e.map((e) => e.y + e.h)) - a,
    };
  }
  function e$(e, t = [], a = 64) {
    if (0 === e.length || 0 === t.length) return e;
    let i = e.map((e) => ({ ...e }));
    for (let e = 0; e <= t.length; e += 1) {
      let e = eC(i),
        n = t.filter(
          (t) =>
            e.x < t.x + t.w + a &&
            e.x + e.w + a > t.x &&
            e.y < t.y + t.h + a &&
            e.y + e.h + a > t.y,
        );
      if (0 === n.length) break;
      let s = Math.max(...n.map((e) => e.x + e.w + a)),
        r = Math.max(a, s - e.x);
      i = i.map((e) => ({ ...e, x: e.x + r }));
    }
    return i;
  }
  function eI(e) {
    return `result-${e.id}`;
  }
  function eD(e, t) {
    let a = Object.entries(e.artifacts ?? {}).find(([, e]) => e.some((e) => e.id === t.id))?.[0],
      i = a?.match(/^generate-(\d+)$/)?.[1];
    if (i) return e.compiledPrompt?.outputs[Number(i) - 1]?.variantKey;
  }
  function eP(e) {
    return Math.max(
      460,
      168 + 21 * e.split("\n").reduce((e, t) => e + Math.max(1, Math.ceil(t.length / 28)), 0),
    );
  }
  async function eM(
    { task: e, sourceBounds: t, viewportBounds: a, occupiedBounds: i = [] },
    n = {},
  ) {
    var s, r, o, l, c;
    let d, u, m, p, h, x, f, g, v, y, k, b, w, j;
    if (!e.compiledPrompt) throw Error(`Canvas Agent task has no compiled prompt: ${e.id}`);
    let N = e.compiledPrompt.outputs.length > 1 && e.compiledPrompt.summary.includes("分镜"),
      A = e.compiledPrompt.outputs.length > 1 && e.compiledPrompt.summary.startsWith("Ian 小蓝滴"),
      S = e.compiledPrompt.outputs.some((e) => F(e.variantKey)),
      E =
        N || A
          ? ""
          : S
            ? ((s = e.compiledPrompt),
              [
                `# ${s.summary}`,
                s.originalGoal
                  ? `## 用户目标
${s.originalGoal}`
                  : "",
                "## 3D 产物",
                ...s.outputs.map(
                  (e, t) => `- ${t + 1}. ${e.variantDifference ?? e.variantKey ?? e.mediaType}`,
                ),
                s.sharedConstraints.length > 0
                  ? `## 重建规格
${s.sharedConstraints.map((e) => `- ${e}`).join("\n")}`
                  : "",
                s.negativeConstraints?.length
                  ? `## 可信边界
${s.negativeConstraints.map((e) => `- ${e}`).join("\n")}`
                  : "",
              ]
                .filter(Boolean)
                .join("\n\n"))
            : ((d = (r = e.compiledPrompt).outputs.map((e, t) => {
                let a = r.outputs.length > 1 ? `生成提示词 ${t + 1}` : "生成提示词";
                return [
                  `## ${a}`,
                  e.prompt,
                  e.negativePrompt
                    ? `
### 避免内容
${e.negativePrompt}`
                    : "",
                ]
                  .filter(Boolean)
                  .join("\n");
              })),
              [
                `# ${r.summary}`,
                r.originalGoal
                  ? `## 用户目标
${r.originalGoal}`
                  : "",
                ...d,
                r.sharedConstraints.length > 0
                  ? `## 统一约束
${r.sharedConstraints.map((e) => `- ${e}`).join("\n")}`
                  : "",
              ]
                .filter(Boolean)
                .join("\n\n")),
      C = i.filter((t) => t.taskId !== e.id),
      $ = N
        ? ((o = e.compiledPrompt),
          (u = t ? t.x + t.w + 96 : a.x + 64),
          (m = t ? t.y : a.y + 64),
          (h = Math.max(
            ...(p = o.outputs.map((e, t) => {
              let a, i;
              return (
                (a = o.outputs[t]),
                (i = String(t + 1).padStart(2, "0")),
                [
                  `# 分镜提示词 KF#${i}`,
                  o.originalGoal
                    ? `## 用户目标
${o.originalGoal}`
                    : "",
                  `## 生成提示词
${a.prompt}`,
                  a.negativePrompt
                    ? `## 避免内容
${a.negativePrompt}`
                    : "",
                  o.sharedConstraints.length > 0
                    ? `## 统一约束
${o.sharedConstraints.map((e) => `- ${e}`).join("\n")}`
                    : "",
                ]
                  .filter(Boolean)
                  .join("\n\n")
              );
            })).map(eP),
          )),
          (f = e$(
            (x = p.map((e, t) => {
              let a = Math.floor(t / 2),
                i = String(t + 1).padStart(2, "0");
              return {
                type: "create-prompt-node",
                nodeRef: `professional-prompt-${t + 1}`,
                title: `分镜提示词 KF#${i}`,
                content: e,
                bounds: { x: u + (t % 2) * 504, y: m + a * (h + 64), w: 440, h: h },
              };
            })).map(({ bounds: e }) => e),
            C,
            64,
          )),
          x.map((e, t) => ({ ...e, bounds: f[t] })))
        : A
          ? ((l = e.compiledPrompt),
            (g = t ? t.x + t.w + 96 : a.x + 64),
            (v = t ? t.y : a.y + 64),
            (k = Math.max(
              ...(y = l.outputs.map((e, t) => {
                let a;
                return (
                  (a = l.outputs[t]),
                  [
                    `# 小蓝滴配图方案 ${t + 1}`,
                    l.originalGoal
                      ? `## 用户内容
${l.originalGoal}`
                      : "",
                    `## 认知锚点与生成提示词
${a.prompt}`,
                    a.negativePrompt
                      ? `## 避免内容
${a.negativePrompt}`
                      : "",
                  ]
                    .filter(Boolean)
                    .join("\n\n")
                );
              })).map(eP),
            )),
            (w = e$(
              (b = y.map((e, t) => ({
                type: "create-prompt-node",
                nodeRef: `professional-prompt-${t + 1}`,
                title: `小蓝滴配图方案 ${t + 1}`,
                content: e,
                bounds: { x: g + (t % 2) * 504, y: v + Math.floor(t / 2) * (k + 64), w: 440, h: k },
              }))).map(({ bounds: e }) => e),
              C,
              64,
            )),
            b.map((e, t) => ({ ...e, bounds: w[t] })))
          : [
              {
                type: "create-prompt-node",
                nodeRef: "professional-prompt",
                title: S
                  ? "图片转 3D 规格"
                  : (c = e.compiledPrompt).summary.startsWith("画布 3D 贴纸")
                    ? "3D 贴纸转换规格"
                    : c.summary.startsWith("Ian 小蓝滴")
                      ? "小蓝滴配图方案"
                      : c.summary.includes("社交卡")
                        ? "社交卡编排方案"
                        : c.summary.startsWith("人物写真")
                          ? "人物写真导演方案"
                          : c.summary.startsWith("手绘故事视频")
                            ? "手绘故事分镜"
                            : c.summary.startsWith("古诗词丝绸视频")
                              ? "古诗词场景与运镜方案"
                              : c.summary.startsWith("Antibes Holiday")
                                ? "Antibes 插画方案"
                                : c.summary.startsWith("静态图运镜导演")
                                  ? "静态图运镜方案"
                                  : c.summary.startsWith("品牌贴纸写真")
                                    ? "品牌贴纸写真方案"
                                    : c.summary.startsWith("金属 Logo 雕塑")
                                      ? "金属 Logo 雕塑方案"
                                      : c.summary.startsWith("Playful App Icon")
                                        ? "App 图标设计方案"
                                        : "专业提示词",
                content: E,
                bounds: e$(
                  [
                    ((j = eP(E)),
                    {
                      x: t ? t.x + t.w + 96 : a.x + Math.max(48, (a.w - 440) / 2),
                      y: t ? t.y : a.y + 64,
                      w: 440,
                      h: j,
                    }),
                  ],
                  C,
                  64,
                )[0],
              },
            ],
      I = eS.g_.parse({
        id: `agent-prompt-${e.id}`,
        taskId: e.id,
        createdAt: n.now?.() ?? new Date().toISOString(),
        commands: $,
      }),
      D = await (n.publish ?? eA.z.publish)(I);
    if ("rejected" === D.status) throw Error(D.errors[0]?.message ?? "提示词画板写入失败");
    return D;
  }
  async function eB({ task: e, sourceBounds: t, viewportBounds: a, occupiedBounds: i }, n = {}) {
    if ("writing-canvas" !== e.status)
      throw Error(`Canvas Agent task must be writing-canvas before writeback: ${e.id}`);
    let s = (function ({
        task: e,
        sourceBounds: t,
        viewportBounds: a,
        occupiedBounds: i = [],
        gap: n,
      }) {
        let s,
          r,
          o =
            ((s = e.artifacts ?? {}),
            [
              ...(r = e.executionPlan?.steps.map((e) => e.id) ?? []),
              ...Object.keys(e.artifacts ?? {})
                .sort()
                .filter((e) => !r.includes(e)),
            ].flatMap((e) => s[e] ?? [])),
          l = i.filter((t) => t.taskId === e.id),
          c = (function ({
            artifacts: e,
            sourceBounds: t,
            viewportBounds: a,
            occupiedBounds: i = [],
            gap: n = 64,
            videoSize: s = eE,
          }) {
            if (0 === e.length) return [];
            let r = Math.min(2, e.length),
              o = e.map((e) => ({
                artifact: e,
                size: (function (e, t, a) {
                  if ("image" === e.kind) return { width: e.width, height: e.height };
                  if ("model3d" === e.kind) return { width: 720, height: 720 };
                  let i = t ? { width: t.w, height: t.h } : a;
                  return (function (e, t) {
                    if (!e || "adaptive" === e) return t;
                    let [a, i] = e.split(":").map(Number),
                      n = Math.max(t.width, t.height);
                    return a >= i
                      ? { width: n, height: Math.round((n * i) / a) }
                      : { width: Math.round((n * a) / i), height: n };
                  })(e.aspectRatio, i);
                })(e, t, s),
              })),
              l = (function (e, t) {
                let a = [];
                for (let i = 0; i < e.length; i += t) a.push(e.slice(i, i + t));
                return a;
              })(o, r),
              c = Array.from({ length: r }, (e, t) =>
                Math.max(...o.filter((e, a) => a % r === t).map(({ size: e }) => e.width)),
              ),
              d = c.map((e, t) => c.slice(0, t).reduce((e, t) => e + t + n, 0)),
              u = c.reduce((e, t) => e + t, 0) + n * Math.max(0, r - 1),
              m = l.map((e) => Math.max(...e.map(({ size: e }) => e.height))),
              p = m.reduce((e, t) => e + t, 0) + n * Math.max(0, l.length - 1),
              h = t ? t.y : a.y + Math.max(0, (a.h - p) / 2),
              x = (t ? t.x + t.w + n : void 0) ?? a.x + Math.max(0, (a.w - u) / 2),
              f = h,
              g = l.flatMap((e, t) => {
                let a = e.map(({ artifact: e, size: t }, a) => ({
                  artifact: e,
                  bounds: { x: x + d[a], y: f, w: t.width, h: t.height },
                }));
                return ((f += m[t] + n), a);
              }),
              v = e$(
                g.map(({ bounds: e }) => e),
                i,
                n,
              );
            return g.map((e, t) => ({ ...e, bounds: v[t] }));
          })({
            artifacts: o,
            sourceBounds: l.length > 0 ? eC(l) : t,
            viewportBounds: a,
            occupiedBounds: i.filter((t) => t.taskId !== e.id),
            gap: n,
          }),
          d = [],
          u = [],
          m = new Map();
        for (let { artifact: t } of c) {
          let a = eD(e, t);
          a && m.set(a, eI(t));
        }
        for (let { artifact: t, bounds: a } of c) {
          let i = eI(t),
            n = eD(e, t);
          (u.push(i),
            "image" === t.kind
              ? d.push({ type: "create-image-node", nodeRef: i, artifact: t, bounds: a })
              : "video" === t.kind
                ? d.push({
                    type: "create-video-node",
                    nodeRef: i,
                    artifact: t,
                    prompt: e.userInstruction,
                    bounds: a,
                  })
                : d.push({ type: "create-3d-model-node", nodeRef: i, artifact: t, bounds: a }));
          let s = (function (e) {
              let t = e?.match(/^(world|handdrawn|poem)-scene-(\d{2})-video$/);
              return t ? `${t[1]}-scene-${t[2]}-image` : void 0;
            })(n),
            r = s ? m.get(s) : void 0;
          r
            ? d.push({ type: "connect-nodes", sourceNodeRef: r, targetNodeRef: i })
            : e.selectedCanvasId &&
              d.push({ type: "connect-nodes", sourceNodeId: e.selectedCanvasId, targetNodeRef: i });
        }
        let p = u[0];
        return (
          p &&
            (d.push({ type: "set-recommended-result", nodeRef: p }),
            d.push({ type: "focus-results", nodeRefs: u })),
          eS.g_.parse({
            id: `canvas-write-${e.id}-r${e.revision}`,
            taskId: e.id,
            createdAt: e.updatedAt,
            commands: d,
          })
        );
      })({ task: e, sourceBounds: t, viewportBounds: a, occupiedBounds: i }),
      r = await (n.publish ?? eA.z.publish)(s),
      o = await (n.fetcher ?? fetch)(`/api/agent/tasks/${encodeURIComponent(e.id)}/writeback`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(r),
      }),
      l = await o.json();
    if (!o.ok || !l.task) throw Error(l.error ?? "画布写回确认失败");
    return l.task;
  }
  function ez(e) {
    return {
      skillId: e.skillId,
      requestedOutputCount: e.requestedOutputCount,
      executionMode: e.executionMode ?? "confirm",
      continuationOfTaskId: e.id,
    };
  }
  async function e_(e) {
    let t = await e.text(),
      a = {};
    try {
      let e = t ? JSON.parse(t) : null;
      a = e && "object" == typeof e && !Array.isArray(e) ? e : {};
    } catch {
      throw Error(
        /<!doctype html|<html[\s>]/i.test(t)
          ? `Agent 服务返回了网页而不是任务数据（HTTP ${e.status}）。请确认项目服务已正确启动。`
          : `Agent 服务返回了无效数据（HTTP ${e.status}）。`,
      );
    }
    if (!e.ok || !a.task) throw Error(a.error ?? "Canvas Agent 请求失败");
    return a.task;
  }
  async function eT(e, t) {
    let a;
    for (let i = 0; i < 2; i += 1)
      try {
        return await fetch(e, t);
      } catch (e) {
        if (
          ((a = e),
          !(
            e instanceof TypeError &&
            /fetch failed|failed to fetch|networkerror|econnrefused/i.test(e.message)
          ) || 1 === i)
        )
          break;
      }
    let i = a instanceof Error ? a.message : String(a);
    throw Error(`Agent 任务接口连接失败（${e}）：${i}`);
  }
  let eR = {
      queued: "队列中",
      understanding: "理解需求",
      "reading-skill": "读取 Skill",
      "reading-canvas": "读取画布",
      "compiling-prompt": "整理提示词",
      "awaiting-confirmation": "等待确认",
      planning: "规划步骤",
      executing: "生成中",
      "writing-canvas": "写回画布",
      completed: "完成",
      "partially-completed": "部分完成",
      failed: "失败",
      cancelled: "取消",
    },
    eL = (0, n.createContext)(null),
    eV = "asui-canvas:agent-execution-mode",
    eF = [4, 6, 8, 12],
    eO = [3, 4, 5, 6],
    eG = [2, 4, 6, 8],
    eW = [1, 2, 3, 4],
    eK = [2, 3, 4, 5, 6],
    eU = [
      { value: "auto", label: "自动" },
      { value: "standard", label: "标准" },
      { value: "hd", label: "高清" },
      { value: "ultra", label: "超清" },
    ],
    eH = [
      { label: "1:1", width: 1024, height: 1024 },
      { label: "3:4", width: 768, height: 1024 },
      { label: "4:3", width: 1024, height: 768 },
      { label: "移动端", width: 750, height: 1624 },
      { label: "9:16", width: 1080, height: 1920 },
      { label: "16:9", width: 1024, height: 576 },
    ],
    eq = [
      { label: "HD", width: 1024, height: 576 },
      { label: "Full HD", width: 1920, height: 1080 },
    ],
    eX = {
      adaptive: "自动",
      "16:9": "16:9",
      "4:3": "4:3",
      "1:1": "1:1",
      "3:4": "3:4",
      "9:16": "9:16",
      "21:9": "21:9",
    };
  function eJ(e) {
    let t = e?.userInstruction.trim();
    return t ? (t.length > 34 ? `${t.slice(0, 34)}…` : t) : "新对话";
  }
  function eQ(e) {
    if (e?.width && e.height) return eZ(e.width, e.height);
  }
  function eZ(e, t) {
    let a = (function e(t, a) {
      return 0 === a ? Math.abs(t) : e(a, t % a);
    })(e, t);
    return `${e} \xd7 ${t} \xb7 ${e / a}:${t / a}`;
  }
  let eY = {
    "procedural-three-model": "程序化 3D 模型",
    "three-front-three-quarter": "前侧三分之四",
    "three-side-profile": "正侧面",
    "three-rear-three-quarter": "后侧三分之四",
    "three-top-detail": "顶部与结构细节",
    "three-turntable": "360\xb0 环绕预览",
  };
  function e0({ task: e, readOnly: t = !1 }) {
    let a,
      s,
      r = (0, n.useContext)(eL),
      o = e.compiledPrompt,
      l = o?.outputs[0],
      u = !!(
        !t &&
        o?.outputs.every(
          (e) =>
            "image" === e.mediaType &&
            (e.operation ?? "create") === "create" &&
            e.width === l?.width &&
            e.height === l?.height,
        )
      ),
      m = !!(!t && o?.outputs.length && o.outputs.every((e) => "video" === e.mediaType)),
      p = !!(!t && o?.outputs.length && o.outputs.every((e) => "image" === e.mediaType)),
      h = o?.summary.includes("分镜") ?? !1,
      x = o?.outputs.filter((e) => "image" === e.mediaType).length ?? 0,
      f = o?.outputs.filter((e) => "video" === e.mediaType).length ?? 0,
      g = o?.outputs.some((e) => F(e.variantKey)) ?? !1,
      v = o?.outputs.some((e) => e.variantKey?.startsWith("world-scene-")) ?? !1,
      [y, k] = (0, n.useState)(String(l?.width ?? 1024)),
      [b, w] = (0, n.useState)(String(l?.height ?? 1024)),
      [j, N] = (0, n.useState)(e.requestedQualityPreset ?? "auto"),
      [A, S] = (0, n.useState)(Math.min(8, e.requestedOutputCount ?? Math.max(1, x))),
      [E, C] = (0, n.useState)(e.requestedBackground ?? "auto"),
      [$, I] = (0, n.useState)(""),
      [D, P] = (0, n.useState)(String(l?.durationSeconds ?? 4)),
      [M, T] = (0, n.useState)(_.E.includes(l?.resolution) ? l?.resolution : "720p"),
      [R, L] = (0, n.useState)(_.U.includes(l?.aspectRatio) ? l?.aspectRatio : "adaptive"),
      [V, O] = (0, n.useState)(null),
      { isExecuting: G, label: W } =
        ((s = (a = !ep(e) && ("confirming" === V || em.has(e.status)))
          ? "执行中"
          : "cancelled" === e.status
            ? "已取消"
            : "completed" === e.status || "partially-completed" === e.status
              ? "已完成"
              : "failed" === e.status
                ? "执行失败"
                : t
                  ? "已确认"
                  : "等待确认"),
        { isExecuting: a, label: s });
    (0, n.useEffect)(() => {
      let e = () => {
        I((0, B.HU)().model);
      };
      return (e(), window.addEventListener(B.iF, e), () => window.removeEventListener(B.iF, e));
    }, []);
    let K = (0, z.CF)($),
      U = K ? E : "auto";
    if (!o) return null;
    let H = Number(y),
      q = Number(b),
      X =
        Number.isInteger(H) &&
        Number.isInteger(q) &&
        H >= 64 &&
        H <= 8192 &&
        q >= 64 &&
        q <= 8192 &&
        (!h || 9 * H == 16 * q),
      J = Number(D),
      Q = Number.isInteger(J) && J >= 4 && J <= 15,
      Z = Number.isInteger(A) && A >= 1 && A <= 8,
      Y = p && 1 === x,
      ee = u && X ? eZ(H, q) : eQ(l),
      et = async () => {
        if (r && !V) {
          O("confirming");
          try {
            await r.confirmTask(e.id, {
              ...(u && X ? { width: H, height: q } : {}),
              ...(m && Q ? { durationSeconds: J, resolution: M, aspectRatio: R } : {}),
              ...(p && Z ? { ...(Y ? { count: A } : {}), qualityPreset: j, background: U } : {}),
            });
          } catch {
            O(null);
          }
        }
      },
      ea = async () => {
        if (r && !V) {
          O("cancelling");
          try {
            await r.cancelTask(e.id);
          } catch {
            O(null);
          }
        }
      };
    return (0, i.jsxs)("div", {
      className: "agent-bubble agent-bubble--assistant agent-prompt-review",
      children: [
        (0, i.jsxs)("div", {
          className: "agent-prompt-review__header",
          children: [
            (0, i.jsx)("span", { children: "专业提示词已准备好" }),
            (0, i.jsx)("span", { "aria-live": "polite", children: W }),
          ],
        }),
        (0, i.jsx)("p", { className: "agent-prompt-review__summary", children: o.summary }),
        (0, i.jsxs)("div", {
          className: "agent-prompt-review__meta",
          children: [
            (0, i.jsx)("span", {
              children: g
                ? [`${x} 张参考图`, f > 0 ? `${f} 段环绕视频` : ""].filter(Boolean).join(" \xb7 ")
                : v
                  ? `${x} 张场景图 \xb7 ${f} 段运镜视频`
                  : `${o.outputs.length} 个生成结果`,
            }),
            !g && ee && (0, i.jsx)("span", { children: ee }),
            m && (0, i.jsxs)("span", { children: [J, " 秒 \xb7 ", M, " \xb7 ", eX[R]] }),
          ],
        }),
        (0, i.jsx)("div", {
          className: "agent-prompt-review__content",
          children: o.outputs.map((e, t) => {
            var a, n, s, r, l, c;
            let d,
              p,
              h = u && X ? ee : eQ(e),
              x =
                u && X
                  ? ((a = e.prompt),
                    (n = e.width),
                    (s = e.height),
                    n && s
                      ? a
                          .split(`${n} \xd7 ${s}`)
                          .join(`${H} \xd7 ${q}`)
                          .split(`${n}x${s}`)
                          .join(`${H}x${q}`)
                      : a)
                  : e.prompt,
              f =
                m && Q
                  ? ((r = e.durationSeconds),
                    (l = e.resolution),
                    (c = e.aspectRatio),
                    (d = x),
                    r && (d = d.split(`${r} 秒`).join(`${J} 秒`)),
                    l && (d = d.split(l).join(M)),
                    (p = "adaptive" === R ? "画幅比例：自动适配参考帧或内容" : `画幅比例：${R}`),
                    c && "adaptive" !== c
                      ? (d = d.split(`画幅比例：${c}`).join(p).split(`画幅比例 ${c}`).join(p))
                      : d.includes(p) ||
                        (d = `${d}
${p}`),
                    d)
                  : x;
            return (0, i.jsxs)(
              "section",
              {
                children: [
                  (0, i.jsxs)("strong", {
                    children: [
                      (function (e, t, a) {
                        let i = t.variantKey ? eY[t.variantKey] : void 0;
                        if (i) return i;
                        let n = t.variantKey?.match(/^world-scene-(\d{2})-(image|video)$/);
                        if (n)
                          return `场景 ${n[1]} \xb7 ${"image" === n[2] ? "场景图" : "运镜视频"}`;
                        let s = t.variantKey?.match(/^social-card-(\d{2})$/);
                        if (s) return `社交卡 ${s[1]}`;
                        let r = t.variantKey?.match(/^portrait-(\d{2})$/);
                        if (r) return `写真版本 ${r[1]}`;
                        let o = t.variantKey?.match(/^handdrawn-scene-(\d{2})-(image|video)$/);
                        return o
                          ? `段落 ${o[1]} \xb7 ${"image" === o[2] ? "手绘成片" : "揭示动画"}`
                          : e.summary.includes("分镜")
                            ? `KF#${String(a + 1).padStart(2, "0")}`
                            : e.outputs.length > 1
                              ? `版本 ${a + 1}`
                              : "最终提示词";
                      })(o, e, t),
                      h ? ` \xb7 ${h}` : "",
                    ],
                  }),
                  (0, i.jsx)("p", { children: f }),
                ],
              },
              e.id,
            );
          }),
        }),
        u &&
          (0, i.jsxs)("div", {
            className: "agent-prompt-review__size-editor",
            children: [
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__size-heading",
                children: [
                  (0, i.jsxs)("span", {
                    children: [
                      (0, i.jsx)(c.n, { icon: d.BakQ, size: 14, strokeWidth: 1.8 }),
                      "生成尺寸",
                    ],
                  }),
                  (0, i.jsx)("small", { children: h ? "分镜固定 16:9" : "选择比例或输入宽高" }),
                ],
              }),
              (0, i.jsx)("div", {
                className: `agent-prompt-review__size-presets${h ? " is-storyboard" : ""}`,
                role: "group",
                "aria-label": "选择生成尺寸",
                children: (h ? eq : eH).map((e) => {
                  let t = H === e.width && q === e.height;
                  return (0, i.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: t ? "is-active" : void 0,
                      "aria-pressed": t,
                      onClick: () => {
                        (k(String(e.width)), w(String(e.height)));
                      },
                      children: [
                        (0, i.jsx)("span", { children: e.label }),
                        (0, i.jsxs)("small", { children: [e.width, "\xd7", e.height] }),
                      ],
                    },
                    e.label,
                  );
                }),
              }),
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__size-inputs",
                children: [
                  (0, i.jsxs)("label", {
                    children: [
                      (0, i.jsx)("span", { children: "W" }),
                      (0, i.jsx)("input", {
                        type: "number",
                        min: 64,
                        max: 8192,
                        step: 1,
                        inputMode: "numeric",
                        value: y,
                        onChange: (e) => k(e.target.value),
                        "aria-label": "生成宽度",
                      }),
                    ],
                  }),
                  (0, i.jsx)("span", { "aria-hidden": "true", children: "\xd7" }),
                  (0, i.jsxs)("label", {
                    children: [
                      (0, i.jsx)("span", { children: "H" }),
                      (0, i.jsx)("input", {
                        type: "number",
                        min: 64,
                        max: 8192,
                        step: 1,
                        inputMode: "numeric",
                        value: b,
                        onChange: (e) => w(e.target.value),
                        "aria-label": "生成高度",
                      }),
                    ],
                  }),
                ],
              }),
              !X &&
                (0, i.jsx)("p", {
                  className: "agent-prompt-review__size-error",
                  role: "alert",
                  children: h
                    ? "分镜宽高需为 16:9，且在 64 到 8192 之间"
                    : "宽高需为 64 到 8192 之间的整数",
                }),
            ],
          }),
        p &&
          (0, i.jsxs)("div", {
            className: "agent-prompt-review__image-editor",
            children: [
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__size-heading",
                children: [
                  (0, i.jsxs)("span", {
                    children: [
                      (0, i.jsx)(c.n, { icon: d.ExNZ, size: 14, strokeWidth: 1.8 }),
                      "图像设置",
                    ],
                  }),
                  (0, i.jsx)("small", { children: "确认后交给生图模型" }),
                ],
              }),
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__image-choice",
                children: [
                  (0, i.jsx)("span", { children: "质量" }),
                  (0, i.jsx)("div", {
                    className: "agent-prompt-review__image-quality-options",
                    role: "group",
                    "aria-label": "图像质量",
                    children: eU.map((e) =>
                      (0, i.jsx)(
                        "button",
                        {
                          type: "button",
                          className: j === e.value ? "is-active" : void 0,
                          "aria-pressed": j === e.value,
                          onClick: () => N(e.value),
                          children: e.label,
                        },
                        e.value,
                      ),
                    ),
                  }),
                ],
              }),
              Y &&
                (0, i.jsxs)("div", {
                  className: "agent-prompt-review__image-choice",
                  children: [
                    (0, i.jsx)("span", { children: "生成张数" }),
                    (0, i.jsxs)("div", {
                      className: "agent-prompt-review__image-count-stepper",
                      "aria-label": "生成张数",
                      children: [
                        (0, i.jsx)("button", {
                          type: "button",
                          "aria-label": "减少生成张数",
                          onClick: () => S((e) => Math.max(1, e - 1)),
                          disabled: A <= 1,
                          children: "−",
                        }),
                        (0, i.jsxs)("output", { children: [A, " 张"] }),
                        (0, i.jsx)("button", {
                          type: "button",
                          "aria-label": "增加生成张数",
                          onClick: () => S((e) => Math.min(8, e + 1)),
                          disabled: A >= 8,
                          children: "+",
                        }),
                      ],
                    }),
                  ],
                }),
              (0, i.jsxs)("button", {
                type: "button",
                className: "agent-prompt-review__image-background",
                "aria-pressed": "transparent" === U,
                disabled: !K,
                onClick: () => C((e) => ("transparent" === e ? "auto" : "transparent")),
                children: [
                  (0, i.jsxs)("span", {
                    children: [
                      (0, i.jsx)("strong", { children: "透明背景" }),
                      (0, i.jsx)("small", {
                        children: K ? "输出带 Alpha 通道的 PNG" : "仅 Image 2 / 2.5 模型支持",
                      }),
                    ],
                  }),
                  (0, i.jsx)("i", { "aria-hidden": "true", children: (0, i.jsx)("b", {}) }),
                ],
              }),
            ],
          }),
        m &&
          (0, i.jsxs)("div", {
            className: "agent-prompt-review__video-editor",
            children: [
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__size-heading",
                children: [
                  (0, i.jsxs)("span", {
                    children: [
                      (0, i.jsx)(c.n, { icon: d.$e38, size: 14, strokeWidth: 1.8 }),
                      "视频参数",
                    ],
                  }),
                  (0, i.jsx)("small", { children: "确认后交给视频模型" }),
                ],
              }),
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__video-options",
                children: [
                  (0, i.jsxs)("label", {
                    children: [
                      (0, i.jsx)("span", { children: "时长" }),
                      (0, i.jsx)("input", {
                        type: "number",
                        min: 4,
                        max: 15,
                        step: 1,
                        value: D,
                        onChange: (e) => P(e.target.value),
                        "aria-label": "视频时长",
                      }),
                      (0, i.jsx)("small", { children: "秒" }),
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    className: "agent-prompt-review__video-choice",
                    children: [
                      (0, i.jsx)("span", { children: "清晰度" }),
                      (0, i.jsx)("div", {
                        role: "group",
                        "aria-label": "视频清晰度",
                        children: _.E.map((e) =>
                          (0, i.jsx)(
                            "button",
                            {
                              type: "button",
                              className: M === e ? "is-active" : void 0,
                              "aria-pressed": M === e,
                              onClick: () => T(e),
                              children: e,
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    className: "agent-prompt-review__video-choice",
                    children: [
                      (0, i.jsx)("span", { children: "画幅" }),
                      (0, i.jsx)("div", {
                        role: "group",
                        "aria-label": "视频画幅比例",
                        children: _.U.map((e) =>
                          (0, i.jsx)(
                            "button",
                            {
                              type: "button",
                              className: R === e ? "is-active" : void 0,
                              "aria-pressed": R === e,
                              onClick: () => L(e),
                              title: "adaptive" === e ? "根据参考帧或内容自动适配" : `${e} 画幅`,
                              children: eX[e],
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              !Q &&
                (0, i.jsx)("p", {
                  className: "agent-prompt-review__size-error",
                  role: "alert",
                  children: "视频时长需为 4 到 15 秒之间的整数",
                }),
            ],
          }),
        (!t || G) &&
          (0, i.jsxs)(i.Fragment, {
            children: [
              (0, i.jsx)("p", {
                className: "agent-prompt-review__hint",
                children: G
                  ? "正在执行当前任务，完成后会自动写回画布。"
                  : "提示词已同步到画布。确认后我会自动生成并写回结果。",
              }),
              (0, i.jsxs)("div", {
                className: "agent-prompt-review__actions",
                children: [
                  !G &&
                    (0, i.jsx)("button", {
                      type: "button",
                      className: "is-secondary",
                      disabled: null !== V,
                      onClick: (e) => {
                        (e.preventDefault(), e.stopPropagation(), ea());
                      },
                      children: "cancelling" === V ? "取消中" : "取消",
                    }),
                  (0, i.jsxs)("button", {
                    type: "button",
                    className: "is-primary",
                    "aria-busy": G,
                    disabled: G || null !== V || (u && !X) || (m && !Q),
                    onClick: (e) => {
                      (e.preventDefault(), e.stopPropagation(), et());
                    },
                    children: [
                      (0, i.jsx)(c.n, {
                        icon: G ? d.Nzk2 : d.udU,
                        size: 14,
                        strokeWidth: 1.8,
                        className: G ? "animate-spin" : void 0,
                      }),
                      G ? "执行中" : "确认并生成",
                    ],
                  }),
                ],
              }),
            ],
          }),
      ],
    });
  }
  function e1({ task: e }) {
    let t = (0, n.useContext)(eL),
      a = e.interpretation?.choiceGroups ?? [],
      [s, r] = (0, n.useState)({}),
      [o, l] = (0, n.useState)(!1);
    if (0 === a.length || t?.activeChoiceTaskId !== e.id) return null;
    let c = a.every((e) => s[e.id]),
      d = async () => {
        if (!t || !c || o) return;
        let i = a.map((e) => s[e.id]?.value).filter((e) => !!e);
        if (0 !== i.length) {
          l(!0);
          try {
            await t.submitChoice(e, i.join(" / "));
          } finally {
            l(!1);
          }
        }
      };
    return (0, i.jsxs)("div", {
      className: "agent-clarification-choices",
      children: [
        a.map((e) =>
          (0, i.jsxs)(
            "fieldset",
            {
              children: [
                (0, i.jsx)("legend", { children: e.label }),
                (0, i.jsx)("div", {
                  className: "agent-clarification-choices__options",
                  children: e.options.map((a) => {
                    let n = s[e.id]?.id === a.id;
                    return (0, i.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: n ? "is-selected" : void 0,
                        "aria-pressed": n,
                        disabled: o,
                        onClick: () => {
                          "open-settings" === a.action
                            ? t?.openApiSettings()
                            : r((t) => ({ ...t, [e.id]: a }));
                        },
                        children: [
                          (0, i.jsx)("span", { children: a.label }),
                          a.description && (0, i.jsx)("small", { children: a.description }),
                        ],
                      },
                      a.id,
                    );
                  }),
                }),
              ],
            },
            e.id,
          ),
        ),
        a.some((e) => e.options.some((e) => "submit" === e.action)) &&
          (0, i.jsx)("button", {
            type: "button",
            className: "agent-clarification-choices__submit",
            disabled: !c || o,
            onClick: () => void d(),
            children: o ? "提交中" : (e.interpretation?.choiceSubmitLabel ?? "确认选择"),
          }),
      ],
    });
  }
  function e3({ task: e, messageKind: t }) {
    let a,
      s = (0, n.useContext)(eL),
      [r, o] = (0, n.useState)(!1);
    if ("prompt-review" === t)
      return (0, i.jsx)(e0, { task: e, readOnly: "awaiting-confirmation" !== e.status });
    if (!ep(e)) return null;
    let l = eh(e),
      u = ex(e),
      m = async () => {
        if (s && !r) {
          o(!0);
          try {
            await s.retryTask(e.id);
          } catch {
            o(!1);
          }
        }
      };
    return (0, i.jsxs)("div", {
      className: `agent-bubble agent-bubble--assistant agent-bubble--result status-${e.status}`,
      children: [
        u
          ? (0, i.jsxs)("div", {
              className: "agent-capability-intro",
              children: [
                (0, i.jsx)("h3", {
                  className: "agent-capability-intro__heading",
                  children: "有什么可以帮助你的？\uD83E\uDD14",
                }),
                (0, i.jsxs)("div", {
                  className: "agent-capability-intro__list",
                  children: [
                    (0, i.jsxs)("div", {
                      className: "agent-capability-intro__item",
                      children: [
                        (0, i.jsx)("span", {
                          className: "agent-capability-intro__emoji",
                          "aria-hidden": "true",
                          children: "\uD83C\uDFA8",
                        }),
                        (0, i.jsx)("strong", { children: "生成图片" }),
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className: "agent-capability-intro__item",
                      children: [
                        (0, i.jsx)("span", {
                          className: "agent-capability-intro__emoji",
                          "aria-hidden": "true",
                          children: "\uD83C\uDFAC",
                        }),
                        (0, i.jsx)("span", { children: "生成视频" }),
                      ],
                    }),
                  ],
                }),
                (0, i.jsx)("p", {
                  className: "agent-capability-intro__footer",
                  children: "告诉我你的需求哟～",
                }),
              ],
            })
          : (0, i.jsx)("p", { className: "agent-result-copy", children: l }),
        (0, i.jsx)(e1, { task: e }),
        (0, i.jsxs)("div", {
          className: "agent-result-meta",
          children: [
            (0, i.jsx)("time", {
              dateTime: e.completedAt ?? e.updatedAt,
              children:
                ((a = e.completedAt ?? e.updatedAt),
                new Intl.DateTimeFormat("zh-CN", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: !1,
                }).format(new Date(a))),
            }),
            "failed" === e.status &&
              e.error?.retryable &&
              (0, i.jsxs)("button", {
                type: "button",
                disabled: r,
                onClick: () => void m(),
                children: [
                  (0, i.jsx)(c.n, { icon: d.w7aB, size: 13, strokeWidth: 1.8 }),
                  r ? "重试中" : "重试",
                ],
              }),
          ],
        }),
      ],
    });
  }
  function e6({ task: e, queuedBehind: t, onCancel: a }) {
    return (0, i.jsxs)("div", {
      className: "canvas-agent-active-thinking",
      role: "status",
      "aria-live": "polite",
      children: [
        (0, i.jsxs)("span", {
          className: "canvas-agent-active-thinking__title",
          children: [(0, i.jsx)(ej, { active: !0 }), (0, i.jsx)("strong", { children: "思考中" })],
        }),
        (0, i.jsxs)("span", {
          className: "canvas-agent-active-thinking__stage",
          children: [eR[e.status] ?? "处理中", t > 0 ? ` \xb7 ${t} 个排队` : ""],
        }),
        "writing-canvas" !== e.status &&
          (0, i.jsxs)("button", {
            type: "button",
            onClick: () => void a(e.id),
            "aria-label": "停止当前任务",
            title: "停止",
            children: [(0, i.jsx)(c.n, { icon: d.wFzN, size: 13, strokeWidth: 1.8 }), "停止"],
          }),
      ],
    });
  }
  function e2({
    open: e,
    className: t,
    onOpenSettings: a,
    selectionKey: m,
    getCanvasContext: p,
    getImageGenerationConfig: x,
    onClearCanvasContext: f,
    onImportImages: g,
    storyboardRequestKey: v = 0,
    addSelectionRequestKey: y = 0,
    onBusyChange: k,
    onForegroundTaskChange: z,
    onStartSlicing: _,
  }) {
    var T;
    let [F, U] = (0, n.useState)(""),
      [H, q] = (0, n.useState)(),
      X = (0, n.useCallback)((e) => {
        (U(e?.id ?? ""), q(e));
      }, []),
      [J, Q] = (0, n.useState)(""),
      [Z, Y] = (0, n.useState)("confirm"),
      [ee, et] = (0, n.useState)(6),
      [ea, ei] = (0, n.useState)(4),
      [en, es] = (0, n.useState)(4),
      [er, eo] = (0, n.useState)(1),
      [el, ed] = (0, n.useState)(4),
      [eu, em] = (0, n.useState)(""),
      [ef, ev] = (0, n.useState)(),
      [ey, ek] = (0, n.useState)(new Set()),
      [eb] = (0, n.useState)(() => new Date().toISOString()),
      [, ew] = (0, n.useState)(0),
      [ej, eA] = (0, n.useState)(() => {
        try {
          let e = (function (e) {
            if (!e) return "";
            try {
              let t = e.getItem(w) ?? "";
              return A(t) ? t : "";
            } catch {
              return "";
            }
          })(window.sessionStorage);
          if (e) return e;
          let t = new Date().toISOString();
          return (E(window.sessionStorage, t), t);
        } catch {
          return new Date().toISOString();
        }
      }),
      [eS, eE] = (0, n.useState)(!1),
      [eC, e$] = (0, n.useState)(50),
      [eI, eD] = (0, n.useState)(() => {
        let e = (function (e) {
            if (!e) return [];
            try {
              let t = e.getItem(j);
              if (!t) return [];
              let a = JSON.parse(t);
              if (!Array.isArray(a)) return [];
              return a.filter(S);
            } catch {
              return [];
            }
          })(window.localStorage),
          t = (function (e) {
            if (!e) return "";
            try {
              return e.getItem(N) ?? "";
            } catch {
              return "";
            }
          })(window.localStorage),
          a = e.find((e) => e.id === t),
          i = a?.startedAt === ej ? a : I(ej);
        return {
          activeId: i.id,
          sessions: a?.startedAt === ej ? e : [...e.filter((e) => e.id !== i.id), i],
        };
      }),
      eP = eI.activeId,
      eR = eI.sessions,
      eU = (0, n.useRef)(null),
      eH = (0, n.useRef)(null),
      eq = (0, n.useRef)(null),
      eX = (0, n.useRef)(0),
      eQ = (0, n.useRef)(0),
      [eZ, eY] = (0, n.useState)(),
      [e0, e1] = (0, n.useState)(""),
      [e4, e7] = (0, n.useState)(),
      [e5, e9] = (0, n.useState)(() => new Map()),
      e8 = R(H?.name),
      te = L(H?.name),
      tt = V(H?.name),
      ta = O(H?.name),
      ti = G(H?.name),
      tn = W(H?.name),
      ts = K(H?.name),
      tr = e8
        ? {
            label: "分镜张数",
            ariaLabel: "选择分镜张数",
            values: eF,
            value: ee,
            setValue: et,
            icon: d.$e38,
          }
        : ta
          ? {
              label: "世界场景数",
              ariaLabel: "选择世界场景数",
              values: eO,
              value: ea,
              setValue: ei,
              icon: d.FuUV,
            }
          : ti
            ? {
                label: "卡片张数",
                ariaLabel: "选择卡片张数",
                values: eG,
                value: en,
                setValue: es,
                icon: d.ExNZ,
              }
            : tn
              ? {
                  label: "写真版本",
                  ariaLabel: "选择写真版本数",
                  values: eW,
                  value: er,
                  setValue: eo,
                  icon: d.ExNZ,
                }
              : ts
                ? {
                    label: "故事段落",
                    ariaLabel: "选择手绘故事段落数",
                    values: eK,
                    value: el,
                    setValue: ed,
                    icon: d.$e38,
                  }
                : void 0,
      to = (0, n.useCallback)(() => {
        a
          ? a()
          : window.setTimeout(() => {
              window.dispatchEvent(new Event("asui:open-api-config"));
            }, 0);
      }, [a]),
      tl = (0, n.useCallback)((e) => !e.src || e5.get(e.nodeId) !== e.src, [e5]),
      tc = (0, n.useCallback)(() => {
        let e = p();
        return { ...e, canvasImagePreviews: e.canvasImagePreviews.filter(tl) };
      }, [p, tl]);
    (0, n.useEffect)(() => {
      eP && ($(window.localStorage, eP), E(window.sessionStorage, ej), C(window.localStorage, eR));
    }, [eP, ej, eR]);
    let td = (0, n.useMemo)(() => eR.find((e) => e.id === eP), [eP, eR]),
      tu = (0, n.useMemo)(() => (td && td.taskIds.length > 0 ? new Set(td.taskIds) : void 0), [td]),
      tm = (0, n.useMemo)(() => {
        if (td && !tu)
          return eR
            .filter((e) => e.startedAt > td.startedAt)
            .sort((e, t) => e.startedAt.localeCompare(t.startedAt))[0]?.startedAt;
      }, [tu, td, eR]),
      tp = (0, n.useCallback)(
        (e) => {
          eP &&
            eD((t) => {
              let a = t.sessions.map((t) => {
                if (t.id !== eP) return t;
                let a = t.taskIds.includes(e.id) ? t.taskIds : [...t.taskIds, e.id];
                return {
                  ...t,
                  taskIds: a,
                  title: "新对话" === t.title ? eJ(e) : t.title,
                  updatedAt: e.updatedAt,
                };
              });
              return { ...t, sessions: a };
            });
        },
        [eP],
      ),
      {
        tasks: th,
        sessionTaskIds: tx,
        foregroundTask: tf,
        isLoading: tg,
        error: tv,
        submitMessage: ty,
        submitText: tk,
        submitChoice: tb,
        cancelTask: tw,
        confirmTask: tj,
        retryTask: tN,
        submitPrdDocument: tA,
      } = (function ({
        getCanvasContext: e,
        getImageGenerationConfig: t,
        selectedSkillId: a,
        selectedTextModel: i,
        requestedOutputCount: s,
        executionMode: r,
        conversationStartedAt: o,
        conversationEndedAt: l,
        conversationKey: c,
        conversationTaskIds: d,
        onBusyChange: u,
        onForegroundTaskChange: m,
        onTaskCreated: p,
        prdDocument: h,
        onPrdDocumentSubmitted: x,
      }) {
        let [f, g] = (0, n.useState)([]),
          [v, y] = (0, n.useState)(() => new Set()),
          [k, b] = (0, n.useState)(!0),
          [w, j] = (0, n.useState)(""),
          N = (0, n.useRef)(new Map()),
          A = (0, n.useRef)(""),
          S = (0, n.useRef)(""),
          E = (0, n.useRef)(new Set()),
          C = (0, n.useRef)(new Set()),
          $ = (0, n.useRef)(new Map()),
          I = (0, n.useCallback)(
            (e) => (d ? d.has(e.id) : !o || (e.createdAt >= o && (!l || e.createdAt < l))),
            [l, o, d],
          ),
          z = (0, n.useMemo)(
            () =>
              f
                .filter((e) => v.has(e.id))
                .filter((e) => !ep(e) && "awaiting-confirmation" !== e.status)
                .sort((e, t) => e.createdAt.localeCompare(t.createdAt))[0],
            [v, f],
          ),
          _ = (0, n.useCallback)((e) => {
            (C.current.add(e), y((t) => new Set([...t, e])));
          }, []);
        (0, n.useEffect)(() => {
          let e = new Set();
          ((C.current = e), y(e));
        }, [c]);
        let T = (0, n.useCallback)((e) => {
          g((t) => [e, ...t.filter(({ id: t }) => t !== e.id)]);
        }, []);
        ((0, n.useEffect)(() => {
          let e = !0;
          return (
            (async () => {
              try {
                let t = await fetch("/api/agent/tasks", { cache: "no-store" }),
                  a = await t.json();
                if (!t.ok || !a.tasks) throw Error(a.error ?? "无法读取 Agent 任务");
                e && g(a.tasks);
              } catch (t) {
                e && j(t instanceof Error ? t.message : "无法读取 Agent 任务");
              } finally {
                e && b(!1);
              }
            })(),
            () => {
              e = !1;
            }
          );
        }, []),
          (0, n.useEffect)(() => {
            (u?.(!!z), m?.(z));
          }, [z, u, m]),
          (0, n.useEffect)(() => {
            var t, a;
            let i =
              ((t = f.filter((e) => !E.current.has(e.id))),
              (a = C.current),
              t
                .filter(
                  (e) =>
                    a.has(e.id) &&
                    !!e.compiledPrompt &&
                    ["awaiting-confirmation", "planning", "executing", "writing-canvas"].includes(
                      e.status,
                    ),
                )
                .sort((e, t) => e.createdAt.localeCompare(t.createdAt))[0]);
            if (!i) return;
            let n = !1;
            return (
              E.current.add(i.id),
              (async () => {
                try {
                  let t = e(),
                    a = N.current.get(i.id);
                  await eM({
                    task: i,
                    sourceBounds: a?.sourceBounds ?? t.sourceBounds,
                    viewportBounds: a?.viewportBounds ?? t.viewportBounds,
                    occupiedBounds: a?.occupiedBounds ?? t.occupiedBounds,
                  });
                } catch (e) {
                  (E.current.delete(i.id),
                    n || j(e instanceof Error ? e.message : "提示词画板写入失败"));
                }
              })(),
              () => {
                n = !0;
              }
            );
          }, [e, f]),
          (0, n.useEffect)(() => {
            if (!z) return;
            let a = !1,
              i = `${z.id}:${z.revision}:${z.status}`,
              n = async () => {
                if (S.current !== i) {
                  S.current = i;
                  try {
                    if ("writing-canvas" === z.status) {
                      let t = `${z.id}:${z.revision}`;
                      if (A.current === t) return;
                      A.current = t;
                      let i = e(),
                        n = N.current.get(z.id),
                        s = await eB({
                          task: z,
                          sourceBounds: n?.sourceBounds ?? i.sourceBounds,
                          viewportBounds: n?.viewportBounds ?? i.viewportBounds,
                          occupiedBounds: i.occupiedBounds,
                        });
                      a || T(s);
                      return;
                    }
                    let i = (0, B.HU)(),
                      n = t?.() ?? i,
                      s = await eT(`/api/agent/tasks/${encodeURIComponent(z.id)}/run`, {
                        method: "POST",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify({
                          conversationHistory: (function (e, t) {
                            let a = [...e].sort((e, t) => e.createdAt.localeCompare(t.createdAt)),
                              i = t ? a.findIndex((e) => e.id === t) : -1,
                              n = i >= 0 ? a[i]?.skillId : void 0,
                              s = i >= 0 ? a.slice(0, i) : a,
                              r = i >= 0 ? a[i] : void 0,
                              o = s;
                            if (r?.continuationOfTaskId) {
                              let e = new Map(a.map((e) => [e.id, e])),
                                t = [],
                                i = new Set(),
                                n = r.continuationOfTaskId;
                              for (; n && !i.has(n); ) {
                                i.add(n);
                                let a = e.get(n);
                                if (!a || a.createdAt >= r.createdAt) break;
                                (t.unshift(a), (n = a.continuationOfTaskId));
                              }
                              o = t;
                            } else if (i >= 0) {
                              o = [];
                              for (let e = s.length - 1; e >= 0; e -= 1) {
                                let t = s[e];
                                if (t.skillId !== n) break;
                                o.unshift(t);
                              }
                            }
                            return o
                              .filter((e) => ep(e) && "cancelled" !== e.status)
                              .slice(-6)
                              .flatMap((e) => [
                                { role: "user", content: e.userInstruction.slice(0, 4e3) },
                                { role: "assistant", content: eh(e).slice(0, 4e3) },
                              ])
                              .slice(-12);
                          })(f.filter(I), z.id),
                          agentCredentials: {
                            provider: i.agentProvider,
                            protocol: i.agentProtocol,
                            baseUrl: i.agentBaseUrl,
                            apiKey: i.agentApiKey,
                            model: $.current.get(z.id) || i.agentModel,
                          },
                          textCredentials: {
                            provider: i.textProvider,
                            protocol: i.textProtocol,
                            baseUrl: i.textBaseUrl,
                            apiKey: i.textApiKey,
                            model: i.textModel,
                          },
                          imageCredentials: {
                            provider: n.imageProvider,
                            baseUrl: n.baseUrl,
                            apiKey: n.apiKey,
                            apiSecret: n.imageApiSecret,
                            model: n.model,
                          },
                          videoCredentials: {
                            provider: i.videoProvider,
                            videoBaseUrl: i.videoBaseUrl,
                            videoApiKey: i.videoApiKey,
                            videoApiSecret: i.videoApiSecret,
                            videoModel: i.videoModel,
                          },
                        }),
                      }),
                      r = await e_(s);
                    a || T(r);
                  } catch (e) {
                    ((A.current = ""),
                      S.current === i && (S.current = ""),
                      a || j(e instanceof Error ? e.message : "Agent 任务推进失败"));
                  }
                }
              },
              s = window.setTimeout(
                () => void n(),
                (function (e) {
                  if ("executing" !== e.status || !e.activeStepId) return 750;
                  let t = e.executionPlan?.steps.find((t) => t.id === e.activeStepId),
                    a = !!e.providerJobIds?.[e.activeStepId];
                  return t?.tool === "generate_video" && "running" === t.status && a ? 2500 : 750;
                })(z),
              );
            return () => {
              ((a = !0), window.clearTimeout(s));
            };
          }, [l, o, z, e, t, I, f, T]));
        let R = (0, n.useCallback)(
            async (t, n) => {
              var o, l, c;
              let d = t.trim();
              if (!d) return;
              j("");
              let u = e(),
                m =
                  ((o = u.snapshot),
                  (l = u.canvasImagePreviews),
                  (c = u.selectionPreviews),
                  (function (e, t, a) {
                    if (!D.test(a)) return e;
                    let i = M(a, t),
                      n = i[0],
                      s = i[1];
                    if (!n) return e;
                    let r = (e) => {
                      if (e.media?.mediaType !== "image") return e;
                      let t = e.id === n ? "first-frame" : e.id === s ? "last-frame" : void 0;
                      return { ...e, media: { ...e.media, videoFrameRole: t } };
                    };
                    return {
                      ...e,
                      sourceNode: e.sourceNode ? r(e.sourceNode) : void 0,
                      references: e.references.map(r),
                    };
                  })(
                    (function (e, t, a) {
                      let i = P(a, t);
                      if (0 === i.length) return e;
                      let n = e.sourceNode?.id,
                        s = new Map(e.references.map((e) => [e.id, e])),
                        r = new Map(t.map((e) => [e.nodeId, e.contextNode])),
                        o = new Set(i),
                        l = i.flatMap((e) => {
                          if (e === n) return [];
                          let t = r.get(e) ?? s.get(e);
                          return t ? [t] : [];
                        });
                      return {
                        ...e,
                        references: [...l, ...e.references.filter((e) => !o.has(e.id))],
                      };
                    })(o, l, d),
                    P(d, l).length > 0 ? l : c,
                    d,
                  )),
                f = await fetch("/api/agent/tasks", {
                  method: "POST",
                  headers: { "content-type": "application/json" },
                  body: JSON.stringify({
                    userInstruction: d,
                    prdDocument: h,
                    executionMode: n?.executionMode ?? r,
                    requestedOutputCount: n?.requestedOutputCount ?? s,
                    selectedCanvasId: m.selectedNodeId,
                    skillId: a || n?.skillId,
                    continuationOfTaskId: n?.continuationOfTaskId,
                    contextSnapshot: m,
                  }),
                }),
                g = await e_(f);
              (_(g.id),
                p?.(g),
                N.current.set(g.id, {
                  sourceBounds: u.sourceBounds,
                  viewportBounds: u.viewportBounds,
                  occupiedBounds: u.occupiedBounds,
                }));
              let v = i?.trim();
              (v && $.current.set(g.id, v), T(g), h && x?.());
            },
            [r, e, s, _, a, i, h, x, p, T],
          ),
          L = (0, n.useCallback)(
            async (e) => {
              let t =
                "string" == typeof e
                  ? e.trim()
                  : e.content
                      .filter((e) => "text" === e.type)
                      .map((e) => e.text)
                      .join("\n")
                      .trim();
              if (!t) return;
              let i = [...f]
                .filter(
                  (e) =>
                    I(e) &&
                    C.current.has(e.id) &&
                    "completed" === e.status &&
                    e.skillId &&
                    e.interpretation?.intent === "conversation" &&
                    (!a || e.skillId === a) &&
                    !ex(e),
                )
                .sort((e, t) => t.createdAt.localeCompare(e.createdAt))[0];
              await R(t, i ? ez(i) : void 0);
            },
            [I, a, R, f],
          ),
          V = (0, n.useCallback)(
            async (e, t, a) => {
              (j(""), _(e));
              try {
                let i = await fetch(`/api/agent/tasks/${encodeURIComponent(e)}/${t}`, {
                  method: "POST",
                  headers: a ? { "content-type": "application/json" } : void 0,
                  body: a ? JSON.stringify(a) : void 0,
                });
                T(await e_(i));
              } catch (e) {
                throw (j(e instanceof Error ? e.message : "Agent 任务操作失败"), e);
              }
            },
            [_, T],
          );
        return {
          tasks: f,
          sessionTaskIds: v,
          foregroundTask: z,
          isLoading: k,
          error: w,
          clearError: () => j(""),
          submitMessage: L,
          submitText: (e) => L(e),
          submitPrdDocument: () => R("请完整分析这份 PRD，并生成统一设计语言和对应 UI 设计稿。"),
          submitChoice: (e, t) => R(t, ez(e)),
          cancelTask: (e) => V(e, "cancel"),
          confirmTask: (e, t) => V(e, "confirm", t),
          retryTask: (e) => V(e, "retry"),
        };
      })({
        getCanvasContext: tc,
        getImageGenerationConfig: x,
        selectedSkillId: F,
        selectedTextModel: J,
        requestedOutputCount: tr?.value,
        executionMode: Z,
        conversationStartedAt: ej,
        conversationEndedAt: tm,
        conversationKey: eP,
        conversationTaskIds: tu,
        onTaskCreated: tp,
        onBusyChange: k,
        onForegroundTaskChange: z,
        prdDocument: eZ?.status === "ready" ? eZ.document : void 0,
        onPrdDocumentSubmitted: () => eY(void 0),
      }),
      tS = (0, n.useMemo)(
        () =>
          (function (e, t) {
            if (0 === e.length) return [];
            let a = [...e],
              i = [...a].sort((e, t) => e.startedAt.localeCompare(t.startedAt)),
              n = i[0]?.startedAt,
              s = n ? t.filter((e) => e.createdAt < n) : [];
            if (s.length > 0 && !a.some((e) => "conversation-legacy" === e.id)) {
              let e = [...s].sort((e, t) => e.createdAt.localeCompare(t.createdAt)),
                t = e[0];
              a.push({
                id: "conversation-legacy",
                startedAt: t.createdAt,
                updatedAt: t.updatedAt,
                title: eJ(t),
                taskIds: e.map((e) => e.id),
              });
            }
            return a
              .map((e, a, i) => {
                let n = i
                    .filter((t) => t.startedAt > e.startedAt)
                    .sort((e, t) => e.startedAt.localeCompare(t.startedAt))[0]?.startedAt,
                  s = t
                    .filter(
                      (t) =>
                        e.taskIds.includes(t.id) ||
                        (t.createdAt >= e.startedAt && (!n || t.createdAt < n)),
                    )
                    .sort((e, t) => e.createdAt.localeCompare(t.createdAt));
                return 0 === s.length
                  ? e
                  : {
                      ...e,
                      title: "新对话" === e.title ? eJ(s[0]) : e.title,
                      updatedAt: s.reduce(
                        (e, t) => (e > t.updatedAt ? e : t.updatedAt),
                        e.updatedAt,
                      ),
                      taskIds: [...new Set([...e.taskIds, ...s.map((e) => e.id)])],
                    };
              })
              .sort((e, t) => t.startedAt.localeCompare(e.startedAt));
          })(eR, th),
        [eR, th],
      ),
      tE = (0, n.useMemo)(() => tS.find((e) => e.id === eP), [eP, tS]),
      tC = (0, n.useMemo)(() => (tE && tE.taskIds.length > 0 ? new Set(tE.taskIds) : void 0), [tE]),
      t$ = (0, n.useMemo)(() => {
        if (tE && !tC)
          return tS
            .filter((e) => e.startedAt > tE.startedAt)
            .sort((e, t) => e.startedAt.localeCompare(t.startedAt))[0]?.startedAt;
      }, [tE, tS, tC]);
    (0, n.useEffect)(() => {
      0 !== tS.length && C(window.localStorage, tS);
    }, [tS]);
    let tI = (0, n.useMemo)(
        () =>
          new Set(
            tc()
              .occupiedBounds.map(({ taskId: e }) => e)
              .filter((e) => !!e),
          ),
        [tc, m, th],
      ),
      tD = (0, n.useMemo)(
        () =>
          (function ({
            tasks: e,
            activeConversationTaskIds: t,
            conversationStartedAt: a,
            conversationEndedAt: i,
            sessionTaskIds: n,
            canvasTaskIds: s,
          }) {
            return e.filter(
              (e) =>
                (t ? t.has(e.id) : e.createdAt >= a && (!i || e.createdAt < i)) ||
                n.has(e.id) ||
                ("awaiting-confirmation" === e.status && !!e.compiledPrompt && s.has(e.id)),
            );
          })({
            tasks: th,
            activeConversationTaskIds: tC,
            conversationStartedAt: ej,
            conversationEndedAt: t$,
            sessionTaskIds: tx,
            canvasTaskIds: tI,
          }),
        [tI, ej, tC, t$, tx, th],
      ),
      tP = (0, n.useMemo)(
        () =>
          [...tD]
            .sort((e, t) => e.createdAt.localeCompare(t.createdAt))
            .flatMap((e) => {
              let t = new Date(e.createdAt),
                a = [
                  {
                    id: `${e.id}-user`,
                    role: "user",
                    content: [
                      {
                        type: "text",
                        text: e.retryOfTaskId ? "正在重试原任务" : e.userInstruction,
                      },
                    ],
                    attachments: [],
                    createdAt: t,
                    metadata: { custom: { taskId: e.id } },
                  },
                ],
                i = e.history.findLast((e) => "awaiting-confirmation" === e.status),
                n = !!(e.compiledPrompt && ("awaiting-confirmation" === e.status || i));
              return (
                (ep(e) || "awaiting-confirmation" === e.status) &&
                  (n &&
                    a.push({
                      id: `${e.id}-assistant-review`,
                      role: "assistant",
                      content: [
                        { type: "text", text: e.compiledPrompt?.summary ?? "专业提示词已准备好" },
                      ],
                      status: { type: "complete", reason: "stop" },
                      createdAt: new Date(e.promptConfirmedAt ?? i?.createdAt ?? e.updatedAt),
                      metadata: {
                        unstable_state: null,
                        unstable_annotations: [],
                        unstable_data: [],
                        steps: [],
                        custom: {
                          taskId: e.id,
                          taskStatus: e.status,
                          messageKind: "prompt-review",
                        },
                      },
                    }),
                  ep(e) &&
                    a.push({
                      id: `${e.id}-assistant`,
                      role: "assistant",
                      content: [{ type: "text", text: eh(e) }],
                      status: { type: "complete", reason: "stop" },
                      createdAt: new Date(e.completedAt ?? e.updatedAt),
                      metadata: {
                        unstable_state: null,
                        unstable_annotations: [],
                        unstable_data: [],
                        steps: [],
                        custom: { taskId: e.id, taskStatus: e.status },
                      },
                    })),
                a
              );
            }),
        [tD],
      ),
      tM = (0, n.useMemo)(() => {
        let e = [...tD].sort((e, t) => t.createdAt.localeCompare(e.createdAt))[0];
        return e?.interpretation?.choiceGroups?.length ? e.id : void 0;
      }, [tD]),
      tB = (0, n.useMemo)(
        () => ({
          activeChoiceTaskId: tM,
          cancelTask: tw,
          confirmTask: tj,
          retryTask: tN,
          submitChoice: tb,
          openApiSettings: to,
        }),
        [tM, tw, tj, to, tN, tb],
      ),
      tz = (0, s.U)({ messages: tP, isLoading: tg, isRunning: !!tf, onNew: ty }),
      t_ = (0, n.useCallback)(
        (e) => {
          let t = e.trim();
          t &&
            eZ?.status !== "uploading" &&
            eZ?.status !== "error" &&
            (eq.current?.clear(),
            tk(t).catch((e) => {
              ev({ kind: "error", message: e instanceof Error ? e.message : "Agent 发送失败" });
            }));
        },
        [eZ?.status, tk],
      ),
      tT =
        ((T = tf?.id),
        th.filter((e) => tx.has(e.id) && "queued" === e.status && e.id !== T).length),
      tR = [...tD].reverse().find((e) => {
        if (ey.has(e.id) || "completed" !== e.status || (e.completedAt ?? e.updatedAt) < eb)
          return !1;
        let t = Object.values(e.artifacts ?? {})
            .flat()
            .some((e) => "image" === e.kind),
          a = [
            e.userInstruction,
            e.interpretation?.normalizedInstruction,
            e.compiledPrompt?.summary,
          ]
            .filter(Boolean)
            .join(" ");
        return (
          t &&
          e.resultNodeIds.length > 0 &&
          /(?:UI|UX|界面|设计稿|网页|网站|App|应用界面|后台|仪表盘|dashboard)/i.test(a)
        );
      });
    (0, n.useEffect)(() => {
      let e = window.requestAnimationFrame(() => {
        let e = window.localStorage.getItem(eV);
        ("auto" === e || "confirm" === e) && Y(e);
      });
      return () => window.cancelAnimationFrame(e);
    }, []);
    let tL = (0, n.useCallback)(async () => {
      (em(""), Y("confirm"), window.localStorage.setItem(eV, "confirm"));
      try {
        let e = await fetch("/api/agent/skills", { cache: "no-store" }),
          t = await e.json();
        if (!e.ok) throw Error(t.error ?? "无法读取分镜 Skill");
        let a = t.skills?.find((e) => e.available && R(e.name));
        if (!a) {
          let e = t.discovered?.find((e) => R(e.name));
          if (!e) throw Error("未找到分镜 Skill");
          let i = await fetch("/api/agent/skills/import", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ mode: "local", sourcePath: e.path }),
            }),
            n = await i.json();
          if (!i.ok || !n.skill) throw Error(n.error ?? "分镜 Skill 调用失败");
          a = n.skill;
        }
        (U(a.id), q(a));
      } catch (e) {
        em(e instanceof Error ? e.message : "分镜 Skill 调用失败");
      }
    }, []);
    (0, n.useEffect)(() => {
      if (v <= 0) return;
      let e = window.requestAnimationFrame(() => {
        tL();
      });
      return () => window.cancelAnimationFrame(e);
    }, [tL, v]);
    let { selectionPreviews: tV, canvasImagePreviews: tF } = (0, n.useMemo)(() => {
        if (!e) return { selectionPreviews: [], canvasImagePreviews: [], revision: m };
        try {
          let e = tc();
          return {
            selectionPreviews: e.selectionPreviews,
            canvasImagePreviews: e.canvasImagePreviews,
            revision: m,
          };
        } catch {
          return { selectionPreviews: [], canvasImagePreviews: [], revision: m };
        }
      }, [tc, e, m]),
      tO = P(e0, tF),
      tG = P(e0, tV),
      tW = tO.length > 0 ? tO : M(e0, tV),
      tK = new Set([...tO, ...tG]),
      tU = D.test(e0),
      tH = e4?.toLocaleLowerCase("zh-CN") ?? "",
      tq = tF.map((e, t) => ({ ...e, alias: String(t + 1) })).filter(tl),
      tX = Array.from(new Set([...tq.map((e) => e.nodeId), ...tV.filter(tl).map((e) => e.nodeId)])),
      tJ =
        void 0 !== e4
          ? tq.filter(
              (e) => e.alias.startsWith(tH) || e.label.toLocaleLowerCase("zh-CN").includes(tH),
            )
          : [],
      tQ = (e) => {
        let t = tq.find((t) => t.nodeId === e.nodeId);
        eq.current?.insertMention({
          nodeId: e.nodeId,
          label: e.label,
          alias: e.alias ?? t?.alias ?? "1",
          src: e.src,
        });
      };
    (0, n.useEffect)(() => {
      if (y <= eX.current) return;
      let e = tV.find(tl);
      if (!e) return;
      eX.current = y;
      let t = tq.find((t) => t.nodeId === e.nodeId);
      (eq.current?.insertMention({
        nodeId: e.nodeId,
        label: e.label,
        alias: t?.alias ?? "1",
        src: e.src,
      }),
        eq.current?.focus());
    }, [y, tq, tl, tV]);
    let tZ = (0, n.useCallback)((e) => {
        ev({
          kind: "error",
          message:
            1 === e.length ? `引用图片“${e[0]}”已失效并移除` : `已移除 ${e.length} 个失效图片引用`,
        });
      }, []),
      tY = (0, n.useCallback)((e, t) => {
        e9((a) => {
          if (a.get(e) === t) return a;
          let i = new Map(a);
          return (i.set(e, t), i);
        });
      }, []);
    (0, n.useEffect)(() => {
      if (!ef) return;
      let e = window.setTimeout(() => ev(void 0), 2600);
      return () => window.clearTimeout(e);
    }, [ef]);
    let t0 = async (e) => {
        let t = Array.from(e.target.files ?? []).filter((e) =>
          e.type.toLowerCase().startsWith("image/"),
        );
        if (((e.target.value = ""), 0 !== t.length))
          try {
            (await g(t),
              ew((e) => e + 1),
              ev({ kind: "success", message: `已导入并引用 ${t.length} 张图片` }));
          } catch (e) {
            ev({ kind: "error", message: e instanceof Error ? e.message : "图片导入失败" });
          }
      },
      t1 = async (e) => {
        if (!/\.(?:pdf|docx|md)$/i.test(e.name))
          return void ev({ kind: "error", message: "仅支持 PDF、DOCX 和 Markdown 文档" });
        let t = ++eQ.current;
        (eY({ status: "uploading", fileName: e.name, size: e.size }),
          eZ?.status === "ready" &&
            fetch(`/api/prd/documents/${encodeURIComponent(eZ.document.id)}`, {
              method: "DELETE",
            }));
        try {
          let a = new FormData();
          a.set("file", e);
          let i = await fetch("/api/prd/documents", { method: "POST", body: a }),
            n = await i.json();
          if (!i.ok || !n.document) throw Error(n.error ?? "PRD 文档解析失败");
          if (eQ.current !== t)
            return void fetch(`/api/prd/documents/${encodeURIComponent(n.document.id)}`, {
              method: "DELETE",
            });
          (eY({ status: "ready", document: n.document }),
            U("builtin-prd-ui-design"),
            q(void 0),
            ev({ kind: "success", message: "PRD 已读取，将使用 PRD UI 设计稿 Skill" }));
        } catch (a) {
          if (eQ.current !== t) return;
          eY({
            status: "error",
            fileName: e.name,
            size: e.size,
            message: a instanceof Error ? a.message : "PRD 文档解析失败",
          });
        }
      },
      t3 = () => {
        ((eQ.current += 1),
          eY(void 0),
          eZ?.status === "ready" &&
            fetch(`/api/prd/documents/${encodeURIComponent(eZ.document.id)}`, {
              method: "DELETE",
            }));
      },
      t6 = (e) => {
        (e.stopPropagation(), e.nativeEvent.stopImmediatePropagation());
      },
      t2 = (0, n.useMemo)(
        () =>
          [...tS]
            .filter((e) => e.taskIds.length > 0 || e.id === eP)
            .sort((e, t) => t.updatedAt.localeCompare(e.updatedAt)),
        [eP, tS],
      ),
      t4 = t2.slice(0, eC);
    return (0, i.jsx)(r.o, {
      runtime: tz,
      children: (0, i.jsxs)("aside", {
        className: `canvas-agent-shell${e ? " is-open" : ""}${t ? ` ${t}` : ""}`,
        "aria-hidden": !e,
        "aria-label": "画布 Agent",
        inert: !e,
        onPointerDown: (e) => e.stopPropagation(),
        onCopy: t6,
        onCut: t6,
        onPaste: t6,
        children: [
          (0, i.jsxs)("header", {
            className: "canvas-agent-header",
            children: [
              (0, i.jsx)("div", {
                className: "canvas-agent-heading",
                children: (0, i.jsx)("h2", { children: eS ? "历史对话" : (tE?.title ?? "新对话") }),
              }),
              (0, i.jsxs)("div", {
                className: "canvas-agent-header-actions",
                children: [
                  (0, i.jsx)("button", {
                    type: "button",
                    className: "canvas-agent-icon-button",
                    onClick: () => {
                      t3();
                      let e = new Date().toISOString(),
                        t = I(e);
                      try {
                        (E(window.sessionStorage, e),
                          $(window.localStorage, t.id),
                          C(window.localStorage, [t, ...tS.filter((e) => e.id !== t.id)]));
                      } catch {}
                      (eD((e) => ({
                        activeId: t.id,
                        sessions: [t, ...e.sessions.filter((e) => e.id !== t.id)],
                      })),
                        eA(e),
                        eE(!1),
                        U(""),
                        q(void 0),
                        Q(""));
                    },
                    "aria-label": "新建对话",
                    title: "新建对话",
                    children: (0, i.jsx)(c.n, { icon: d._L6I, size: 20, strokeWidth: 1.7 }),
                  }),
                  (0, i.jsx)("button", {
                    type: "button",
                    className: `canvas-agent-icon-button${eS ? " is-active" : ""}`,
                    onClick: () => eE((e) => (e || e$(50), !e)),
                    "aria-label": "历史对话",
                    title: "历史对话",
                    children: (0, i.jsx)(c.n, { icon: d.p19M, size: 19, strokeWidth: 1.7 }),
                  }),
                  (0, i.jsx)("button", {
                    type: "button",
                    className: "canvas-agent-icon-button",
                    onClick: to,
                    "aria-label": "Agent 设置",
                    title: "API 设置",
                    children: (0, i.jsx)(c.n, { icon: d.AU2G, size: 19, strokeWidth: 1.7 }),
                  }),
                ],
              }),
            ],
          }),
          (0, i.jsx)(eL.Provider, {
            value: tB,
            children: (0, i.jsx)(o.hQ.Root, {
              className: "canvas-agent-thread",
              children: (0, i.jsxs)(o.hQ.Viewport, {
                className: "canvas-agent-viewport",
                children: [
                  eS
                    ? (0, i.jsxs)("div", {
                        className: "canvas-agent-history-list",
                        "aria-label": "历史对话列表",
                        children: [
                          0 === t4.length
                            ? (0, i.jsxs)("div", {
                                className: "canvas-agent-history-empty",
                                children: [
                                  (0, i.jsx)(c.n, { icon: d.p19M, size: 22, strokeWidth: 1.6 }),
                                  (0, i.jsx)("strong", { children: "还没有历史对话" }),
                                  (0, i.jsx)("span", {
                                    children: "开始一次对话后，它会出现在这里。",
                                  }),
                                ],
                              })
                            : t4.map((e) => {
                                var t;
                                return (0, i.jsxs)(
                                  "button",
                                  {
                                    type: "button",
                                    className: `canvas-agent-history-item${e.id === eP ? " is-active" : ""}`,
                                    onClick: () =>
                                      ((e) => {
                                        (t3(),
                                          eD((t) => ({
                                            activeId: e.id,
                                            sessions: t.sessions.some((t) => t.id === e.id)
                                              ? t.sessions.map((t) => (t.id === e.id ? e : t))
                                              : [e, ...t.sessions],
                                          })),
                                          eA(e.startedAt),
                                          eE(!1),
                                          U(""),
                                          q(void 0),
                                          Q(""));
                                        try {
                                          (E(window.sessionStorage, e.startedAt),
                                            $(window.localStorage, e.id));
                                        } catch {}
                                      })(e),
                                    children: [
                                      (0, i.jsxs)("span", {
                                        className: "canvas-agent-history-item__copy",
                                        children: [
                                          (0, i.jsx)("strong", { children: e.title }),
                                          (0, i.jsx)("span", {
                                            children:
                                              e.taskIds.length > 0
                                                ? `${e.taskIds.length} 条消息`
                                                : "当前对话",
                                          }),
                                        ],
                                      }),
                                      (0, i.jsx)("time", {
                                        dateTime: e.updatedAt,
                                        children:
                                          ((t = e.updatedAt),
                                          new Intl.DateTimeFormat("zh-CN", {
                                            month: "short",
                                            day: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: !1,
                                          }).format(new Date(t))),
                                      }),
                                    ],
                                  },
                                  e.id,
                                );
                              }),
                          t2.length > t4.length &&
                            (0, i.jsx)("button", {
                              type: "button",
                              className: "canvas-agent-history-more",
                              onClick: () => e$((e) => e + 50),
                              children: "加载更早记录",
                            }),
                        ],
                      })
                    : (0, i.jsxs)(i.Fragment, {
                        children: [
                          0 === tD.length &&
                            (0, i.jsxs)("div", {
                              className: "canvas-agent-empty",
                              children: [
                                e ? (0, i.jsx)(ec, {}) : null,
                                (0, i.jsx)("h3", { children: "有什么可以帮你？" }),
                                (0, i.jsx)("p", {
                                  children:
                                    "生成的图片、视频会放到画布上，点击画布内容即可继续引用给我。",
                                }),
                              ],
                            }),
                          [...tD]
                            .sort((e, t) => e.createdAt.localeCompare(t.createdAt))
                            .map((e) => {
                              let t = !!(
                                e.compiledPrompt &&
                                ("awaiting-confirmation" === e.status ||
                                  e.history.some((e) => "awaiting-confirmation" === e.status))
                              );
                              return (0, i.jsxs)(
                                "div",
                                {
                                  className: "canvas-agent-task-messages",
                                  children: [
                                    (0, i.jsx)("div", {
                                      className: "agent-message agent-message--user",
                                      children: (0, i.jsx)("div", {
                                        className: "agent-bubble agent-bubble--user",
                                        children: (0, i.jsx)("span", {
                                          className: "agent-message-text",
                                          children: e.retryOfTaskId
                                            ? "正在重试原任务"
                                            : e.userInstruction,
                                        }),
                                      }),
                                    }),
                                    t &&
                                      (0, i.jsx)("div", {
                                        className: "agent-message agent-message--assistant",
                                        children: (0, i.jsx)(e3, {
                                          task: e,
                                          messageKind: "prompt-review",
                                        }),
                                      }),
                                    ep(e) &&
                                      (0, i.jsx)("div", {
                                        className: "agent-message agent-message--assistant",
                                        children: (0, i.jsx)(e3, {
                                          task: e,
                                          messageKind: "result",
                                        }),
                                      }),
                                  ],
                                },
                                e.id,
                              );
                            }),
                        ],
                      }),
                  (0, i.jsx)("div", {
                    className: "canvas-agent-scroll-clearance",
                    "aria-hidden": "true",
                  }),
                  (0, i.jsxs)(o.hQ.ViewportFooter, {
                    className: "canvas-agent-composer-wrap",
                    children: [
                      (0, i.jsx)(h, {
                        position: "bottom",
                        height: 68,
                        className: "canvas-agent-scroll-edge-blur",
                      }),
                      tf && (0, i.jsx)(e6, { task: tf, queuedBehind: tT, onCancel: tw }),
                      tv &&
                        (0, i.jsx)("p", {
                          className: "canvas-agent-error",
                          role: "alert",
                          children: tv,
                        }),
                      eu &&
                        (0, i.jsx)("p", {
                          className: "canvas-agent-error",
                          role: "alert",
                          children: eu,
                        }),
                      ef &&
                        (0, i.jsx)("p", {
                          className: `canvas-agent-tool-feedback is-${ef.kind}`,
                          role: "status",
                          children: ef.message,
                        }),
                      tR &&
                        _ &&
                        (0, i.jsxs)("div", {
                          className: "canvas-agent-slice-suggestion",
                          role: "status",
                          children: [
                            (0, i.jsx)("span", {
                              className: "canvas-agent-slice-suggestion__icon",
                              children: (0, i.jsx)(c.n, {
                                icon: d.IKFN,
                                size: 17,
                                strokeWidth: 1.7,
                              }),
                            }),
                            (0, i.jsxs)("div", {
                              className: "canvas-agent-slice-suggestion__copy",
                              children: [
                                (0, i.jsx)("strong", { children: "已识别为 UI 设计稿" }),
                                (0, i.jsx)("span", { children: "需要继续切图吗？" }),
                              ],
                            }),
                            (0, i.jsx)("button", {
                              type: "button",
                              onClick: () => {
                                (_(tR.resultNodeIds, "automatic"),
                                  ek((e) => new Set([...e, tR.id])));
                              },
                              children: "一键切图",
                            }),
                            (0, i.jsx)("button", {
                              type: "button",
                              onClick: () => {
                                (_(tR.resultNodeIds, "manual"), ek((e) => new Set([...e, tR.id])));
                              },
                              children: "手动切图",
                            }),
                            (0, i.jsx)("button", {
                              type: "button",
                              className: "is-dismiss",
                              "aria-label": "暂不切图",
                              title: "暂不切图",
                              onClick: () => ek((e) => new Set([...e, tR.id])),
                              children: (0, i.jsx)(c.n, {
                                icon: d.ze4L,
                                size: 15,
                                strokeWidth: 1.7,
                              }),
                            }),
                          ],
                        }),
                      (0, i.jsxs)("div", {
                        className: "canvas-agent-composer-anchor",
                        children: [
                          tJ.length > 0 &&
                            (0, i.jsx)("div", {
                              className: "canvas-agent-mention-menu",
                              role: "listbox",
                              "aria-label": "引用画布图片",
                              children: tJ.map((e) =>
                                (0, i.jsxs)(
                                  "button",
                                  {
                                    type: "button",
                                    role: "option",
                                    "aria-selected": !1,
                                    onMouseDown: (e) => e.preventDefault(),
                                    onClick: () => tQ(e),
                                    children: [
                                      (0, i.jsx)("span", {
                                        className: "canvas-agent-mention-thumbnail",
                                        children: e.src
                                          ? (0, i.jsx)("img", {
                                              src: e.src,
                                              alt: "",
                                              onError: () => tY(e.nodeId, e.src),
                                            })
                                          : (0, i.jsx)(c.n, {
                                              icon: d.ExNZ,
                                              size: 14,
                                              strokeWidth: 1.7,
                                            }),
                                      }),
                                      (0, i.jsxs)("span", {
                                        children: ["@", e.alias, " \xb7 ", e.label],
                                      }),
                                    ],
                                  },
                                  e.nodeId,
                                ),
                              ),
                            }),
                          void 0 !== e4 &&
                            0 === tJ.length &&
                            (0, i.jsx)("div", {
                              className: "canvas-agent-mention-menu",
                              role: "status",
                              children: (0, i.jsx)("span", {
                                className: "canvas-agent-mention-empty",
                                children:
                                  0 === tq.length
                                    ? "当前画布暂无可引用图片"
                                    : "没有匹配的图片，请输入 @1 或 @文件名",
                              }),
                            }),
                          (0, i.jsx)(u.Ab, {
                            size: "md",
                            colorVariant: "colorful",
                            strength: 0.67,
                            borderRadius: 30,
                            className: "canvas-agent-composer-beam",
                            children: (0, i.jsxs)(l.z.Root, {
                              className: "canvas-agent-composer",
                              onDragOver: (e) => {
                                e.dataTransfer.types.includes("Files") && e.preventDefault();
                              },
                              onDrop: (e) => {
                                let t = Array.from(e.dataTransfer.files).find((e) =>
                                  /\.(?:pdf|docx|md)$/i.test(e.name),
                                );
                                t && (e.preventDefault(), t1(t));
                              },
                              onPaste: (e) => {
                                let t = Array.from(e.clipboardData.files).find((e) =>
                                  /\.(?:pdf|docx|md)$/i.test(e.name),
                                );
                                t && (e.preventDefault(), t1(t));
                              },
                              children: [
                                tV.length > 0 &&
                                  (0, i.jsx)("div", {
                                    className: "canvas-agent-selection-references",
                                    "aria-label": "当前引用的画布节点",
                                    children: tV.map((e) => {
                                      let t = tW.indexOf(e.nodeId),
                                        a =
                                          (tU
                                            ? 0 === t
                                              ? "首帧"
                                              : 1 === t
                                                ? "尾帧"
                                                : void 0
                                            : void 0) ?? (tK.has(e.nodeId) ? "已引用" : void 0);
                                      return (0, i.jsxs)(
                                        "div",
                                        {
                                          className: "canvas-agent-selection-reference",
                                          title: `${e.label} \xb7 ${e.nodeId}`,
                                          children: [
                                            (0, i.jsx)("span", {
                                              className: "canvas-agent-selection-thumbnail",
                                              children:
                                                e.src && "video" === e.mediaType
                                                  ? (0, i.jsx)("video", {
                                                      src: e.src,
                                                      muted: !0,
                                                      playsInline: !0,
                                                      preload: "metadata",
                                                    })
                                                  : e.src
                                                    ? (0, i.jsx)("img", {
                                                        src: e.src,
                                                        alt: e.label,
                                                        onError: () => tY(e.nodeId, e.src),
                                                      })
                                                    : (0, i.jsx)(c.n, {
                                                        icon: d.ExNZ,
                                                        size: 14,
                                                        strokeWidth: 1.7,
                                                      }),
                                            }),
                                            (0, i.jsxs)("button", {
                                              type: "button",
                                              className: "canvas-agent-selection-copy",
                                              onClick: () => tQ(e),
                                              title: `在提示词中引用 @${e.label}`,
                                              children: [
                                                (0, i.jsxs)("strong", { children: ["@", e.label] }),
                                                a && (0, i.jsx)("span", { children: a }),
                                              ],
                                            }),
                                            (0, i.jsx)("button", {
                                              type: "button",
                                              className: "canvas-agent-selection-remove",
                                              onClick: () => f(e.selectionId),
                                              "aria-label": `取消引用${e.label}`,
                                              title: "取消引用",
                                              children: (0, i.jsx)(c.n, {
                                                icon: d.ze4L,
                                                size: 12,
                                                strokeWidth: 1.8,
                                              }),
                                            }),
                                          ],
                                        },
                                        e.selectionId,
                                      );
                                    }),
                                  }),
                                eZ && (0, i.jsx)(eN, { attachment: eZ, onRemove: t3 }),
                                (0, i.jsx)(b, {
                                  ref: eq,
                                  className: `canvas-agent-input${tV.length > 0 || eZ ? " has-selection-reference" : ""}`,
                                  placeholder: e8
                                    ? "描述分镜主题，Enter 生成分镜提示词"
                                    : ta
                                      ? "描述世界主题并选择运镜，Enter 规划场景"
                                      : te
                                        ? "输入封面主题和主标题，Enter 发送"
                                        : tt
                                          ? "选中图片后描述四视角用途，Enter 发送"
                                          : ti
                                            ? "输入平台、内容和视觉系统，Enter 生成卡片方案"
                                            : tn
                                              ? "描述成年人物、场景和写真情绪，Enter 发送"
                                              : ts
                                                ? "输入故事或选中有序图片，Enter 生成手绘视频"
                                                : "输入消息，Enter 发送",
                                  onTextChange: e1,
                                  onSubmit: t_,
                                  disabled: eZ?.status === "uploading" || eZ?.status === "error",
                                  validMentionNodeIds: tX,
                                  onInvalidMentionsRemoved: tZ,
                                  onMentionImageError: tY,
                                  onMentionQueryChange: e7,
                                }),
                                tr &&
                                  (0, i.jsxs)("div", {
                                    className: "canvas-agent-storyboard-config",
                                    children: [
                                      (0, i.jsxs)("span", {
                                        children: [
                                          (0, i.jsx)(c.n, {
                                            icon: tr.icon,
                                            size: 14,
                                            strokeWidth: 1.8,
                                          }),
                                          tr.label,
                                        ],
                                      }),
                                      (0, i.jsx)("div", {
                                        role: "group",
                                        "aria-label": tr.ariaLabel,
                                        children: tr.values.map((e) =>
                                          (0, i.jsx)(
                                            "button",
                                            {
                                              type: "button",
                                              className: tr.value === e ? "is-active" : void 0,
                                              onClick: () => tr.setValue(e),
                                              "aria-pressed": tr.value === e,
                                              children: e,
                                            },
                                            e,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                (0, i.jsxs)("div", {
                                  className: "canvas-agent-composer-footer",
                                  children: [
                                    (0, i.jsxs)("div", {
                                      className: "canvas-agent-composer-tools",
                                      children: [
                                        (0, i.jsx)("input", {
                                          ref: eU,
                                          type: "file",
                                          accept: "image/*",
                                          multiple: !0,
                                          className: "sr-only",
                                          onChange: (e) => void t0(e),
                                        }),
                                        (0, i.jsx)("input", {
                                          ref: eH,
                                          type: "file",
                                          accept:
                                            ".pdf,.docx,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/markdown",
                                          className: "sr-only",
                                          onChange: (e) => {
                                            let t = e.target.files?.[0];
                                            ((e.target.value = ""), t && t1(t));
                                          },
                                        }),
                                        (0, i.jsx)("button", {
                                          type: "button",
                                          className: "canvas-agent-context-button",
                                          title: "导入图片到画布并引用",
                                          "aria-label": "导入图片到画布并引用",
                                          onClick: () => eU.current?.click(),
                                          children: (0, i.jsx)(c.n, {
                                            icon: d._L6I,
                                            size: 18,
                                            strokeWidth: 1.7,
                                          }),
                                        }),
                                        (0, i.jsx)(eg, {
                                          compact: !0,
                                          value: F,
                                          selectedSkill: H,
                                          onSkillChange: X,
                                          modelValue: J,
                                          onModelChange: Q,
                                        }),
                                        (0, i.jsxs)("button", {
                                          type: "button",
                                          className: `canvas-agent-execution-mode is-${Z}`,
                                          onClick: () => {
                                            Y((e) => {
                                              let t = "auto" === e ? "confirm" : "auto";
                                              return (window.localStorage.setItem(eV, t), t);
                                            });
                                          },
                                          "aria-label":
                                            "auto" === Z
                                              ? "当前为自动执行，点击切换为询问执行"
                                              : "当前为询问执行，点击切换为自动执行",
                                          title:
                                            "auto" === Z
                                              ? "自动执行：提示词生成后直接执行"
                                              : "询问执行：确认提示词后再执行",
                                          children: [
                                            (0, i.jsx)(c.n, {
                                              icon: "auto" === Z ? d.udU : d.pcbC,
                                              size: 14,
                                              strokeWidth: 1.8,
                                            }),
                                            (0, i.jsx)("span", {
                                              children: "auto" === Z ? "自动执行" : "询问执行",
                                            }),
                                          ],
                                        }),
                                        (0, i.jsx)("button", {
                                          type: "button",
                                          className: "canvas-agent-canvas-button",
                                          title: "引用当前画布选区",
                                          "aria-label": "引用当前画布选区",
                                          onClick: () => {
                                            try {
                                              let e = p().selectionPreviews;
                                              if (0 === e.length)
                                                return void ev({
                                                  kind: "error",
                                                  message: "请先在画布中选择要引用的节点",
                                                });
                                              (ew((e) => e + 1),
                                                ev({
                                                  kind: "success",
                                                  message: `已引用 ${e.length} 个画布节点`,
                                                }));
                                            } catch (e) {
                                              ev({
                                                kind: "error",
                                                message:
                                                  e instanceof Error
                                                    ? e.message
                                                    : "无法读取当前画布选区",
                                              });
                                            }
                                          },
                                          children: (0, i.jsx)(c.n, {
                                            icon: d.ExNZ,
                                            size: 17,
                                            strokeWidth: 1.7,
                                          }),
                                        }),
                                      ],
                                    }),
                                    (0, i.jsx)("button", {
                                      type: "button",
                                      className: "canvas-agent-send",
                                      "aria-label": "发送给画布 Agent",
                                      disabled:
                                        (!e0.trim() && eZ?.status !== "ready") ||
                                        eZ?.status === "uploading" ||
                                        eZ?.status === "error",
                                      onClick: () => {
                                        eZ?.status !== "ready" || e0.trim() ? t_(e0) : tA();
                                      },
                                      children: (0, i.jsx)(c.n, {
                                        icon: tf ? d.Nzk2 : d.p_kY,
                                        size: 17,
                                        strokeWidth: 1.8,
                                        className: tf ? "animate-spin" : void 0,
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
    });
  }
};
export default factory;

// Webpack 9922 · StyleLibraryPage: library, favorites, selection and canvas application
const factory = (e, t, r) => {
  "use strict";
  const { StyleLibraryFilters } = r('@huaban/style-filters');
  let a;
  r.d(t, { StyleLibraryPage: () => D });
  var l = r(95155),
    i = r(82741),
    n = r(32949),
    s = r(45477),
    o = r(29579),
    c = r(52579),
    u = r(11975),
    d = r(56774),
    p = r(65377),
    m = r(86210),
    y = r(21425);
  let h = {
    name: "heart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0",
        },
      ],
    ],
  };
  h.node;
  let g = (0, y.A)(h);
  var b = r(9005),
    f = r(64577),
    _ = r(99314),
    w = r(73321),
    v = r(12115),
    x = r(1171),
    S = r(27545),
    j = r(19782),
    N = r(73885),
    I = r(72167),
    E = r.n(I);
  function A({ src: e, ...t }) {
    return (0, l.jsx)(P, { src: e, ...t }, e);
  }
  function P({
    src: e,
    placeholderSrc: t,
    fallbackSrc: r,
    alt: a,
    className: i,
    loading: n = "lazy",
  }) {
    let [s, o] = (0, v.useState)(() => ({
        activeSource: e,
        loaded: !1,
        failed: !1,
        placeholderFailed: !1,
      })),
      c = s.activeSource,
      u = s.loaded,
      d = s.failed,
      p = s.placeholderFailed,
      m = async (e) => {
        let t = e.currentSrc || e.src;
        try {
          await e.decode?.();
        } catch {}
        (e.currentSrc || e.src) === t &&
          o((e) => (e.activeSource === c ? { ...e, loaded: !0 } : e));
      },
      y = [E().frame, u ? E().loaded : "", i ?? ""].filter(Boolean).join(" ");
    return (0, l.jsxs)("span", {
      className: y,
      "data-image-state": d ? "failed" : u ? "loaded" : "loading",
      children: [
        t && !p
          ? (0, l.jsx)("img", {
              className: `${E().layer} ${E().placeholder}`,
              src: t,
              alt: "",
              "aria-hidden": "true",
              loading: n,
              decoding: "async",
              draggable: !1,
              "data-image-layer": "preview",
              onError: () => {
                o((e) => ({ ...e, placeholderFailed: !0 }));
              },
            })
          : null,
        d
          ? null
          : (0, l.jsx)("img", {
              className: `${E().layer} ${E().full}`,
              src: c,
              alt: a,
              loading: n,
              decoding: "async",
              draggable: !1,
              "data-image-layer": "full",
              onLoad: (e) => {
                m(e.currentTarget);
              },
              onError: () => {
                o((e) =>
                  r && r !== e.activeSource
                    ? { ...e, activeSource: r, loaded: !1 }
                    : { ...e, failed: !0, loaded: !1 },
                );
              },
            }),
      ],
    });
  }
  var k = r(75593),
    $ = r.n(k),
    U = r(48015);
  let C = "asui-style-library-favorites-v1",
    M = "asui-style-library-favorites-change",
    L = [];
  function T(e) {
    return S.r.includes(e);
  }
  async function R(e, t, r) {
    return (function (e, t, r, a, l = 50) {
      let i = e.filter((e) => J(e, t, r)),
        n = Math.max(0, a - 1) * l;
      return { styles: i.slice(n, n + l), total: i.length };
    })(await (0, S.b)(e), t, e, r);
  }
  let O = L;
  function z() {
    let e;
    try {
      e = window.localStorage.getItem(C);
    } catch {
      return L;
    }
    if (e === a) return O;
    a = e;
    try {
      let t = e ? JSON.parse(e) : [];
      O = Array.isArray(t) && t.every((e) => "string" == typeof e) ? t : L;
    } catch {
      O = L;
    }
    return O;
  }
  function F(e) {
    return (
      window.addEventListener("storage", e),
      window.addEventListener(M, e),
      () => {
        (window.removeEventListener("storage", e), window.removeEventListener(M, e));
      }
    );
  }
  function B(e) {
    return (0, U.N)(e.thumbnailSrc || e.thumbnailUrl || "");
  }
  function Z(e) {
    return e.categories?.length ? e.categories : [e.category ?? "其他"];
  }
  function J(e, t, r) {
    if ("全部" !== r && !Z(e).includes(r)) return !1;
    let a = t.trim().toLocaleLowerCase();
    return (
      !a ||
      [e.name, e.source, e.promptPreview ?? e.prompt ?? "", ...(e.tags ?? []), ...Z(e)].some((e) =>
        e.toLocaleLowerCase().includes(a),
      )
    );
  }
  function D() {
    let e = (0, w.useRouter)(),
      t = (0, N.hA)(),
      [r, y] = (0, v.useState)([]),
      [h, I] = (0, v.useState)(0),
      [E, P] = (0, v.useState)(1),
      [k, D] = (0, v.useState)(!0),
      [H, W] = (0, v.useState)(""),
      V = (0, v.useRef)(""),
      [Y, q] = (0, v.useState)("全部"),
      [G, X] = (0, v.useState)([...x.w2, ...S.r]),
      [K, Q] = (0, v.useState)(0),
      [ee, et] = (0, v.useState)("all"),
      er = (0, v.useSyncExternalStore)(F, z, () => L),
      [ea, el] = (0, v.useState)(null),
      [ei, en] = (0, v.useState)(null),
      [es, eo] = (0, v.useState)(null),
      [ec, eu] = (0, v.useState)(null),
      [ed, ep] = (0, v.useState)(null),
      [em, ey] = (0, v.useState)(null),
      eh = (0, v.useRef)(null),
      eg = (0, v.useRef)(null),
      eb = (0, v.useRef)(null),
      ef = (0, v.useRef)(null);
    ((0, v.useEffect)(() => {
      let e = !1,
        t = () => {
          ((0, x._E)()
            .then((t) => {
              if (e) return;
              let r = [...new Set([...t, ...S.r])];
              (X(r), q((e) => ("全部" === e || r.includes(e) ? e : "全部")));
            })
            .catch(() => {
              e || eu("风格分类加载失败，请刷新后重试");
            }),
            Q((e) => e + 1));
        };
      return (
        t(),
        window.addEventListener("focus", t),
        () => {
          ((e = !0), window.removeEventListener("focus", t));
        }
      );
    }, []),
      (0, v.useEffect)(() => {
        let e = !1,
          t = window.setTimeout(() => {
            (D(!0),
              y([]),
              (T(Y)
                ? "favorites" === ee
                  ? (0, S.b)(Y).then((e) => {
                      let t = e.filter((e) => er.includes(e.id) && J(e, H, Y));
                      return { styles: t, total: t.length };
                    })
                  : R(Y, H, E)
                : "favorites" === ee
                  ? (0, x.hK)().then((e) => ({ styles: e, total: e.length }))
                  : (0, x.Yi)({ page: E, pageSize: 50, query: H, category: Y })
              )
                .then(({ styles: t, total: r }) => {
                  if (e) return;
                  (eu(null), y(t));
                  let a = H.trim() ? JSON.stringify([H.trim(), Y, ee]) : "";
                  (a !== V.current &&
                    ((V.current = a),
                    H.trim() &&
                      "all" === ee &&
                      (0, d.sx)({
                        type: "style_searched",
                        queryLength: Math.min(H.trim().length, 1e4),
                        resultCount: r,
                        category: Y,
                        source: "library",
                      })),
                    "all" === ee && I(r),
                    D(!1));
                })
                .catch((t) => {
                  if (!e) {
                    let e;
                    (eu(
                      T(Y)
                        ? ((e = t instanceof Error ? t.message : String(t)),
                          /503|尚未安装|资源库不可用/i.test(e)
                            ? "本地 PoseWear 素材尚未安装，请先运行素材同步脚本。"
                            : "PoseWear 素材加载失败，请检查本地资源目录后重试。")
                        : "风格库加载失败，请稍后重试",
                    ),
                      D(!1));
                  }
                }));
          }, 250 * !!H);
        return () => {
          ((e = !0), window.clearTimeout(t));
        };
      }, [Y, er, ee, E, H, K]));
    let e_ = (0, v.useMemo)(
        () =>
          ("all" === ee ? r : r.filter((e) => J(e, H, Y)).filter((e) => er.includes(e.id))).sort(
            (e, t) =>
              (e.styleIndex ?? Number.MAX_SAFE_INTEGER) - (t.styleIndex ?? Number.MAX_SAFE_INTEGER),
          ),
        [Y, er, ee, H, r],
      ),
      ew = "all" === ee ? h : e_.length,
      ev = Math.max(1, Math.ceil(ew / 50)),
      ex = "all" === ee ? e_ : e_.slice((E - 1) * 50, 50 * E),
      eS = (0, v.useRef)(new Set());
    (0, v.useEffect)(() => {
      if (k || "u" < typeof IntersectionObserver) return;
      let e = new IntersectionObserver(
        (t) => {
          for (let r of t) {
            if (!r.isIntersecting) continue;
            let t = r.target.dataset.analyticsStyle;
            (t &&
              !eS.current.has(t) &&
              (eS.current.add(t),
              (0, d.sx)({ type: "style_exposed", styleId: t, source: "library" })),
              e.unobserve(r.target));
          }
        },
        { threshold: 0.5 },
      );
      return (
        document.querySelectorAll("[data-analytics-style]").forEach((t) => e.observe(t)),
        () => e.disconnect()
      );
    }, [k, r, Y, E, ee]);
    let ej = Math.max(1, Math.min(E - 2, ev - 4)),
      eN = Array.from({ length: Math.min(5, ev) }, (e, t) => ej + t),
      eI = async (r) => {
        if (ed) return;
        let a = "ready" === t.state.status ? t.state.session : null;
        if (a) {
          (ep(r.id), eu(null));
          try {
            let t = a.manifest.activeProjectId
                ? { id: a.manifest.activeProjectId }
                : await a.projects.createProject("未命名项目"),
              l = "PoseWear" === r.source || r.prompt ? r : await (0, x.Zs)(r);
            ((0, x.RS)((0, x.n2)(l)),
              (0, x._r)(),
              (0, d.sx)({ type: "style_applied", styleId: r.id, source: "library" }),
              e.push(`/projects/${encodeURIComponent(t.id)}`));
          } catch {
            (eu("应用风格失败，请稍后重试"), ep(null));
          }
        }
      },
      eE = async (e) => {
        try {
          (await navigator.clipboard.writeText(e.promptPreview ?? e.prompt ?? ""),
            eu(null),
            ey(e.id));
        } catch {
          (ey(null), eu("无法访问剪贴板"));
        }
      };
    if ("ready" !== t.state.status) return null;
    let eA = ea ? (0, x.pZ)(ea) : [];
    return (0, l.jsxs)(j.G, {
      workspaceName: t.state.session.manifest.name,
      onSwitchWorkspace: () => void t.switchFolder(),
      onOpenChangelog: () => void 0,
      children: [
        (0, l.jsxs)("main", {
          className: $().page,
          "aria-labelledby": "style-library-title",
          children: [
            (0, l.jsxs)("header", {
              className: $().header,
              children: [
                (0, l.jsxs)("div", {
                  children: [
                    (0, l.jsx)("p", { className: $().eyebrow, children: "STYLE LIBRARY" }),
                    (0, l.jsx)("h1", { id: "style-library-title", children: "风格库" }),
                    (0, l.jsx)("p", {
                      children: "浏览可直接用于图片生成的视觉风格，查看风格摘要和参考实例。",
                    }),
                  ],
                }),
                (0, l.jsxs)("span", { className: $().count, children: ["共 ", h, " 个风格"] }),
              ],
            }),
            (0, l.jsx)(StyleLibraryFilters, {
              h: v.createElement, css: $(), SearchIcon: p.A, categories: G, category: Y, query: H, scope: ee,
              onCategory: item => {
                if (item !== Y) (0, d.sx)({type: 'style_filtered', category: item, source: 'library'});
                q(item); P(1);
              },
              onQuery: value => { W(value); P(1); },
              onScope: value => { et(value); P(1); },
            }),
            ec ? (0, l.jsx)("p", { className: $().notice, role: "status", children: ec }) : null,
            (0, l.jsxs)("div", {
              className: $().gridHeader,
              children: [
                (0, l.jsxs)("span", {
                  children: [
                    "展示 ",
                    (0, l.jsx)("strong", { children: ex.length }),
                    " / ",
                    ew,
                    " 个风格",
                  ],
                }),
                (0, l.jsx)("span", { children: "点击图片查看详情，悬浮查看多张实例" }),
              ],
            }),
            ex.length > 0
              ? (0, l.jsx)("section", {
                  className: $().grid,
                  "aria-label": "风格列表",
                  children: ex.map((e) => {
                    let t = (0, U.N)(e.thumbnailSrc || e.thumbnailUrl || ""),
                      r = (0, x.pZ)(e)
                        .slice(0, 3)
                        .filter((e) => !!B(e));
                    return (0, l.jsxs)(
                      "article",
                      {
                        className: $().card,
                        "data-analytics-style": e.id,
                        children: [
                          (0, l.jsxs)("button", {
                            type: "button",
                            className: $().media,
                            "aria-label": `查看风格${e.name}`,
                            onClick: (t) => {
                              ((eh.current = t.currentTarget),
                                (0, d.sx)({
                                  type: "style_viewed",
                                  styleId: e.id,
                                  source: "library",
                                }),
                                el(e),
                                eo(null),
                                en(null),
                                ey(null),
                                "PoseWear" !== e.source &&
                                  (0, x.Zs)(e)
                                    .then((t) => {
                                      el((r) => (r?.id === e.id ? t : r));
                                    })
                                    .catch(() => void 0));
                            },
                            onMouseEnter: () => en(e.id),
                            onMouseLeave: () => en(null),
                            children: [
                              (0, l.jsxs)("span", {
                                className: $().mediaEmpty,
                                "aria-hidden": "true",
                                children: [
                                  (0, l.jsx)(m.A, { size: 28 }),
                                  (0, l.jsx)("small", { children: "暂无预览" }),
                                ],
                              }),
                              t
                                ? (0, l.jsx)(A, {
                                    className: $().cardImage,
                                    src: t,
                                    placeholderSrc: (0, U.L)(t),
                                    fallbackSrc:
                                      e.thumbnailUrl && e.thumbnailUrl !== t
                                        ? e.thumbnailUrl
                                        : void 0,
                                    alt: e.name,
                                    loading: "lazy",
                                  })
                                : null,
                              (0, l.jsx)("span", {
                                className: $().badges,
                                "aria-hidden": "true",
                                children: (0, l.jsx)("span", {
                                  className: $().badge,
                                  children: Z(e)[0],
                                }),
                              }),
                              ei === e.id && r.length > 1
                                ? (0, l.jsx)("span", {
                                    className: $().sampleStrip,
                                    "aria-hidden": "true",
                                    style: {
                                      width: `calc((100% - 20px) * ${r.length} / 3)`,
                                      gridTemplateColumns: `repeat(${r.length}, minmax(0, 1fr))`,
                                    },
                                    children: r.map((e) => {
                                      let t = B(e);
                                      return t
                                        ? (0, l.jsx)(
                                            "img",
                                            {
                                              src: t,
                                              alt: "",
                                              loading: "lazy",
                                              onError: (e) => {
                                                let t = e.currentTarget,
                                                  r = t.parentElement;
                                                if ((t.remove(), r)) {
                                                  let e = r.querySelectorAll("img").length;
                                                  e
                                                    ? ((r.style.width = `calc((100% - 20px) * ${e} / 3)`),
                                                      (r.style.gridTemplateColumns = `repeat(${e}, minmax(0, 1fr))`))
                                                    : r.remove();
                                                }
                                              },
                                            },
                                            e.thumbnailSrc,
                                          )
                                        : null;
                                    }),
                                  })
                                : null,
                            ],
                          }),
                          (0, l.jsxs)("div", {
                            className: $().copy,
                            children: [
                              (0, l.jsxs)("div", {
                                className: $().meta,
                                children: [
                                  (0, l.jsx)("span", {
                                    children: e.styleIndex ? `风格 #${e.styleIndex}` : e.source,
                                  }),
                                  (0, l.jsxs)("span", { children: [(0, x.DP)(e), " 张实例"] }),
                                ],
                              }),
                              (0, l.jsx)("strong", {
                                className: $().name,
                                title: e.name,
                                children: e.name,
                              }),
                              (0, l.jsxs)("div", {
                                className: $().cardFooter,
                                children: [
                                  (0, l.jsx)("span", { children: Z(e).slice(0, 2).join(" \xb7 ") }),
                                  (0, l.jsxs)("div", {
                                    className: $().cardActions,
                                    children: [
                                      (0, l.jsx)("button", {
                                        type: "button",
                                        className: `${$().favorite}${er.includes(e.id) ? ` ${$().favoriteActive}` : ""}`,
                                        "aria-label": er.includes(e.id)
                                          ? `取消收藏${e.name}`
                                          : `收藏${e.name}`,
                                        "aria-pressed": er.includes(e.id),
                                        title: er.includes(e.id) ? "取消收藏" : "收藏",
                                        onClick: () =>
                                          ((e) => {
                                            let t = er.includes(e)
                                                ? er.filter((t) => t !== e)
                                                : [...er, e],
                                              r = JSON.stringify(t);
                                            try {
                                              (window.localStorage.setItem(C, r),
                                                (a = r),
                                                (O = t),
                                                window.dispatchEvent(new Event(M)));
                                            } catch {
                                              eu("无法保存收藏，请检查浏览器存储权限");
                                            }
                                          })(e.id),
                                        children: (0, l.jsx)(g, {
                                          size: 15,
                                          "aria-hidden": "true",
                                        }),
                                      }),
                                      (0, l.jsx)("button", {
                                        type: "button",
                                        className: $().apply,
                                        disabled: !!ed,
                                        onClick: () => void eI(e),
                                        children: ed === e.id ? "应用中" : "应用",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                })
              : (0, l.jsx)("p", {
                  className: $().empty,
                  children: k ? "正在加载风格…" : "没有匹配的风格",
                }),
            !k && ev > 1
              ? (0, l.jsxs)("nav", {
                  className: $().pagination,
                  "aria-label": "风格分页",
                  children: [
                    (0, l.jsx)("button", {
                      type: "button",
                      disabled: 1 === E,
                      onClick: () => P((e) => e - 1),
                      children: "上一页",
                    }),
                    eN.map((e) =>
                      (0, l.jsx)(
                        "button",
                        {
                          type: "button",
                          "aria-label": `第 ${e} 页`,
                          "aria-current": e === E ? "page" : void 0,
                          className: e === E ? $().pageActive : void 0,
                          onClick: () => P(e),
                          children: e,
                        },
                        e,
                      ),
                    ),
                    (0, l.jsx)("button", {
                      type: "button",
                      disabled: E >= ev,
                      onClick: () => P((e) => e + 1),
                      children: "下一页",
                    }),
                    (0, l.jsxs)("span", { children: ["第 ", E, " / ", ev, " 页"] }),
                  ],
                })
              : null,
          ],
        }),
        (0, l.jsx)(i.D, {
          open: !!ea,
          onOpenChange: (e) => {
            e || (eo(null), el(null));
          },
          children: ea
            ? (0, l.jsxs)(l.Fragment, {
                children: [
                  (0, l.jsxs)(n.Z, {
                    children: [
                      (0, l.jsx)(s.X, { className: $().backdrop }),
                      (0, l.jsxs)(o.h, {
                        className: $().drawer,
                        initialFocus: eg,
                        finalFocus: eh,
                        children: [
                          (0, l.jsxs)("header", {
                            className: $().drawerHeader,
                            children: [
                              (0, l.jsxs)("div", {
                                children: [
                                  (0, l.jsx)("p", {
                                    className: $().drawerEyebrow,
                                    children: "STYLE DETAIL",
                                  }),
                                  (0, l.jsx)("h2", { id: "style-detail-title", children: ea.name }),
                                  (0, l.jsxs)("p", {
                                    className: $().drawerMeta,
                                    children: [
                                      Z(ea).join(" \xb7 "),
                                      ea.styleIndex ? ` \xb7 风格 #${ea.styleIndex}` : "",
                                      eA.length ? ` \xb7 ${eA.length} 张实例` : "",
                                    ],
                                  }),
                                ],
                              }),
                              (0, l.jsx)(c.H, {
                                ref: eg,
                                className: $().close,
                                "aria-label": "关闭风格详情",
                                children: (0, l.jsx)(b.A, { size: 17, "aria-hidden": "true" }),
                              }),
                            ],
                          }),
                          (0, l.jsxs)("div", {
                            className: $().drawerBody,
                            children: [
                              (0, l.jsxs)("h3", {
                                className: $().sectionTitle,
                                children: [
                                  (0, l.jsx)("span", { children: "提示词预览" }),
                                  (0, l.jsxs)("button", {
                                    type: "button",
                                    className: $().copyButton,
                                    onClick: () => void eE(ea),
                                    children: [
                                      em === ea.id
                                        ? (0, l.jsx)(f.A, { size: 13, "aria-hidden": "true" })
                                        : (0, l.jsx)(_.A, { size: 13, "aria-hidden": "true" }),
                                      em === ea.id ? "已复制" : "复制",
                                    ],
                                  }),
                                ],
                              }),
                              (0, l.jsx)("pre", {
                                className: $().prompt,
                                children:
                                  ea.promptPreview ?? ea.prompt ?? "完整提示词会在服务端应用",
                              }),
                              (0, l.jsxs)("h3", {
                                className: $().sectionTitle,
                                children: [
                                  (0, l.jsx)("span", { children: "实例图片" }),
                                  (0, l.jsxs)("span", { children: [eA.length, " 张"] }),
                                ],
                              }),
                              eA.length > 0
                                ? (0, l.jsx)("div", {
                                    className: $().samples,
                                    children: eA.map((e, t) => {
                                      let r = B(e);
                                      return r
                                        ? (0, l.jsx)(
                                            "button",
                                            {
                                              type: "button",
                                              className: $().sample,
                                              "aria-label": `预览实例 ${t + 1}`,
                                              onClick: (t) => {
                                                ((eb.current = t.currentTarget), eo(e));
                                              },
                                              children: (0, l.jsx)(A, {
                                                className: $().sampleImage,
                                                src: r,
                                                placeholderSrc: (0, U.L)(r),
                                                fallbackSrc:
                                                  e.thumbnailUrl && e.thumbnailUrl !== r
                                                    ? e.thumbnailUrl
                                                    : void 0,
                                                alt: `${ea.name} 实例 ${t + 1}`,
                                                loading: "lazy",
                                              }),
                                            },
                                            `${r}-${t}`,
                                          )
                                        : null;
                                    }),
                                  })
                                : (0, l.jsx)("p", {
                                    className: $().drawerMeta,
                                    children: "该风格暂无实例图片。",
                                  }),
                            ],
                          }),
                          (0, l.jsx)("footer", {
                            className: $().drawerActions,
                            children: (0, l.jsx)("button", {
                              type: "button",
                              className: $().apply,
                              disabled: !!ed,
                              onClick: () => void eI(ea),
                              children: ed === ea.id ? "应用中" : "应用",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, l.jsx)(i.D, {
                    open: !!es,
                    onOpenChange: (e) => {
                      e || eo(null);
                    },
                    children: es
                      ? (0, l.jsx)(n.Z, {
                          children: (0, l.jsxs)(o.h, {
                            className: $().preview,
                            initialFocus: ef,
                            finalFocus: eb,
                            onMouseDown: () => eo(null),
                            children: [
                              (0, l.jsx)(u.L, { className: "sr-only", children: "实例预览" }),
                              (0, l.jsx)(c.H, {
                                ref: ef,
                                className: $().previewClose,
                                "aria-label": "关闭实例预览",
                                children: (0, l.jsx)(b.A, { size: 18, "aria-hidden": "true" }),
                              }),
                              (0, l.jsx)("img", {
                                src: es.fullImageUrl || B(es),
                                alt: es.title || "风格实例预览",
                                onMouseDown: (e) => e.stopPropagation(),
                              }),
                            ],
                          }),
                        })
                      : null,
                  }),
                ],
              })
            : null,
        }),
      ],
    });
  }
};
export default factory;

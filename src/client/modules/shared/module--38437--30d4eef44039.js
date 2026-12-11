// Webpack 38437
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "Image", {
      enumerable: !0,
      get: function () {
        return b;
      },
    }));
  let n = r(73623),
    i = r(66388),
    o = r(95155),
    l = i._(r(12115)),
    a = n._(r(47650)),
    s = n._(r(46686)),
    u = r(95413),
    d = r(60751),
    c = r(46342),
    f = n._(r(36095)),
    p = r(21172);
  function g(e, t, r, n, i, o, l) {
    let a = e?.src;
    e &&
      e["data-loaded-src"] !== a &&
      ((e["data-loaded-src"] = a),
      ("decode" in e ? e.decode() : Promise.resolve())
        .catch(() => {})
        .then(() => {
          if (e.parentElement && e.isConnected) {
            if (("empty" !== t && i(!0), r?.current)) {
              let t = new Event("load");
              Object.defineProperty(t, "target", { writable: !1, value: e });
              let n = !1,
                i = !1;
              r.current({
                ...t,
                nativeEvent: t,
                currentTarget: e,
                target: e,
                isDefaultPrevented: () => n,
                isPropagationStopped: () => i,
                persist: () => {},
                preventDefault: () => {
                  ((n = !0), t.preventDefault());
                },
                stopPropagation: () => {
                  ((i = !0), t.stopPropagation());
                },
              });
            }
            n?.current && n.current(e);
          }
        }));
  }
  function m(e) {
    return l.use ? { fetchPriority: e } : { fetchpriority: e };
  }
  let h = l.useLayoutEffect,
    y = (0, l.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: r,
          height: n,
          width: i,
          decoding: a,
          className: s,
          style: u,
          fetchPriority: d,
          placeholder: c,
          loading: f,
          unoptimized: y,
          fill: v,
          onLoadRef: b,
          onLoadingCompleteRef: w,
          setBlurComplete: _,
          setShowAltText: x,
          sizesInput: S,
          onLoad: j,
          onError: P,
          ...C
        },
        O,
      ) => {
        let E = (0, l.useRef)(!1),
          M = (0, l.useRef)(null);
        h(() => {
          let { current: e } = E,
            { current: t } = M;
          e ||
            null === t ||
            (P && (t.src = t.src), t.complete && g(t, c, b, w, _, y, S), (E.current = !0));
        }, [e, c, b, w, P, y, S]);
        let R = (0, p.useMergedRef)(O, M);
        return (0, o.jsx)("img", {
          ...C,
          ...m(d),
          loading: f,
          width: i,
          height: n,
          decoding: a,
          "data-nimg": v ? "fill" : "1",
          className: s,
          style: u,
          sizes: r,
          srcSet: t,
          src: e,
          ref: R,
          onLoad: (e) => {
            g(e.currentTarget, c, b, w, _, y, S);
          },
          onError: (e) => {
            (x(!0), "empty" !== c && _(!0), P && P(e));
          },
        });
      },
    );
  function v({ isAppRouter: e, imgAttributes: t }) {
    let r = {
      as: "image",
      imageSrcSet: t.srcSet,
      imageSizes: t.sizes,
      crossOrigin: t.crossOrigin,
      referrerPolicy: t.referrerPolicy,
      ...m(t.fetchPriority),
    };
    return e && a.default.preload
      ? (a.default.preload(t.src, r), null)
      : (0, o.jsx)(s.default, {
          children: (0, o.jsx)(
            "link",
            { rel: "preload", href: t.srcSet ? void 0 : t.src, ...r },
            "__nimg-" + t.src + t.srcSet + t.sizes,
          ),
        });
  }
  let b = (0, l.forwardRef)((e, t) => {
    let r = (0, l.useContext)(d.RouterContext),
      n = (0, c.useImageConfig)(),
      { onLoad: i, onLoadingComplete: a } = e,
      s = (0, l.useRef)(i);
    (0, l.useEffect)(() => {
      s.current = i;
    }, [i]);
    let p = (0, l.useRef)(a);
    (0, l.useEffect)(() => {
      p.current = a;
    }, [a]);
    let [g, m] = (0, l.useState)(!1),
      [h, b] = (0, l.useState)(!1),
      { props: w, meta: _ } = (0, u.getImgProps)(e, {
        defaultLoader: f.default,
        imgConf: n,
        blurComplete: g,
        showAltText: h,
      });
    return (0, o.jsxs)(o.Fragment, {
      children: [
        (0, o.jsx)(y, {
          ...w,
          unoptimized: _.unoptimized,
          placeholder: _.placeholder,
          fill: _.fill,
          onLoadRef: s,
          onLoadingCompleteRef: p,
          setBlurComplete: m,
          setShowAltText: b,
          sizesInput: e.sizes,
          ref: t,
        }),
        _.preload ? (0, o.jsx)(v, { isAppRouter: !r, imgAttributes: w }) : null,
      ],
    });
  });
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

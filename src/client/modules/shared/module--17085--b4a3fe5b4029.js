// Webpack 17085
const factory = (e, a, t) => {
  t.d(a, { M: () => n });
  var i = t(12115),
    o = t(28737),
    r = t(60295);
  function n(e = !1) {
    let [a, t] = (0, i.useState)(null),
      [l, s] = (0, i.useState)(e),
      [c, d] = (0, i.useState)(!1),
      [p, m] = (0, i.useState)(null),
      [g, u] = (0, i.useState)(""),
      b = (0, i.useRef)(!0),
      h = (0, i.useRef)(!1),
      y = (0, i.useRef)(!1),
      v = (0, i.useRef)(null),
      f = (0, i.useCallback)(async () => {
        if (!h.current)
          try {
            let e = await o.IU.connect(),
              a = await e.status();
            b.current && !h.current && ((v.current = e), t(a), u(""));
          } catch (e) {
            b.current &&
              !h.current &&
              (t(null), u(e instanceof Error ? e.message : "模型状态读取失败"));
          } finally {
            b.current && s(!1);
          }
      }, []),
      w = (0, i.useCallback)(async () => {
        h.current || (s(!0), await f());
      }, [f]);
    (0, i.useEffect)(() => {
      ((b.current = !0), e && f());
      let a = () => {
        w();
      };
      return (
        window.addEventListener(r.Wq, a),
        () => {
          ((b.current = !1), window.removeEventListener(r.Wq, a));
        }
      );
    }, [e, f, w]);
    let k = (0, i.useCallback)((e, a) => (a === r.zQ ? e.download : e.models?.[a]), []);
    return {
      status: a,
      loading: l,
      downloading: c,
      error: g,
      refresh: w,
      download: async function (e = r.zQ) {
        if (h.current) throw Error("模型任务正在进行");
        ((h.current = !0), (y.current = !1), d(!0), m(e), u(""));
        try {
          let a = await o.IU.connect();
          v.current = a;
          let i = await a.download(e === r.zQ ? e : r.iV),
            n = Date.now() + 6e5;
          for (; k(i, e === r.zQ ? e : r.iV)?.state === "downloading"; ) {
            if (
              (b.current && t(i),
              y.current && (await a.cancelDownload(e === r.zQ ? e : r.iV)),
              Date.now() > n)
            )
              throw (await a.cancelDownload(e === r.zQ ? e : r.iV), Error("下载超时，请重试"));
            (await new Promise((e) => setTimeout(e, 500)), (i = await a.status()));
          }
          b.current && t(i);
          let l = k(i, e === r.zQ ? e : r.iV);
          if (y.current || l?.state !== "ready") throw Error(l?.error || "模型下载未完成");
        } catch (e) {
          throw (b.current && u(e instanceof Error ? e.message : "模型下载失败"), e);
        } finally {
          ((h.current = !1), b.current && (d(!1), m(null)), window.dispatchEvent(new Event(r.Wq)));
        }
      },
      remove: async function (e = r.zQ) {
        if (!h.current) {
          ((h.current = !0), s(!0), u(""));
          try {
            let a = await o.IU.connect(),
              i = await a.removeModel(e === r.zQ ? e : r.iV);
            b.current && t(i);
          } catch (e) {
            b.current && u(e instanceof Error ? e.message : "模型删除失败");
          } finally {
            ((h.current = !1), b.current && s(!1), window.dispatchEvent(new Event(r.Wq)));
          }
        }
      },
      cancel: () => {
        ((y.current = !0), v.current?.cancelDownload(p === r.zQ ? p : r.iV).catch(() => void 0));
      },
      downloadingModel: p,
      statuses: {
        [r.zQ]: a?.download.state === "ready",
        [`${r.iV}-2k`]: a?.models?.[r.iV]?.state === "ready" && a?.models?.[r.iV]?.available === !0,
        [`${r.iV}-4k`]: a?.models?.[r.iV]?.state === "ready" && a?.models?.[r.iV]?.available === !0,
      },
    };
  }
};
export default factory;

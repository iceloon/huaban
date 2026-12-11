// Webpack 19608
const factory = (e, t, a) => {
  a.d(t, { I: () => i });
  function i(e, t) {
    let a = e.match(/(?:尺寸|画布|分辨率)?\s*(\d{3,5})\s*[x×✕*]\s*(\d{3,5})/i);
    if (a) return { width: Number(a[1]), height: Number(a[2]) };
    if (/(?:UI|界面|App|应用|登录页|首页|设计稿|网页|网站|dashboard|SaaS)/i.test(e))
      return /(?:web\s*端|网页|网站|后台|dashboard|SaaS|官网|落地页)/i.test(e)
        ? { width: 1440, height: 1024 }
        : { width: 750, height: 1624 };
    let i = Math.max(1, Math.round(t.w)),
      n = Math.max(1, Math.round(t.h)),
      r = Math.max(i, n);
    if (r >= 1024) return { width: i, height: n };
    let s = 1024 / r;
    return { width: Math.round(i * s), height: Math.round(n * s) };
  }
};
export default factory;

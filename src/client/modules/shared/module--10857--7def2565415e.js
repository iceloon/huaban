// Webpack 10857
const factory = (e, t) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    DecodeError: function () {
      return y;
    },
    MiddlewareNotFoundError: function () {
      return E;
    },
    MissingStaticPage: function () {
      return b;
    },
    NormalizeError: function () {
      return m;
    },
    PageNotFoundError: function () {
      return v;
    },
    SP: function () {
      return h;
    },
    ST: function () {
      return g;
    },
    WEB_VITALS: function () {
      return o;
    },
    execOnce: function () {
      return a;
    },
    getDisplayName: function () {
      return s;
    },
    getLocationOrigin: function () {
      return c;
    },
    getURL: function () {
      return l;
    },
    isAbsoluteUrl: function () {
      return i;
    },
    isResSent: function () {
      return f;
    },
    loadGetInitialProps: function () {
      return d;
    },
    normalizeRepeatedSlashes: function () {
      return p;
    },
    stringifyError: function () {
      return P;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let o = ["CLS", "FCP", "INP", "LCP", "TTFB"];
  function a(e) {
    let t,
      r = !1;
    return (...n) => (r || ((r = !0), (t = e(...n))), t);
  }
  let u = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
    i = (e) => {
      let t = e.charCodeAt(0);
      return !!((t >= 65 && t <= 90) || (t >= 97 && t <= 122)) && u.test(e);
    };
  function c() {
    let { protocol: e, hostname: t, port: r } = window.location;
    return `${e}//${t}${r ? ":" + r : ""}`;
  }
  function l() {
    let { href: e } = window.location,
      t = c();
    return e.substring(t.length);
  }
  function s(e) {
    return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
  }
  function f(e) {
    return e.finished || e.headersSent;
  }
  function p(e) {
    let t = e.split("?");
    return (
      t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    );
  }
  async function d(e, t) {
    let r = t.res || (t.ctx && t.ctx.res);
    if (!e.getInitialProps)
      return t.ctx && t.Component ? { pageProps: await d(t.Component, t.ctx) } : {};
    let n = await e.getInitialProps(t);
    if (r && f(r)) return n;
    if (!n)
      throw Error(
        `"${s(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`,
      );
    return n;
  }
  let h = "u" > typeof performance,
    g =
      h &&
      ["mark", "measure", "getEntriesByName"].every((e) => "function" == typeof performance[e]);
  class y extends Error {}
  class m extends Error {}
  class v extends Error {
    constructor(e) {
      (super(),
        (this.code = "ENOENT"),
        (this.name = "PageNotFoundError"),
        (this.message = `Cannot find module for page: ${e}`));
    }
  }
  class b extends Error {
    constructor(e, t) {
      (super(), (this.message = `Failed to load static file for page: ${e} ${t}`));
    }
  }
  class E extends Error {
    constructor() {
      (super(), (this.code = "ENOENT"), (this.message = "Cannot find the middleware module"));
    }
  }
  function P(e) {
    return JSON.stringify({ message: e.message, stack: e.stack });
  }
};
export default factory;

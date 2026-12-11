// Webpack 7103
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    ACTION_SUFFIX: function () {
      return y;
    },
    APP_DIR_ALIAS: function () {
      return H;
    },
    CACHE_ONE_YEAR_SECONDS: function () {
      return C;
    },
    DOT_NEXT_ALIAS: function () {
      return U;
    },
    ESLINT_DEFAULT_DIRS: function () {
      return el;
    },
    GSP_NO_RETURNED_VALUE: function () {
      return ee;
    },
    GSSP_COMPONENT_MEMBER_ERROR: function () {
      return en;
    },
    GSSP_NO_RETURNED_VALUE: function () {
      return et;
    },
    HTML_CONTENT_TYPE_HEADER: function () {
      return u;
    },
    INFINITE_CACHE: function () {
      return M;
    },
    INSTRUMENTATION_HOOK_FILENAME: function () {
      return L;
    },
    JSON_CONTENT_TYPE_HEADER: function () {
      return l;
    },
    MATCHED_PATH_HEADER: function () {
      return s;
    },
    MIDDLEWARE_FILENAME: function () {
      return x;
    },
    MIDDLEWARE_LOCATION_REGEXP: function () {
      return N;
    },
    NEXT_BODY_SUFFIX: function () {
      return v;
    },
    NEXT_CACHE_IMPLICIT_TAG_ID: function () {
      return w;
    },
    NEXT_CACHE_REVALIDATED_TAGS_HEADER: function () {
      return P;
    },
    NEXT_CACHE_REVALIDATE_TAG_TOKEN_HEADER: function () {
      return S;
    },
    NEXT_CACHE_ROOT_PARAM_TAG_ID: function () {
      return A;
    },
    NEXT_CACHE_SOFT_TAG_MAX_LENGTH: function () {
      return j;
    },
    NEXT_CACHE_TAGS_HEADER: function () {
      return b;
    },
    NEXT_CACHE_TAG_MAX_ITEMS: function () {
      return T;
    },
    NEXT_CACHE_TAG_MAX_LENGTH: function () {
      return O;
    },
    NEXT_DATA_SUFFIX: function () {
      return g;
    },
    NEXT_INTERCEPTION_MARKER_PREFIX: function () {
      return i;
    },
    NEXT_META_SUFFIX: function () {
      return _;
    },
    NEXT_NAV_DEPLOYMENT_ID_HEADER: function () {
      return m;
    },
    NEXT_QUERY_PARAM_PREFIX: function () {
      return o;
    },
    NEXT_RESUME_HEADER: function () {
      return R;
    },
    NEXT_RESUME_STATE_LENGTH_HEADER: function () {
      return E;
    },
    NON_STANDARD_NODE_ENV: function () {
      return ea;
    },
    PAGES_DIR_ALIAS: function () {
      return D;
    },
    PRERENDER_REVALIDATE_HEADER: function () {
      return c;
    },
    PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER: function () {
      return f;
    },
    PROXY_FILENAME: function () {
      return I;
    },
    PROXY_LOCATION_REGEXP: function () {
      return F;
    },
    PUBLIC_DIR_MIDDLEWARE_CONFLICT: function () {
      return Y;
    },
    ROOT_DIR_ALIAS: function () {
      return k;
    },
    RSC_ACTION_CLIENT_WRAPPER_ALIAS: function () {
      return X;
    },
    RSC_ACTION_ENCRYPTION_ALIAS: function () {
      return G;
    },
    RSC_ACTION_PROXY_ALIAS: function () {
      return $;
    },
    RSC_ACTION_VALIDATE_ALIAS: function () {
      return V;
    },
    RSC_CACHE_WRAPPER_ALIAS: function () {
      return K;
    },
    RSC_DYNAMIC_IMPORT_WRAPPER_ALIAS: function () {
      return q;
    },
    RSC_MOD_REF_PROXY_ALIAS: function () {
      return B;
    },
    RSC_SEGMENTS_DIR_SUFFIX: function () {
      return d;
    },
    RSC_SEGMENT_SUFFIX: function () {
      return p;
    },
    RSC_SUFFIX: function () {
      return h;
    },
    SERVER_PROPS_EXPORT_ERROR: function () {
      return Z;
    },
    SERVER_PROPS_GET_INIT_PROPS_CONFLICT: function () {
      return z;
    },
    SERVER_PROPS_SSG_CONFLICT: function () {
      return Q;
    },
    SERVER_RUNTIME: function () {
      return eo;
    },
    SSG_FALLBACK_EXPORT_ERROR: function () {
      return eu;
    },
    SSG_GET_INITIAL_PROPS_CONFLICT: function () {
      return W;
    },
    STATIC_STATUS_PAGE_GET_INITIAL_PROPS_ERROR: function () {
      return J;
    },
    TEXT_PLAIN_CONTENT_TYPE_HEADER: function () {
      return a;
    },
    UNSTABLE_REVALIDATE_RENAME_ERROR: function () {
      return er;
    },
    WEBPACK_LAYERS: function () {
      return ec;
    },
    WEBPACK_RESOURCE_QUERIES: function () {
      return ef;
    },
    WEB_SOCKET_MAX_RECONNECTIONS: function () {
      return ei;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = "text/plain",
    u = "text/html; charset=utf-8",
    l = "application/json; charset=utf-8",
    o = "nxtP",
    i = "nxtI",
    s = "x-matched-path",
    c = "x-prerender-revalidate",
    f = "x-prerender-revalidate-if-generated",
    d = ".segments",
    p = ".segment.rsc",
    h = ".rsc",
    y = ".action",
    g = ".json",
    _ = ".meta",
    v = ".body",
    m = "x-nextjs-deployment-id",
    b = "x-next-cache-tags",
    P = "x-next-revalidated-tags",
    S = "x-next-revalidate-tag-token",
    R = "next-resume",
    E = "x-next-resume-state-length",
    T = 128,
    O = 256,
    j = 1024,
    w = "_N_T_",
    A = "_N_RP_",
    C = 31536e3,
    M = 0xfffffffe,
    x = "middleware",
    N = `(?:src/)?${x}`,
    I = "proxy",
    F = `(?:src/)?${I}`,
    L = "instrumentation",
    D = "private-next-pages",
    U = "private-dot-next",
    k = "private-next-root-dir",
    H = "private-next-app-dir",
    B = "private-next-rsc-mod-ref-proxy",
    V = "private-next-rsc-action-validate",
    $ = "private-next-rsc-server-reference",
    K = "private-next-rsc-cache-wrapper",
    q = "private-next-rsc-track-dynamic-import",
    G = "private-next-rsc-action-encryption",
    X = "private-next-rsc-action-client-wrapper",
    Y =
      "You can not have a '_next' folder inside of your public folder. This conflicts with the internal '/_next' route. https://nextjs.org/docs/messages/public-next-folder-conflict",
    W =
      "You can not use getInitialProps with getStaticProps. To use SSG, please remove your getInitialProps",
    z = "You can not use getInitialProps with getServerSideProps. Please remove getInitialProps.",
    Q =
      "You can not use getStaticProps or getStaticPaths with getServerSideProps. To use SSG, please remove getServerSideProps",
    J =
      "can not have getInitialProps/getServerSideProps, https://nextjs.org/docs/messages/404-get-initial-props",
    Z =
      "pages with `getServerSideProps` can not be exported. See more info here: https://nextjs.org/docs/messages/gssp-export",
    ee =
      "Your `getStaticProps` function did not return an object. Did you forget to add a `return`?",
    et =
      "Your `getServerSideProps` function did not return an object. Did you forget to add a `return`?",
    er =
      "The `unstable_revalidate` property is available for general use.\nPlease use `revalidate` instead.",
    en =
      "can not be attached to a page's component and must be exported from the page. See more info here: https://nextjs.org/docs/messages/gssp-component-member",
    ea =
      'You are using a non-standard "NODE_ENV" value in your environment. This creates inconsistencies in the project and is strongly advised against. Read more: https://nextjs.org/docs/messages/non-standard-node-env',
    eu =
      "Pages with `fallback` enabled in `getStaticPaths` can not be exported. See more info here: https://nextjs.org/docs/messages/ssg-fallback-true-export",
    el = ["app", "pages", "components", "lib", "src"],
    eo = { edge: "edge", experimentalEdge: "experimental-edge", nodejs: "nodejs" },
    ei = 12,
    es = {
      shared: "shared",
      reactServerComponents: "rsc",
      serverSideRendering: "ssr",
      actionBrowser: "action-browser",
      apiNode: "api-node",
      apiEdge: "api-edge",
      middleware: "middleware",
      instrument: "instrument",
      edgeAsset: "edge-asset",
      appPagesBrowser: "app-pages-browser",
      pagesDirBrowser: "pages-dir-browser",
      pagesDirEdge: "pages-dir-edge",
      pagesDirNode: "pages-dir-node",
    },
    ec = {
      ...es,
      GROUP: {
        builtinReact: [es.reactServerComponents, es.actionBrowser],
        serverOnly: [es.reactServerComponents, es.actionBrowser, es.instrument, es.middleware],
        neutralTarget: [es.apiNode, es.apiEdge],
        clientOnly: [es.serverSideRendering, es.appPagesBrowser],
        bundled: [
          es.reactServerComponents,
          es.actionBrowser,
          es.serverSideRendering,
          es.appPagesBrowser,
          es.shared,
          es.instrument,
          es.middleware,
        ],
        appPages: [
          es.reactServerComponents,
          es.serverSideRendering,
          es.appPagesBrowser,
          es.actionBrowser,
        ],
      },
    },
    ef = {
      edgeSSREntry: "__next_edge_ssr_entry__",
      metadata: "__next_metadata__",
      metadataRoute: "__next_metadata_route__",
      metadataImageMeta: "__next_metadata_image_meta__",
    };
};
export default factory;

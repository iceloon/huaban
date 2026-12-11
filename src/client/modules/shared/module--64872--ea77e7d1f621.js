// Webpack 64872
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    RedirectBoundary: function () {
      return p;
    },
    RedirectErrorBoundary: function () {
      return d;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(66388),
    l = r(95155),
    o = u._(r(12115)),
    i = r(74645),
    s = r(23159),
    c = r(57080);
  function f({ redirect: e, reset: t, redirectType: r }) {
    let n = (0, i.useRouter)();
    return (
      (0, o.useEffect)(() => {
        o.default.startTransition(() => {
          ("push" === r ? n.push(e, {}) : n.replace(e, {}), t());
        });
      }, [e, r, t, n]),
      null
    );
  }
  class d extends o.default.Component {
    constructor(e) {
      (super(e), (this.state = { redirect: null, redirectType: null }));
    }
    static getDerivedStateFromError(e) {
      if ((0, c.isRedirectError)(e)) {
        let t = (0, s.getURLFromRedirectError)(e),
          r = (0, s.getRedirectTypeFromError)(e);
        return "handled" in e
          ? { redirect: null, redirectType: null }
          : { redirect: t, redirectType: r };
      }
      throw e;
    }
    render() {
      let { redirect: e, redirectType: t } = this.state;
      return null !== e && null !== t
        ? (0, l.jsx)(f, {
            redirect: e,
            redirectType: t,
            reset: () => this.setState({ redirect: null }),
          })
        : this.props.children;
    }
  }
  function p({ children: e }) {
    let t = (0, i.useRouter)();
    return (0, l.jsx)(d, { router: t, children: e });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

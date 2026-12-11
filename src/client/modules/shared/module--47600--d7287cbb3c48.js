// Webpack 47600
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    ErrorBoundary: function () {
      return y;
    },
    ErrorBoundaryHandler: function () {
      return h;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(66388),
    l = r(95155),
    o = u._(r(12115)),
    i = r(53095),
    s = r(58904);
  r(70530);
  let c = r(38149),
    f = r(98080),
    d = r(22909),
    p = (0, f.isBot)(window.navigator.userAgent);
  class h extends o.default.Component {
    static {
      this.contextType = d.AppRouterContext;
    }
    constructor(e) {
      (super(e),
        (this.reset = () => {
          this.setState({ error: null });
        }),
        (this.retry = () => {
          (0, o.startTransition)(() => {
            (this.context?.refresh(), this.reset());
          });
        }),
        (this.state = { error: null, previousPathname: this.props.pathname }));
    }
    static getDerivedStateFromError(e) {
      if ((0, s.isNextRouterError)(e)) throw e;
      return { error: { thrownValue: e } };
    }
    static getDerivedStateFromProps(e, t) {
      let { error: r } = t;
      return e.pathname !== t.previousPathname && t.error
        ? { error: null, previousPathname: e.pathname }
        : { error: t.error, previousPathname: e.pathname };
    }
    render() {
      if (this.state.error && !p) {
        let e = this.state.error.thrownValue;
        return (
          (0, c.handleISRError)({ error: e }),
          (0, l.jsxs)(l.Fragment, {
            children: [
              this.props.errorStyles,
              this.props.errorScripts,
              (0, l.jsx)(this.props.errorComponent, {
                error: e,
                reset: this.reset,
                retry: this.retry,
              }),
            ],
          })
        );
      }
      return this.props.children;
    }
  }
  function y({ errorComponent: e, errorStyles: t, errorScripts: r, children: n }) {
    let a = (0, i.useUntrackedPathname)();
    return e
      ? (0, l.jsx)(h, {
          pathname: a,
          errorComponent: e,
          errorStyles: t,
          errorScripts: r,
          children: n,
        })
      : (0, l.jsx)(l.Fragment, { children: n });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

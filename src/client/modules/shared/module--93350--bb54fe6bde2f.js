// Webpack 93350
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    GracefulDegradeBoundary: function () {
      return o;
    },
    default: function () {
      return i;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(95155),
    l = r(12115);
  class o extends l.Component {
    constructor(e) {
      (super(e),
        (this.state = { hasError: !1 }),
        (this.rootHtml = ""),
        (this.htmlAttributes = {}),
        (this.htmlRef = (0, l.createRef)()));
    }
    static getDerivedStateFromError(e) {
      return { hasError: !0 };
    }
    componentDidMount() {
      let e = this.htmlRef.current;
      this.state.hasError &&
        e &&
        Object.entries(this.htmlAttributes).forEach(([t, r]) => {
          e.setAttribute(t, r);
        });
    }
    render() {
      let { hasError: e } = this.state;
      return (this.rootHtml ||
        ((this.rootHtml = document.documentElement.innerHTML),
        (this.htmlAttributes = (function (e) {
          let t = {};
          for (let r = 0; r < e.attributes.length; r++) {
            let n = e.attributes[r];
            t[n.name] = n.value;
          }
          return t;
        })(document.documentElement))),
      e)
        ? (0, u.jsx)("html", {
            ref: this.htmlRef,
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: { __html: this.rootHtml },
          })
        : this.props.children;
    }
  }
  let i = o;
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

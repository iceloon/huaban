// Webpack 1015
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { p: () => a, t: () => s });
  var r = n(95155),
    i = n(12115);
  let o = { error: null };
  class s extends i.Component {
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    state = o;
    componentDidCatch(e) {
      this.props.onError?.(e);
    }
    render() {
      let { error: e } = this.state;
      if (null !== e) {
        let { fallback: t } = this.props;
        return (0, r.jsx)(t, { error: e });
      }
      return this.props.children;
    }
  }
  function a({ children: e, fallback: t, ...n }) {
    return null === t ? e : (0, r.jsx)(s, { fallback: t, ...n, children: e });
  }
};
export default factory;

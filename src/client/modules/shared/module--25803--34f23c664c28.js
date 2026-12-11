// Webpack 25803
const factory = (e, t, n) => {
  n.d(t, { A: () => r });
  let r = function (e, ...t) {
    let n = new URL("https://base-ui.com/production-error");
    return (
      n.searchParams.set("code", e.toString()),
      t.forEach((e) => n.searchParams.append("args[]", e)),
      `Base UI error #${e}; visit ${n} for the full message.`
    );
  };
};
export default factory;

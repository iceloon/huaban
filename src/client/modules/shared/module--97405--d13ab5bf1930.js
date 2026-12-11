// Webpack 97405
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { k: () => a });
  var s = r(71878),
    i = r(67886),
    n = r(7016),
    o = r(1772);
  let a = (e) => {
    let t,
      r,
      a,
      l = (0, n.c)(6),
      c = (0, i.v)();
    l[0] !== c ? ((t = (0, s.JU)(c)), (l[0] = c), (l[1] = t)) : (t = l[1]);
    let u = t;
    l[2] !== u || l[3] !== e
      ? ((r = () => e(u)), (a = () => e(u)), (l[2] = u), (l[3] = e), (l[4] = r), (l[5] = a))
      : ((r = l[4]), (a = l[5]));
    let d = (0, o.rz)(c.subscribe, r, a);
    if (d === u)
      throw Error(
        "You tried to return the entire AssistantState. This is not supported due to technical limitations.",
      );
    return ((0, o.MN)(d), d);
  };
};
export default factory;

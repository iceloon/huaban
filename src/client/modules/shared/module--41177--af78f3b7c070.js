// Webpack 41177
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    if (null != e) {
      var t = e.ticks,
        r = e.bandwidth,
        n = e.range(),
        i = [Math.min(...n), Math.max(...n)];
      return {
        domain: () => e.domain(),
        range: (function (e) {
          function t() {
            return e.apply(this, arguments);
          }
          return (
            (t.toString = function () {
              return e.toString();
            }),
            t
          );
        })(() => i),
        rangeMin: () => i[0],
        rangeMax: () => i[1],
        isInRange(e) {
          var t = i[0],
            r = i[1];
          return t <= r ? e >= t && e <= r : e >= r && e <= t;
        },
        bandwidth: r ? () => r.call(e) : void 0,
        ticks: t ? (r) => t.call(e, r) : void 0,
        map: (t, r) => {
          var n = e(t);
          if (null != n) {
            if (e.bandwidth && null != r && r.position) {
              var i = e.bandwidth();
              switch (r.position) {
                case "middle":
                  n += i / 2;
                  break;
                case "end":
                  n += i;
              }
            }
            return n;
          }
        },
      };
    }
  }
  r.d(t, { X: () => n });
};
export default factory;

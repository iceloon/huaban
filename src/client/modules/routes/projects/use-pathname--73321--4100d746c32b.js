// Webpack 73321 · Exports usePathname
const factory = (e, r, t) => {
  "use strict";
  var a = t(74645);
  (t.o(a, "usePathname") &&
    t.d(r, {
      usePathname: function () {
        return a.usePathname;
      },
    }),
    t.o(a, "useRouter") &&
      t.d(r, {
        useRouter: function () {
          return a.useRouter;
        },
      }),
    t.o(a, "useSearchParams") &&
      t.d(r, {
        useSearchParams: function () {
          return a.useSearchParams;
        },
      }));
};
export default factory;

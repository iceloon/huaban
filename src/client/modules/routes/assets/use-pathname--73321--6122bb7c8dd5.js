// Webpack 73321 · Exports usePathname
const factory = (e, s, a) => {
  "use strict";
  var t = a(74645);
  (a.o(t, "usePathname") &&
    a.d(s, {
      usePathname: function () {
        return t.usePathname;
      },
    }),
    a.o(t, "useRouter") &&
      a.d(s, {
        useRouter: function () {
          return t.useRouter;
        },
      }),
    a.o(t, "useSearchParams") &&
      a.d(s, {
        useSearchParams: function () {
          return t.useSearchParams;
        },
      }));
};
export default factory;

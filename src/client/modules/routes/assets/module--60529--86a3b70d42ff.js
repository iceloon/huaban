// Webpack 60529
const factory = (e, s, a) => {
  "use strict";
  a.d(s, { p: () => l });
  var t = a(95155);
  a(12115);
  var r = a(64878),
    i = a(40980);
  function l({ className: e, type: s, ...a }) {
    return (0, t.jsx)(r.p, {
      type: s,
      "data-slot": "input",
      className: (0, i.cn)(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm pointer-coarse:text-base dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        e,
      ),
      ...a,
    });
  }
};
export default factory;

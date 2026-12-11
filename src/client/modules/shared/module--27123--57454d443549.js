// Webpack 27123
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }),
    r(73623));
  let n = r(95155);
  r(12115);
  let a = r(38149),
    u = r(82676),
    l = function ({ error: e }) {
      let t = e?.digest,
        r = !!t;
      return (
        (0, a.handleISRError)({ error: e }),
        (0, n.jsxs)("html", {
          id: "__next_error__",
          children: [
            (0, n.jsx)("head", {
              children: (0, n.jsx)("style", {
                dangerouslySetInnerHTML: { __html: u.errorThemeCss },
              }),
            }),
            (0, n.jsxs)("body", {
              children: [
                (0, n.jsx)("div", {
                  style: u.errorStyles.container,
                  children: (0, n.jsxs)("div", {
                    style: u.errorStyles.card,
                    children: [
                      (0, n.jsx)(u.WarningIcon, {}),
                      (0, n.jsx)("h1", {
                        style: u.errorStyles.title,
                        children: "This page couldn’t load",
                      }),
                      (0, n.jsx)("p", {
                        style: u.errorStyles.message,
                        children: r
                          ? "A server error occurred. Reload to try again."
                          : "Reload to try again, or go back.",
                      }),
                      (0, n.jsxs)("div", {
                        style: u.errorStyles.buttonGroup,
                        children: [
                          (0, n.jsx)("form", {
                            style: u.errorStyles.form,
                            children: (0, n.jsx)("button", {
                              type: "submit",
                              style: u.errorStyles.button,
                              children: "Reload",
                            }),
                          }),
                          !r &&
                            (0, n.jsx)("button", {
                              type: "button",
                              style: u.errorStyles.buttonSecondary,
                              onClick: () => {
                                window.history.length > 1
                                  ? window.history.back()
                                  : (window.location.href = "/");
                              },
                              children: "Back",
                            }),
                        ],
                      }),
                    ],
                  }),
                }),
                t &&
                  (0, n.jsxs)("p", { style: u.errorStyles.digestFooter, children: ["ERROR ", t] }),
              ],
            }),
          ],
        })
      );
    };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;

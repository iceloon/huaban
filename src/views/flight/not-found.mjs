// Next’s built-in 404. The nested layout points to the root styles by Flight reference.
const styles = [
  {
    fontFamily:
      'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',
    height: "100vh",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  {
    display: "inline-block",
    margin: "0 20px 0 0",
    padding: "0 23px 0 0",
    fontSize: 24,
    fontWeight: 500,
    verticalAlign: "top",
    lineHeight: "49px",
  },
  {
    display: "inline-block",
  },
  {
    fontSize: 14,
    fontWeight: 400,
    lineHeight: "49px",
    margin: 0,
  },
];
const css =
  "body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}";
export function notFound(el, references) {
  const base = "$0:t:t:d:r:props:children:1:props:notFound:0:1:props";
  const [outer, title, inner, subtitle] = references
    ? [
        base + ":style",
        ...[
          "1:props:style",
          "2:props:style",
          "2:props:children:props:style",
        ].map((p) => base + ":children:props:children:" + p),
      ]
    : styles;
  return [
    [
      el("title", { children: "404: This page could not be found." }),
      el("div", {
        style: outer,
        children: el("div", {
          children: [
            el("style", { dangerouslySetInnerHTML: { __html: css } }),
            el("h1", {
              className: "next-error-h1",
              style: title,
              children: 404,
            }),
            el("div", {
              style: inner,
              children: el("h2", {
                style: subtitle,
                children: "This page could not be found.",
              }),
            }),
          ],
        }),
      }),
    ],
    [],
  ];
}

// Webpack 1823
const factory = (e, t, a) => {
  let i, n;
  a.d(t, { z: () => s });
  var r = a(56825);
  let s =
    ((i = new Set()),
    (n = new Map()),
    {
      subscribe: (e) => (i.add(e), () => i.delete(e)),
      publish(e) {
        let t = r.g_.parse(e),
          a = n.get(t.id);
        if (a) return a;
        let s = i.values().next().value,
          o = s
            ? Promise.resolve(s(t)).then((e) => r.yB.parse(e))
            : Promise.resolve({
                batchId: t.id,
                taskId: t.taskId,
                status: "rejected",
                resultNodeIds: [],
                artifactNodeIds: {},
                errors: [{ message: "当前没有可写入的画布" }],
              });
        return (n.set(t.id, o), o.catch(() => n.delete(t.id)), o);
      },
    });
};
export default factory;

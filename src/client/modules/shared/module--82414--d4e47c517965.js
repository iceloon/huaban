// Webpack 82414
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { w: () => s });
  var s = class {
    _providers = new Set();
    getModelContext() {
      let e, t;
      return (
        (e = Array.from(this._providers)
          .map((e) => e.getModelContext())
          .sort((e, t) => (t.priority ?? 0) - (e.priority ?? 0))),
        (t = {}),
        e.reduce((e, r) => {
          let s = r.priority ?? 0;
          if (
            (r.system &&
              (e.system
                ? (e.system += `

${r.system}`)
                : (e.system = r.system)),
            r.tools)
          )
            for (let [i, n] of Object.entries(r.tools)) {
              let r = e.tools?.[i];
              if (r && r !== n) {
                let o = t[i];
                if (o === s)
                  throw Error(
                    `You tried to define a tool with the name ${i}, but it already exists.`,
                  );
                let a = o > s ? r : n,
                  l = o > s ? n : r;
                ((e.tools[i] = { ...l, ...a }), (t[i] = Math.max(o, s)));
                continue;
              }
              (e.tools || (e.tools = {}), (e.tools[i] = n), (t[i] ??= s));
            }
          return (
            r.config && (e.config = { ...e.config, ...r.config }),
            r.callSettings && (e.callSettings = { ...e.callSettings, ...r.callSettings }),
            r.unstable_composerMetadata &&
              (e.unstable_composerMetadata = {
                ...e.unstable_composerMetadata,
                ...r.unstable_composerMetadata,
              }),
            e
          );
        }, {})
      );
    }
    registerModelContextProvider(e) {
      this._providers.add(e);
      let t = e.subscribe?.(() => {
        this.notifySubscribers();
      });
      return (
        this.notifySubscribers(),
        () => {
          (this._providers.delete(e), t?.(), this.notifySubscribers());
        }
      );
    }
    _subscribers = new Set();
    notifySubscribers() {
      for (let e of this._subscribers) e();
    }
    subscribe(e) {
      return (
        this._subscribers.add(e),
        () => {
          this._subscribers.delete(e);
        }
      );
    }
  };
};
export default factory;

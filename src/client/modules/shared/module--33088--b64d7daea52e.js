// Webpack 33088 · shared channel model classification and discovery
const factory = (module, exports, require) => {
  const types = require('@huaban/model-types');
  require.d(exports, {
    kF: () => types.capabilityLabels,
    supports: () => types.supportsModel,
    choices: () => types.modelTypes,
    selected: () => types.selectedType,
    detect: () => types.detectModelType,
    setType: () => types.withModelType,
    oD: () => mergeDiscovered,
    yb: () => isImage,
  });
  function isImage(name, endpoint) { return types.supportsModel({ name }, 'image', endpoint); }
  function mergeDiscovered(models, discovered) {
    const byName = new Map(discovered.map(model => [model.name, model]));
    const previous = new Set(models.map(model => model.name));
    let changed = false;
    const merged = models.map(model => {
      const update = byName.get(model.name);
      if (!update || !update.capabilities.some(label => ['生图', '图像', '视频', '音频'].includes(label)) ||
          (model.capabilities ?? []).join('\0') === update.capabilities.join('\0')) return model;
      changed = true;
      // Only refresh discovery hints; the user's typeOverride and model ID survive.
      return { ...model, capabilities: update.capabilities };
    });
    const added = discovered.filter(model => !previous.has(model.name));
    return changed || added.length ? [...merged, ...added] : models;
  }
};
export default factory;

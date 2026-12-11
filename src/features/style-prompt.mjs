/** Apply the full style text without replacing the user's prompt or duplicating it. */
export function applyStylePrompt(current, style) {
  const addition = (style.prompt?.trim() || style.promptPreview?.trim() || '');
  if (!addition || current.includes(addition)) return current;
  const prefix = current.trim();
  return prefix ? `${prefix}\n\n${addition}` : addition;
}

/** Merge references by both ID and URL. Reserve slots already occupied by video frames. */
export function mergeStyleReferences(current, incoming = [], reservedSlots = 0) {
  const slots = Math.max(0, 20 - reservedSlots);
  if (!incoming?.length || current.length >= slots) return current;
  const ids = new Set(current.map(ref => ref.id));
  const urls = new Set(current.map(ref => ref.src));
  const result = [...current];
  for (const ref of incoming) {
    if (!ref.src?.trim() || ids.has(ref.id) || urls.has(ref.src)) continue;
    ids.add(ref.id);
    urls.add(ref.src);
    result.push({ id: ref.id, name: ref.name, src: ref.src, mediaType: ref.mediaType, ...(ref.mimeType && { mimeType: ref.mimeType }) });
    if (result.length >= slots) break;
  }
  return result.length === current.length ? current : result;
}

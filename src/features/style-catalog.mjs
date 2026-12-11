/** Fetch only our local adapter; the browser never forwards model credentials here. */
export async function loadStyleDetails(style, { normalize, assetUrl, samplesFor, fetcher = fetch }) {
  const ids = style.relatedStyleIds?.length ? style.relatedStyleIds : [style.id];
  const entries = await Promise.all(ids.map(async id => {
    const response = await fetcher(`/api/style-library/${encodeURIComponent(id)}`, {cache: 'no-store'});
    if (!response.ok) throw new Error(`Style detail API returned ${response.status}`);
    const data = await response.json();
    return {
      ...normalize(data), prompt: data.prompt,
      ...(data.sourceUrl && {sourceUrl: data.sourceUrl}),
      samples: (data.samples ?? []).map(sample => ({
        thumbnailSrc: assetUrl(sample.thumbnailPath), position: sample.position,
        ...(sample.fullImagePath && {fullImageUrl: assetUrl(sample.fullImagePath)}),
        ...(sample.imagePageUrl && {imagePageUrl: sample.imagePageUrl}),
        ...(sample.title && {title: sample.title}),
      })),
    };
  }));
  const samples = entries.flatMap(samplesFor);
  const seen = new Set();
  return {
    ...style, ...(entries[0] || {}), relatedStyleIds: ids, sampleCount: samples.length,
    samples: samples.filter(sample => {
      const key = sample.thumbnailSrc || sample.thumbnailUrl;
      if (!key || seen.has(key)) return false;
      seen.add(key); return true;
    }),
  };
}

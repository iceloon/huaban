// Provider hints are refreshed independently of the user's per-channel choice.
export const modelTypes = Object.freeze({ text: '文本 / Agent', image: '生图', video: '视频', audio: '音频' });
const labels = { text: ['Agent', '文本'], image: ['生图'], video: ['视频'], audio: ['音频'] };
const slots = { Agent: 'text', '文本': 'text', agent: 'text', text: 'text', '图像': 'image', '生图': 'image', image: 'image', '视频': 'video', video: 'video', '音频': 'audio', audio: 'audio' };
const imageName = /(?:gpt[-/][^\s/]*image|gpt-[\d.]+-image|dall[-_. ]?e|imagen|flux(?:[./_-]|$)|seedream|qwen[-_/ .]?image|recraft|gemini[^\s/]*[-_. ]image|nano[-_. ]?banana|grok[-_/ .]?imagine|cogview|glm[-_/ .]?image|wan(?:x|\d)[^\s/]*(?:t2i|i2i|image)|stable[-_/ .]?diffusion|sdxl|ideogram)/i;
const imageAlias = /(?:^|\/)(?:banana-(?:2(?:\.1)?|pro)(?:-token)?|tt-image-\d+(?:\.\d+)?(?:-(?:flare|sunburst))?(?:-token)?|vidu-image-\d+|gk-image-\d+(?:\.\d+)?|mj_imagine)(?:$|\/)/i;
const grokVideo = /\bgrok[-_/ .]+imagine(?:[-_/ .][a-z\d]+)*?[-_/ .]video(?:$|[-_/ .:])/i;

function namedImage(name, endpoint) {
  if (imageName.test(name) || imageAlias.test(name)) return true;
  if (!['kling-v3', 'kling-v3-omni'].includes(name.toLowerCase())) return false;
  try { return ['api.lk888.ai', 'may.lk888.ai'].includes(new URL(endpoint).hostname); }
  catch { return false; }
}

export function detectModelType({ name = '', capabilities, architecture, supportedGenerationMethods }, endpoint = '') {
  // Older versions cached 生图 for this video family. Correct it without rewriting user data.
  if (grokVideo.test(name)) return 'video';
  const outputs = (Array.isArray(architecture?.output_modalities) ? architecture.output_modalities : []).map(type => String(type).toLowerCase());
  const hints = [capabilities, supportedGenerationMethods].flatMap(value => Array.isArray(value) ? value : []);
  const modality = architecture?.modality ?? '';
  if (outputs.includes('video')) return 'video';
  if (outputs.includes('image')) return 'image';
  if (outputs.includes('audio') || outputs.includes('speech')) return 'audio';
  if (hints.some(hint => /(?:^video$|video[-_ ]?generation|generate[-_ ]?videos?|text[-_ ]?to[-_ ]?video|视频)/i.test(hint))) return 'video';
  if (hints.some(hint => /(?:^image$|image[-_ ]?generation|generate[-_ ]?images?|text[-_ ]?to[-_ ]?image|生图|图像)/i.test(hint)) || /(?:->|to)[^>]*image/i.test(modality) || namedImage(name, endpoint)) return 'image';
  if (/(?:video|seedance|wan[-_/ .]?video|\bwan\d[^\s/]*(?:t2v|i2v)|veo|sora|cogvideo|hailuo)/i.test(`${name} ${modality}`)) return 'video';
  if (hints.some(hint => /audio|speech|tts|音频/i.test(hint)) || /audio|speech|tts|whisper/i.test(`${name} ${modality}`)) return 'audio';
  return 'text';
}

export function selectedType(model) {
  return Object.hasOwn(modelTypes, model.typeOverride) ? model.typeOverride : 'auto';
}
export function withModelType(model, choice) {
  if (choice !== 'auto' && !Object.hasOwn(modelTypes, choice)) throw new RangeError('未知的模型类型');
  const { typeOverride, ...rest } = model;
  return choice === 'auto' ? rest : { ...rest, typeOverride: choice };
}
export function effectiveModelType(model, endpoint) {
  const type = selectedType(model);
  return type === 'auto' ? detectModelType(model, endpoint) : type;
}
export function supportsModel(model, slot, endpoint) {
  return slot === '全部' || slots[slot] === effectiveModelType(model, endpoint);
}
export function capabilityLabels(model) {
  return labels[effectiveModelType(model, model.endpoint)];
}

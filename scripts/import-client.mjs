// Optional, explicit one-time import from a capture; never used by the production build.
// Usage: node scripts/import-client.mjs <input-chunks-dir> <ABSENT-client-src-dir>
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokenizer } from 'acorn';
import { format } from 'prettier';
import { astHash, parseScript, readFactoryModule, sha256, walkAst } from './build-client.mjs';

const label = (group, slug, summary) => ({ group, slug, summary });
// Analyst labels anchored to exported names, strings and call sites; IDs are shipped IDs.
const curated = new Map(
  Object.entries({
    40339: label(
      'canvas',
      'project-canvas-host',
      'ProjectCanvasHost: project editor, media nodes and video task polling',
    ),
    49540: label(
      'canvas',
      'ai-canvas',
      'AiCanvas and exportAgentCanvasContextSnapshot: canvas state and agent handoff',
    ),
    91873: label(
      'canvas',
      'camera-motion-and-style-controls',
      'Camera motion library and style-application callbacks in the canvas panel',
    ),
    1171: label(
      'styles',
      'style-application',
      'Pending style selection, cross-page application events and prompt/sample helpers',
    ),
    9922: label(
      'routes/styles',
      'style-library-page',
      'StyleLibraryPage: library, favorites, selection and canvas application',
    ),
    32130: label(
      'routes/assets',
      'asset-library',
      'AssetLibrary: category filters and asset management',
    ),
    52183: label(
      'routes/projects',
      'project-home',
      'ProjectHome: list, rename, duplicate and delete projects',
    ),
    12546: label(
      'routes/project-detail',
      'project-detail-page',
      'Project lookup, NOT_FOUND redirect and ProjectCanvasHost mount',
    ),
    37714: label(
      'routes/home',
      'workspace-entry-router',
      'WorkspaceEntryRouter: workspace landing redirect',
    ),
    49930: label('routes/home', 'legacy-canvas-page', 'LegacyCanvasPage: previous canvas entry'),
    85979: label(
      'routes/layout',
      'visitor-tracker',
      'VisitorTracker from the shared canvas route layout',
    ),
    13172: label('workspace', 'workspace-page-gate', 'WorkspacePageGate'),
    73885: label('workspace', 'workspace-provider', 'WorkspaceProvider and session hook'),
    57040: label('workspace', 'settings-page', 'SettingsPage'),
    95072: label(
      'canvas',
      'canvas-agent-shell',
      'CanvasAgentShell and conversation session storage',
    ),
    596: label('canvas', 'canvas-3d-model', 'Canvas3dModel'),
    57588: label('canvas', 'canvas-3d-preview', 'Canvas3dPreview'),
    99341: label('media', 'crop-and-generate', 'Crop and image generation API calls'),
    70193: label('media', 'layering-config', 'Layering configuration API'),
    92635: label('media', 'layerd-operations', 'LayerD decompose and repair requests'),
    402: label('media', 'layering-source', 'Layer source upload and extract requests'),
    33788: label('media', 'local-model-download', 'Local model download requests'),
    23191: label('media', 'slicing-panel', 'Native, AI and model slicing controls'),
    26769: label('media', 'slicing-transitions', 'AI slicing job state transition checks'),
    94431: label('media', 'slicing-recovery', 'Slicing recovery manifest storage'),
    81750: label('vendor', 'react-flow-components', 'React Flow links/attribution and components'),
    6793: label(
      'vendor',
      'flow-engine',
      'Flow engine: ReactFlowProvider/SvelteFlowProvider strings',
    ),
    35614: label('vendor', 'tldraw-editor', '@tldraw/editor package identification'),
    81467: label('vendor', 'tldraw-schema', '@tldraw/tlschema package identification'),
    59248: label('vendor', 'react-dom-runtime', 'React DOM runtime'),
    29625: label('vendor', 'three-renderer', 'Three.js renderer and registered revision'),
    97650: label('vendor', 'three-core', 'Three.js core; multiple-instance warning'),
    83512: label(
      'vendor',
      'lottie',
      'Lottie animation player; embedded worker source strings preserved',
    ),
  }).map(([id, v]) => [+id, v]),
);
const namedExport = (name) =>
  name !== 'default' &&
  name.length > 5 &&
  /^[A-Za-z][a-z][a-zA-Z0-9]*$|^[A-Z][a-z][a-zA-Z0-9]*$/.test(name);
const slugify = (name) =>
  name
    .replace(/([a-z\d])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .toLowerCase();
const jsopts = {
  parser: 'babel',
  printWidth: 100,
  embeddedLanguageFormatting: 'off',
  endOfLine: 'lf',
};
const json = (data) => JSON.stringify(data, null, 2) + '\n';
const routeGroup = (file) =>
  file.includes('/projects/[projectId]/')
    ? 'project-detail'
    : file.includes('/layout-')
      ? 'layout'
      : file.split('/').slice(2, -1).join('/') || 'home';
const scope = (file) =>
  file.startsWith('app/')
    ? routeGroup(file)
    : file.startsWith('main-app-')
      ? 'next-main-app'
      : null;
const routeUrl = {
  home: '/',
  projects: '/projects',
  'project-detail': '/projects/[projectId]',
  assets: '/assets',
  styles: '/styles',
  layout: null,
  'next-main-app': null,
};
const sorted = (it) => [...it].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
function invariant(test, detail) {
  if (!test) throw new Error(detail);
}

// Only whitespace at lexically safe boundaries. Useful if a formatter normalises
// a regular expression, regrouping or number member access in an AST-changing way.
// Always followed by a full AST identity check. Template and string tokens are opaque.
function tokenFormat(s) {
  const tokens = [...tokenizer(s, { ecmaVersion: 'latest', sourceType: 'script' })];
  let out = '',
    end = 0,
    depth = 0,
    prev = '',
    col = 0;
  for (const tok of tokens) {
    const t = tok.type.label,
      text = s.slice(tok.start, tok.end),
      space = s.slice(end, tok.start);
    if (t === '}') depth = Math.max(0, depth - 1);
    if (
      (prev === ';' ||
        (prev === '{' && t !== '}') ||
        (t === '}' && prev !== '{') ||
        (prev === ',' && col > 90)) &&
      !space.trim()
    ) {
      const indent = '  '.repeat(Math.min(depth, 40));
      out += '\n' + indent;
      col = indent.length;
    } else {
      out += space;
      col += space.length;
    }
    out += text;
    col += text.length;
    if (t === '{' || t === '${') depth++;
    end = tok.end;
    prev = t;
  }
  return out + s.slice(end) + '\n';
}
async function formatChecked(raw, hash, factory, where) {
  const wrap = (s) => (factory ? `const factory = ${s};\nexport default factory;\n` : s);
  const check = (text) =>
    astHash(factory ? readFactoryModule(text, where).node : parseScript(text)) === hash;
  try {
    const text = await format(wrap(raw), jsopts);
    if (check(text)) return { text, formatter: 'prettier' };
  } catch {
    /* try lossless formatting */
  }
  const text = wrap(tokenFormat(raw));
  invariant(check(text), `Formatting changed AST at ${where}`);
  return { text, formatter: 'token-preserving' };
}
function features(factory) {
  const req = factory.params[2]?.name,
    ex = factory.params[1]?.name;
  const exports = new Set(),
    deps = new Set(),
    apis = new Set(),
    storageKeys = new Set();
  walkAst(factory.body, (n) => {
    if (n.type === 'CallExpression') {
      if (req && n.callee.name === req && Number.isSafeInteger(n.arguments[0]?.value))
        deps.add(n.arguments[0].value);
      if (
        req &&
        ex &&
        n.callee.object?.name === req &&
        n.callee.property?.name === 'd' &&
        n.arguments[0]?.name === ex &&
        n.arguments[1]?.type === 'ObjectExpression'
      ) {
        for (const p of n.arguments[1].properties)
          if (p.key) exports.add(String(p.key.name ?? p.key.value));
      }
    }
    if (n.type === 'Literal' && typeof n.value === 'string' && n.value.length <= 200) {
      if (/^\/api\/[a-zA-Z0-9/_.:?-]+$/.test(n.value)) apis.add(n.value);
      if (/^asui[:-][a-z0-9:-]{4,}$/.test(n.value)) storageKeys.add(n.value);
    }
  });
  return {
    namedExports: sorted(exports),
    directRequireCandidates: [...deps].sort((a, b) => a - b),
    apiLiterals: sorted(apis),
    asuiLiterals: sorted(storageKeys),
  };
}
function describe(id, f, occurrences) {
  if (curated.has(id)) return curated.get(id);
  const contexts = new Set(occurrences.map((o) => scope(o.chunk)));
  const group =
    contexts.size === 1 && !contexts.has(null) ? `routes/${[...contexts][0]}` : 'shared';
  const name = f.namedExports.filter(namedExport)[0];
  if (name) return label(group, slugify(name), `Exports ${name}`);
  if (f.apiLiterals.length)
    return label(
      'services',
      slugify(f.apiLiterals[0].replace(/^\/api\//, '')),
      'Contains API path literal(s); see index',
    );
  return label(group, 'module', null);
}

export async function importClient(input, output) {
  invariant(
    input && output,
    'Specify the input chunks directory and an ABSENT output source directory',
  );
  input = resolve(input);
  output = resolve(output);
  await mkdir(dirname(output), { recursive: true });
  await mkdir(output); // fail rather than overwriting edited recovered source
  const save = async (path, text) => {
    const abs = join(output, path);
    await mkdir(dirname(abs), { recursive: true });
    await writeFile(abs, text, { flag: 'wx' });
  };
  const chunks = [],
    counts = { files: 0, registrations: 0, standalone: 0, missingResponses: 0, occurrences: 0 },
    modules = new Map(),
    byChunk = new Map(),
    standalone = [],
    startups = [],
    routes = [];
  const paths = sorted(
    (await readdir(input, { recursive: true })).filter((f) => f.endsWith('.js')),
  );
  for (const path of paths) {
    const bytes = await readFile(join(input, path)),
      s = bytes.toString('utf8');
    invariant(Buffer.from(s).equals(bytes), `${path} has non-UTF-8 bytes`);
    const base = { path, shippedSha256: sha256(bytes) };
    counts.files++;
    if (s === 'Not Found') {
      counts.missingResponses++;
      chunks.push({ ...base, kind: 'missing-response', source: 'responses/not-found.txt' });
      continue;
    }
    const tree = parseScript(s),
      last = tree.body.at(-1),
      call = last?.expression;
    base.shippedAstSha256 = astHash(tree);
    if (call?.callee?.property?.name !== 'push') {
      invariant(/^(webpack-|polyfills-)/.test(path), `Unexpected standalone structure in ${path}`);
      counts.standalone++;
      const target = path.startsWith('webpack-')
        ? 'runtime/webpack-loader.js'
        : 'vendor/core-js-polyfills.js';
      chunks.push({ ...base, kind: 'standalone', source: target });
      standalone.push({ source: target, text: s, hash: base.shippedAstSha256 });
      continue;
    }
    invariant(
      s.slice(call.callee.start, call.callee.end) ===
        '(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push' &&
        call.arguments.length === 1 &&
        call.arguments[0].type === 'ArrayExpression',
      `Unexpected registration in ${path}`,
    );
    const p = call.arguments[0].elements;
    invariant(
      [2, 3].includes(p.length) &&
        p[0].type === 'ArrayExpression' &&
        p[1].type === 'ObjectExpression',
      `Unexpected tuple in ${path}`,
    );
    invariant(
      tree.body.slice(0, -1).every((n) => typeof n.directive === 'string'),
      `Unexpected prelude in ${path}`,
    );
    const chunk = {
      ...base,
      kind: 'registration',
      ids: p[0].elements.map((n) => {
        invariant(Number.isSafeInteger(n.value), path);
        return n.value;
      }),
      directives: tree.body.slice(0, -1).map((n) => n.directive),
      modules: [],
    };
    counts.registrations++;
    chunks.push(chunk);
    const refs = [];
    byChunk.set(chunk, refs);
    for (const prop of p[1].properties) {
      invariant(
        prop.type === 'Property' &&
          prop.kind === 'init' &&
          !prop.method &&
          !prop.computed &&
          Number.isSafeInteger(prop.key.value) &&
          ['FunctionExpression', 'ArrowFunctionExpression'].includes(prop.value.type),
        `Unknown factory syntax in ${path}`,
      );
      const id = prop.key.value,
        v = prop.value,
        raw = s.slice(v.start, v.end),
        digest = sha256(raw);
      counts.occurrences++;
      let m = modules.get(digest);
      if (!m) {
        m = { raw, hash: astHash(v), ids: new Set(), features: features(v), occurrences: [] };
        modules.set(digest, m);
      }
      invariant(m.raw === raw, 'Hash collision');
      m.ids.add(id);
      m.occurrences.push({ chunk: path, id, range: [v.start, v.end] });
      refs.push([id, digest]);
    }
    const route = scope(path);
    if (p[2]) {
      invariant(
        ['FunctionExpression', 'ArrowFunctionExpression'].includes(p[2].type) && route,
        `Unclassified startup in ${path}`,
      );
      chunk.startup = `runtime/startup/${route}.js`;
      startups.push({
        source: chunk.startup,
        text: s.slice(p[2].start, p[2].end),
        hash: astHash(p[2]),
      });
    }
    if (route)
      routes.push({
        routeGroup: route,
        pathname: routeUrl[route],
        chunk: path,
        startup: chunk.startup,
      });
  }
  const perId = new Map(),
    indexed = [];
  for (const [digest, m] of modules) {
    const ids = [...m.ids].sort((a, b) => a - b),
      id = ids[0];
    const d = describe(id, m.features, m.occurrences);
    m.path = `modules/${d.group}/${d.slug}--${id}--${digest.slice(0, 12)}.js`;
    const { text, formatter } = await formatChecked(m.raw, m.hash, true, m.path);
    await save(
      m.path,
      `// Webpack ${ids.join(', ')}${d.summary ? ' · ' + d.summary : ''}\n` + text,
    );
    for (const n of ids) {
      if (!perId.has(n)) perId.set(n, []);
      perId.get(n).push(m.path);
    }
    indexed.push({
      source: m.path,
      ids,
      description: d.summary,
      shippedFactorySha256: digest,
      factoryAstSha256: m.hash,
      formatter,
      ...m.features,
      occurrences: m.occurrences,
    });
  }
  for (const [chunk, refs] of byChunk)
    chunk.modules = refs.map(([id, digest]) => [id, modules.get(digest).path]);
  for (const a of standalone)
    await save(a.source, (await formatChecked(a.text, a.hash, false, a.source)).text);
  for (const a of startups)
    await save(a.source, (await formatChecked(a.text, a.hash, true, a.source)).text);
  if (counts.missingResponses) await save('responses/not-found.txt', 'Not Found');
  const variants = Object.fromEntries(
    [...perId].filter(([, m]) => m.length > 1).sort(([a], [b]) => a - b),
  );
  Object.assign(counts, {
    uniqueIds: perId.size,
    uniqueBodies: modules.size,
    idsWithVariants: Object.keys(variants).length,
  });
  await save('manifest.json', json({ schema: 1, counts, chunks }));
  await save(
    'index.json',
    json({
      schema: 1,
      notes:
        'Inferred labels, syntactic require candidates and literal API strings; not runtime reachability. Ranges are [start,end) UTF-16 offsets into the shipped chunk. Source-key digests are import-time provenance, not locks against editing.',
      routes,
      variants,
      modules: indexed,
    }),
  );
  console.log(JSON.stringify(counts));
  return counts;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await importClient(process.argv[2], process.argv[3]);

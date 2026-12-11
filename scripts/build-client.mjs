import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'acorn';

const ROOT = fileURLToPath(new URL('../src/client/', import.meta.url));
const parserOptions = { ecmaVersion: 'latest' };
export const sha256 = (text) => createHash('sha256').update(text).digest('hex');

// Acorn raw spelling and positions aren't execution semantics. Preserve TemplateElement
// .value.raw (tagged templates can observe it), directives, regex patterns and flags.
export function astHash(ast) {
  return sha256(
    JSON.stringify(ast, function (key, value) {
      if (key === 'start' || key === 'end' || (key === 'raw' && this.type === 'Literal'))
        return undefined;
      return typeof value === 'bigint' ? `bigint:${value}` : value;
    }),
  );
}
export const parseScript = (text) => parse(text, { ...parserOptions, sourceType: 'script' });
export function walkAst(node, visit) {
  if (!node?.type) return;
  visit(node);
  for (const prop of Object.values(node)) {
    if (Array.isArray(prop)) {
      for (const item of prop) walkAst(item, visit);
    } else if (prop?.type) walkAst(prop, visit);
  }
}
function childPath(parent, path) {
  if (
    typeof path !== 'string' ||
    !path ||
    isAbsolute(path) ||
    path.split(/[\\/]/).some((p) => !p || p === '.' || p === '..')
  ) {
    throw new Error(`Invalid relative path: ${path}`);
  }
  return resolve(parent, path);
}

// These files are editable ES modules, NOT executed at build time. The source
// inside the initializer is emitted back into its original classic-script scope.
export function readFactoryModule(text, path) {
  const { body } = parse(text, { ...parserOptions, sourceType: 'module' });
  const d = body[0]?.declarations?.[0];
  if (
    body.length !== 2 ||
    body[0].type !== 'VariableDeclaration' ||
    body[0].kind !== 'const' ||
    body[0].declarations.length !== 1 ||
    d?.id.name !== 'factory' ||
    !['ArrowFunctionExpression', 'FunctionExpression'].includes(d.init?.type) ||
    body[1].type !== 'ExportDefaultDeclaration' ||
    body[1].declaration.name !== 'factory'
  ) {
    throw new Error(`${path}: expected const factory = (...) => { ... }; export default factory;`);
  }
  const factoryNode = d.init;
  const source = text.slice(factoryNode.start, factoryNode.end);
  const needs = new Set();
  if (source.includes('@huaban/')) {
    const req = factoryNode.params[2]?.name;
    walkAst(factoryNode.body, (n) => {
      if (
        req &&
        n.type === 'CallExpression' &&
        n.callee?.type === 'Identifier' &&
        n.callee.name === req &&
        n.arguments.length === 1 &&
        n.arguments[0].type === 'Literal' &&
        typeof n.arguments[0].value === 'string' &&
        n.arguments[0].value.startsWith('@huaban/')
      )
        needs.add(n.arguments[0].value);
    });
  }
  return { source, needs, node: factoryNode };
}

// Yield one emitted resource at a time; also useful for verification in CI without disk output.
export async function* renderClient() {
  const manifest = JSON.parse(await readFile(childPath(ROOT, 'manifest.json'), 'utf8'));
  if (manifest.schema !== 1) throw new Error('Unsupported client manifest schema');
  const factoryCache = new Map();
  let features;
  async function factory(path) {
    if (!factoryCache.has(path)) {
      const { source, needs } = readFactoryModule(
        await readFile(childPath(ROOT, path), 'utf8'),
        path,
      );
      factoryCache.set(path, { source, needs });
    }
    return factoryCache.get(path);
  }
  for (const chunk of manifest.chunks) {
    if (chunk.kind === 'standalone' || chunk.kind === 'missing-response') {
      yield {
        path: chunk.path,
        text: await readFile(childPath(ROOT, chunk.source), 'utf8'),
        chunk,
      };
      continue;
    }
    if (chunk.kind !== 'registration') throw new Error(`Unknown chunk kind: ${chunk.kind}`);
    const entries = [],
      needs = new Set();
    for (const [id, sourcePath] of chunk.modules) {
      const { source, needs: deps } = await factory(sourcePath);
      entries.push(`${JSON.stringify(id)}: ${source}`);
      for (const feature of deps) needs.add(feature);
    }
    for (const id of [...needs].sort()) {
      features ??= await (await import('./feature-factories.mjs')).featureFactories();
      if (!features.has(id)) throw new Error(`Unresolved feature ${id} in ${chunk.path}`);
      entries.push(`${JSON.stringify(id)}: ${features.get(id)}`);
    }
    const startup = chunk.startup ? `,\n${(await factory(chunk.startup)).source}` : '';
    const directives = chunk.directives.map((text) => `${JSON.stringify(text)};\n`).join('');
    yield {
      path: chunk.path,
      chunk,
      text: `${directives}(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([\n${JSON.stringify(chunk.ids)},\n{\n${entries.join(',\n')}\n}${startup}\n]);\n`,
    };
  }
}

/** Output is the directory corresponding to /_next/static/chunks, not the web root. */
export async function buildClient(outputChunksDir) {
  if (!outputChunksDir) throw new Error('Specify an output chunks directory');
  const out = resolve(outputChunksDir);
  const input = resolve(ROOT, '../../_next/static/chunks');
  const isWithin = (parent, child) => {
    const r = relative(parent, child);
    return !r || (r !== '..' && !r.startsWith(`..${sep}`) && !isAbsolute(r));
  };
  if (isWithin(input, out) || isWithin(out, input) || out === resolve(ROOT))
    throw new Error('Use a dedicated output directory, separate from the capture and source');
  let files = 0;
  for await (const { path, text } of renderClient()) {
    const target = childPath(out, path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, text);
    files++;
  }
  return { files };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (['--check-baseline', '--diff-baseline'].includes(process.argv[2])) {
    let files = 0,
      identicalPrograms = 0,
      identicalResponses = 0;
    const changed = [],
      tree = [];
    for await (const { path, text, chunk } of renderClient()) {
      const bytes = sha256(text);
      tree.push(`${path}:${bytes}`);
      const response = chunk.kind === 'missing-response';
      const actual = response ? bytes : astHash(parseScript(text));
      const expected = response ? chunk.shippedSha256 : chunk.shippedAstSha256;
      if (actual !== expected)
        changed.push({ path, metric: response ? 'bytes' : 'AST', expected, actual });
      else if (response) identicalResponses++;
      else identicalPrograms++;
      files++;
    }
    console.log(
      JSON.stringify(
        {
          files,
          identicalPrograms,
          identicalResponses,
          changed,
          rebuiltTreeSha256: sha256(tree.sort().join('\n')),
        },
        null,
        2,
      ),
    );
    if (changed.length && process.argv[2] === '--check-baseline') process.exitCode = 1;
  } else {
    const { files } = await buildClient(process.argv[2]);
    console.log(`Built ${files} client resources`);
  }
}

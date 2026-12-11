import { readFile } from 'node:fs/promises';
import { transform } from 'esbuild';

// Adapt standard ES modules / JSX components to the client runtime's module table.
// No application code is executed during compilation. Keep React as one shared
// runtime: the workspace view receives its element factory and theme from the gate.
const entries = {
  'model-types': '../src/features/model-types.mjs',
  'video-tasks': '../src/features/video-tasks.mjs',
  'style-prompt': '../src/features/style-prompt.mjs',
  'workspace-chooser': '../src/components/WorkspaceChooser.jsx',
  'style-filters': '../src/components/StyleLibraryFilters.jsx',
  'style-catalog': '../src/features/style-catalog.mjs',
};
export async function featureFactories() {
  const result = new Map();
  for (const [id, file] of Object.entries(entries)) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    const { code } = await transform(source, {
      sourcefile: file, loader: file.endsWith('.jsx') ? 'jsx' : 'js',
      jsxFactory: 'h', format: 'cjs', target: 'es2022', charset: 'utf8',
    });
    result.set(`@huaban/${id}`, `function(module,exports){\n${code}\n}`);
  }
  return result;
}

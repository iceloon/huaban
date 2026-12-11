import path from 'node:path';
import { cp, mkdir, mkdtemp, realpath, rename, rm, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { buildClient } from './build-client.mjs';
import { buildViews } from './build-views.mjs';

const project = await realpath(fileURLToPath(new URL('..', import.meta.url)));
const output = path.join(project, 'dist');
const stage = await mkdtemp(path.join(project, '.build-'));
const site = path.join(stage, 'site');
const previous = path.join(stage, 'previous');
let moved = false, installed = false;
try {
  await mkdir(site);
  await Promise.all([
    buildViews(site),
    buildClient(path.join(site, '_next/static/chunks')),
    cp(path.join(project, 'src/media'), path.join(site, '_next/static/media'), { recursive: true }),
  ]);
  for (const name of ['index.html', '_canvas/canvas.template.html', '_rsc/index.json']) await stat(path.join(site, name));
  await writeFile(path.join(site, '.huaban-build'), 'huaban-web-v1\n');
  // Only replace an output directory that was created by this builder.
  try { await stat(output); await stat(path.join(output, '.huaban-build')); await rename(output, previous); moved = true; }
  catch (error) { if (error.code !== 'ENOENT' || await stat(output).catch(() => null)) throw error; }
  await rename(site, output);
  installed = true;
  console.log('Built dist/ from src/. Start the canvas with npm start.');
} finally {
  if (moved && !installed) await rename(previous, output);
  await rm(stage, { recursive: true, force: true });
}

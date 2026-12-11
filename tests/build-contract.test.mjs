import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../dist/', import.meta.url));

test('build contains a launchable document and every script and stylesheet it requests', async () => {
  for (const page of ['index.html', 'styles/index.html', 'projects/index.html', 'projects/settings.html', '_canvas/canvas.template.html']) {
    const html = await readFile(path.join(root, page), 'utf8');
    const paths = Array.from(html.matchAll(/(?:src|href)="(\/_next\/static\/[^"?]+)(?:\?[^"\s]*)?"/g), match => match[1]);
    assert.ok(paths.length > 0, page);
    for (const url of paths) await access(path.join(root, decodeURIComponent(url)));
  }
});

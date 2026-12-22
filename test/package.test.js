import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

test('npm package identity matches the bundle patch, client module, and host route', () => {
  assert.equal(manifest.name, '@tutumumu777/dsh-session-labels');
  assert.equal(manifest.publishConfig?.access, 'public');
  assert.match(manifest.repository.url, /github\.com\/tutumumu777\/dsh-session-labels/);
  assert.match(read('cordis.patch.yml'), /name: '@tutumumu777\/dsh-session-labels'/);
  assert.match(read('client.js'), /id: '@tutumumu777\/dsh-session-labels'/);
  assert.match(read('client.js'), /fetch\('\.\/dsh-session-labels\/api'/);
  assert.match(read('index.js'), /ROUTE = '\/dsh-session-labels\/api'/);
  for (const file of manifest.files) assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} is listed in files`);
  const shots = JSON.parse(read('screenshots.json'));
  assert.ok(Array.isArray(shots.screenshots) && shots.screenshots.length);
  for (const shot of shots.screenshots) assert.equal(existsSync(new URL(`../${shot}`, import.meta.url)), true, `${shot} exists`);
});

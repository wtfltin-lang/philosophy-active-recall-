import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { discoverPageInputs } from '../vite.config.js';

test('builds the archive home page and every subject as separate HTML entries', () => {
  const inputs = discoverPageInputs();
  assert.equal(inputs.archive, 'index.html');
  assert.equal(inputs.subject_philosophy, 'subjects/philosophy/index.html');
});

test('Philosophy owns its page entry, app, data, and styles', () => {
  for (const file of [
    'src/subjects/philosophy/main.jsx',
    'src/subjects/philosophy/App.jsx',
    'src/subjects/philosophy/data.js',
    'src/subjects/philosophy/style.css'
  ]) assert.ok(existsSync(file), file);
});

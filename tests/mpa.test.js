import test from 'node:test';
import assert from 'node:assert/strict';
import { discoverPageInputs } from '../vite.config.js';

test('builds the archive home page and every subject as separate HTML entries', () => {
  const inputs = discoverPageInputs();
  assert.ok(inputs.archive);
  assert.ok(inputs.subject_philosophy);
  assert.ok(Object.keys(inputs).some((key) => key.startsWith('subject_')));
});

test('subject pages are discovered from their own index.html files', () => {
  const inputs = discoverPageInputs();
  assert.equal(inputs.subject_philosophy, 'subjects/philosophy/index.html');
});

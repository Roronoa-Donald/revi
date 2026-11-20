'use strict';

/** W0.1 : les trois ruptures de la chaîne de progression (ARCH-003) sont réparées. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('rupture 1 : rd:progress-loaded est émis sur window ET document', () => {
  const code = read('assets/js/progress-sync.js');
  assert.match(code, /function emitProgressLoaded/);
  assert.match(code, /document\.dispatchEvent\(new CustomEvent\('rd:progress-loaded'/);
  assert.match(code, /window\.dispatchEvent\(new CustomEvent\('rd:progress-loaded'/);
  assert.equal((code.match(/document\.dispatchEvent\(new CustomEvent\('rd:progress-loaded'/g) || []).length, 1,
    'une seule émission, via le helper');
});

test('rupture 2 : plus aucune lecture de la clé fantôme rd-progress ; le portail lit le résumé serveur', () => {
  const html = read('index.html');
  assert.equal(/getItem\('rd-progress'\)/.test(html), false);
  assert.match(html, /window\.addEventListener\('rd:progress-loaded'/);
  assert.match(html, /rdProgress\.chapters/, 'le portail sait lire { chapters: [...] } renvoyé par /api/progress');
  assert.match(html, /cours-progress-v1/);
});

test('rupture 3 : code-lab.js émet rd:exercise-attempt (avec bulle) après une correction serveur', () => {
  const code = read('assets/js/code-lab.js');
  assert.match(code, /new CustomEvent\('rd:exercise-attempt'/);
  assert.match(code, /bubbles: true/);
  for (const field of ['exerciseId', 'solved', 'attemptsCount', 'bestPassed', 'totalTests', 'lastCode']) {
    assert.match(code, new RegExp(field + ':'), 'champ attendu par progress-sync.js : ' + field);
  }
});

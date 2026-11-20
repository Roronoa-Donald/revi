'use strict';

/**
 * W0.1 : garde-fous de catalogue (cliquets).
 *  1. Aucun test « caché » ne doit être identique (même entrée ET même sortie) à l'exemple visible :
 *     un tel test ne vérifierait rien de plus que ce que l'élève voit déjà.
 *  2. Un code de départ (starter) ne doit valider aucun test caché, sinon l'exercice est « réussi » sans travail.
 *     Les cas déjà connus sont listés explicitement : la liste ne peut que rétrécir.
 * Mesures de référence (2026-11-20) : 0 doublon strict ; starters qui valident un test : analyse 2 (listés),
 * algo 0, sql 0 ; python/javascript non mesurables ici (moteurs distants/natifs).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const exercises = require('../server/exercises');
const runner = require('../server/exercises/runner');
const local = require('../server/services/execution/local-runner');
const { normalizeOutput } = require('../server/services/execution');

const norm = (value) => normalizeOutput(String(value == null ? '' : value)).trim();

/** Exceptions connues : starters analyse qui valident déjà 1 test (à corriger dans le contenu, Vague 2+). */
const KNOWN_STARTER_VALIDATES = new Set(['pr-c6-e2', 'vba-c4-e3']);

test('W0.1 : aucun test caché identique (entrée + sortie) à l\'exemple visible', () => {
  const dup = [];
  for (const e of exercises.listExercises()) {
    if (e.language === 'analyse') continue; // pour analyse, l'attendu n'est jamais exposé
    const example = (e.examples || [])[0];
    if (!example) continue;
    if (e.tests.some((t) => norm(t.expected) === norm(example.expected) && String(t.stdin || '') === String(example.stdin || ''))) {
      dup.push(e.id);
    }
  }
  assert.deepEqual(dup, [], 'tests cachés redondants avec l\'exemple visible : ' + dup.join(', '));
});

test('W0.1 : un starter ne valide aucun test caché (moteurs locaux : analyse, algo, sql)', async () => {
  const offenders = [];
  for (const e of exercises.listExercises()) {
    if (!['analyse', 'algo', 'sql'].includes(e.language)) continue;
    let passed = 0;
    for (const t of e.tests) {
      let out = '';
      try {
        const r = await local.run(e.language, e.starter, t.stdin || '');
        out = r && (r.stdout !== undefined ? r.stdout : (r.data && r.data.stdout)) || '';
      } catch (_) { continue; }
      if (runner.matchOutputs(out, t.expected, t, e)) passed++;
    }
    if (passed > 0) offenders.push(e.id);
  }
  const unexpected = offenders.filter((id) => !KNOWN_STARTER_VALIDATES.has(id));
  assert.deepEqual(unexpected, [], 'nouveaux starters qui valident déjà un test : ' + unexpected.join(', '));
  const fixed = [...KNOWN_STARTER_VALIDATES].filter((id) => !offenders.includes(id));
  assert.deepEqual(fixed, [], 'exceptions corrigées : retirez-les de KNOWN_STARTER_VALIDATES : ' + fixed.join(', '));
});

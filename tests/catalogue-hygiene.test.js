'use strict';

/**
 * W0.1 : garde-fous de catalogue (cliquets).
 *  1. Aucun test « caché » ne doit être identique (même entrée ET même sortie) à l'exemple visible :
 *     un tel test ne vérifierait rien de plus que ce que l'élève voit déjà.
 *  2. Un code de départ (starter) ne doit valider aucun test caché, sinon l'exercice est « réussi » sans travail.
 *     Les cas déjà connus sont listés explicitement : la liste ne peut que rétrécir.
 * Mesures de référence (2026-11-20, corrigées après la revue W0.1 R-01 : la première version n'exécutait aucun
 * starter) : 0 doublon strict ; starters qui valident un test : 15 (analyse 2, algo 6, sql 7) ; python/javascript
 * non mesurables ici (moteurs distants/natifs).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const exercises = require('../server/exercises');
const runner = require('../server/exercises/runner');
const local = require('../server/services/execution/local-runner');
const { normalizeOutput } = require('../server/services/execution');

const norm = (value) => normalizeOutput(String(value == null ? '' : value)).trim();

/** Dette connue (9) : starters qui valident déjà au moins un test caché ; à corriger dans le contenu (Vague 2+).
 *  Vague 2 b1-algo : les 6 starters algo historiques (algo-c3-e1, c7-e1..e3, c10-e1, c10-e3) sont corrigés et retirés de la liste. */
const KNOWN_STARTER_VALIDATES = new Set([
  'pr-c6-e2', 'vba-c4-e3',
  'sq-c1-e3', 'sq-c3-e2', 'sq-c5-e1', 'sq-c6-e3', 'sql2-c3-e3', 'sql3-c1-e2', 'sql3-c5-e2'
]);

test('W0.1 : aucun test caché identique (entrée + sortie) à l\'exemple visible', () => {
  const dup = [];
  for (const e of exercises.listExercises()) {
    if (e.language === 'analyse') continue; // pour analyse, l'attendu n'est jamais exposé
    for (const example of (e.examples || [])) {
      if (e.tests.some((t) => norm(t.expected) === norm(example.expected) && String(t.stdin || '') === String(example.stdin || ''))) {
        dup.push(e.id);
        break;
      }
    }
  }
  assert.deepEqual(dup, [], 'tests cachés redondants avec l\'exemple visible : ' + dup.join(', '));
});

test('W0.1 : un starter ne valide aucun test caché (moteurs locaux : analyse, algo, sql)', async () => {
  const offenders = [];
  let executed = 0;
  for (const e of exercises.listExercises()) {
    if (!['analyse', 'algo', 'sql'].includes(e.language)) continue;
    let passed = 0;
    for (const t of e.tests) {
      // Signature réelle : local.run({ language, code, stdin }) -> { ok, data: { stdout } } (revue W0.1 R-01).
      const r = await local.run({ language: e.language, code: e.starter, stdin: t.stdin || '' });
      assert.ok(r && r.ok !== undefined, e.id + ' : réponse du moteur local illisible');
      executed++;
      const out = (r.data && r.data.stdout) || '';
      if (runner.matchOutputs(out, t.expected, t, e)) passed++;
    }
    if (passed > 0) offenders.push(e.id);
  }
  assert.ok(executed > 1000, 'garde-fou : le moteur local doit réellement exécuter les starters (exécutions : ' + executed + ')');
  const unexpected = offenders.filter((id) => !KNOWN_STARTER_VALIDATES.has(id));
  assert.deepEqual(unexpected, [], 'nouveaux starters qui valident déjà un test : ' + unexpected.join(', '));
  const fixed = [...KNOWN_STARTER_VALIDATES].filter((id) => !offenders.includes(id));
  assert.deepEqual(fixed, [], 'exceptions corrigées : retirez-les de KNOWN_STARTER_VALIDATES : ' + fixed.join(', '));
});

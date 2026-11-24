'use strict';

if (require('./lot1-sandbox').runInsideIsolatedOrRegister(__filename)) {

const test = require('node:test');
const assert = require('node:assert/strict');
const { getExercise } = require('../server/exercises');
const { runTests } = require('../server/exercises/runner');
const localRunner = require('../server/services/execution/local-runner');

async function runAlgo({ code, stdin }) {
  const res = await localRunner.runPseudoCode(code, stdin);
  return {
    ok: res.ok,
    status: res.ok ? 'success' : 'runtime_error',
    stdout: res.data?.stdout || '',
    stderr: res.data?.stderr || '',
    compileError: res.data?.compile_error || ''
  };
}

async function checked(exercise, code) {
  return runTests(exercise, code, { execute: runAlgo });
}

test('F109 : format explicite et égalités du maximum', async () => {
  const exercise = getExercise('algo-c3-e2');
  assert.equal(exercise.language, 'algo');
  assert.ok(exercise.brief.includes('Max : 9 (position 2)'));
  assert.equal((await checked(exercise, exercise.solution)).passed, exercise.tests.length);
  const equalities = exercise.solution.replaceAll('> maximum', '>= maximum');
  // Alignement 2026-11-24 sur la syntaxe du support B1 : Écrire(...) avec parenthèses.
  const missingFormat = exercise.solution.replace(
    'Écrire("Max : ", maximum, " (position ", position, ")")',
    'Écrire(maximum, " : ", position)'
  );
  for (const variant of [equalities, missingFormat]) {
    assert.notEqual(variant, exercise.solution);
    const report = await checked(exercise, variant);
    assert.equal(report.stop.reason, 'wrong_output');
  }
  const witness = await runAlgo({ code: exercise.solution, stdin: '-5\n-5\n-8\n' });
  assert.equal(witness.stdout.trim(), 'Max : -5 (position 1)');
});

test('F112 : domaine non vide, première valeur et nombres négatifs', async () => {
  const exercise = getExercise('algo-c6-e1');
  assert.equal(exercise.language, 'algo');
  assert.ok(exercise.brief.includes('n ≥ 1'));
  assert.equal((await checked(exercise, exercise.solution)).passed, exercise.tests.length);
  const zeroMaximum = exercise.solution.replace('maximum ← T[1]', 'maximum ← 0');
  const omitFirst = exercise.solution.replace(
    '  Pour i De 1 À n Faire\n    somme ← somme + T[i]',
    '  Pour i De 2 À n Faire\n    somme ← somme + T[i]'
  );
  for (const variant of [zeroMaximum, omitFirst]) {
    assert.notEqual(variant, exercise.solution);
    const report = await checked(exercise, variant);
    assert.equal(report.stop.reason, 'wrong_output');
  }
  const witness = await runAlgo({ code: exercise.solution, stdin: '1\n-9\n' });
  assert.equal(witness.stdout.trim(), '-9\n-9');
});

}

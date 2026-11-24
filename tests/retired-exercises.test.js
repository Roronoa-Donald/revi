'use strict';

/**
 * Exercices retirés et report de progression (server/exercises/aliases.js, décision du propriétaire, pilote Vague 1).
 * Données synthétiques uniquement ; base en mémoire (aucune connexion).
 */
const test = require('node:test');
const assert = require('node:assert/strict');

const aliases = require('../server/exercises/aliases');
const catalogue = require('../server/exercises');
const db = require('../server/db');
const PseudoCodeEngine = require('../assets/js/engines/pseudo-code-engine');

const normalize = text => String(text || '').replace(/\r\n?/g, '\n').trim();

test('un identifiant retiré n\'est plus au catalogue, son remplaçant y est (donc aucune écriture possible sur l\'ancien)', () => {
  for (const [id, entry] of Object.entries(aliases.RETIRED_EXERCISES)) {
    assert.equal(catalogue.getExercise(id), null, `${id} doit être retiré du catalogue`);
    if (entry.replacedBy) assert.ok(catalogue.getExercise(entry.replacedBy), `remplaçant ${entry.replacedBy} absent`);
    assert.ok(entry.reason && entry.reason.length > 20, `${id} : raison manquante`);
    if (!entry.carriesProgress) assert.ok(entry.returnsIn, `${id} : dire où l'exercice revient`);
  }
});

test('le report n\'est autorisé que si la tâche est la même : l\'ancien jeu de tests passe sur la solution du remplaçant', async () => {
  for (const [id, entry] of Object.entries(aliases.RETIRED_EXERCISES)) {
    if (!entry.carriesProgress) continue;
    assert.ok(entry.sameTaskCases && entry.sameTaskCases.length >= 3, `${id} : preuve d'équivalence insuffisante`);
    const target = catalogue.getExercise(entry.replacedBy);
    assert.equal(target.course, entry.course, 'le remplaçant doit rester dans le même cours');
    for (const sample of entry.sameTaskCases) {
      const run = await PseudoCodeEngine.execute(target.solution, sample.stdin);
      assert.equal(run.status, 'success', `${id} → ${entry.replacedBy} : ${run.stderr}`);
      assert.equal(normalize(run.stdout), normalize(sample.expected), `${id} → ${entry.replacedBy} : sortie différente pour ${JSON.stringify(sample.stdin)}`);
    }
  }
});

test('foldAttemptRows : report de la tâche identique, écart des autres, last_code jamais reporté, pas de double comptage', () => {
  const rows = [
    { user_id: 1, exercise_id: 'algo-c1-e1', attempts_count: 4, solved: true, best_passed: 3, total_tests: 3, last_code: 'ancien code', solution_revealed: true, updated_at: '2026-10-01T10:00:00.000Z' },
    { user_id: 1, exercise_id: 'algo-c1-e2', attempts_count: 2, solved: true, best_passed: 3, total_tests: 3, last_code: 'x', solution_revealed: false, updated_at: '2026-10-02T10:00:00.000Z' },
    { user_id: 1, exercise_id: 'algo-c1-e3', attempts_count: 9, solved: false, best_passed: 1, total_tests: 4, last_code: 'y', solution_revealed: false, updated_at: '2026-10-03T10:00:00.000Z' },
    { user_id: 1, exercise_id: 'algo-c1-e4', attempts_count: 1, solved: false, best_passed: 0, total_tests: 2, last_code: 'z', solution_revealed: false, updated_at: '2026-10-04T10:00:00.000Z' }
  ];
  const { rows: active, archived } = aliases.foldAttemptRows(rows);
  assert.equal(archived.length, 3, 'les trois retirés sont archivés (conservés en base)');
  assert.deepEqual(active.map(row => row.exercise_id).sort(), ['algo-c1-e10', 'algo-c1-e4']);
  const carried = active.find(row => row.exercise_id === 'algo-c1-e10');
  assert.equal(carried.solved, true);
  assert.equal(carried.solution_revealed, true);
  assert.equal(carried.attempts_count, 4);
  assert.equal(carried.last_code, null, 'l\'ancien code n\'est jamais reporté');
  assert.deepEqual(carried.carried_from, ['algo-c1-e1']);

  // La ligne du remplaçant existe déjà (essais sur le nouvel énoncé) : fusion sans somme.
  const both = aliases.foldAttemptRows(rows.concat([{ user_id: 1, exercise_id: 'algo-c1-e10', attempts_count: 6, solved: false, best_passed: 1, total_tests: 3, last_code: 'nouveau', solution_revealed: false, updated_at: '2026-11-05T10:00:00.000Z' }])).rows;
  const merged = both.find(row => row.exercise_id === 'algo-c1-e10');
  assert.equal(merged.attempts_count, 6, 'maximum, pas 4 + 6');
  assert.equal(merged.last_code, 'nouveau');
  assert.equal(merged.solved, true);
  assert.equal(merged.best_passed, 3);
});

test('base en mémoire : la progression reportée apparaît sur le remplaçant, les retirés sans report ne comptent dans aucun cours', async () => {
  db.clearMemoryStoresForTest();
  const user = 424242;
  await db.upsertExerciseAttempt(user, 'algo-c1-e1', { solved: true, incrementAttempts: false, attemptsCount: 3, bestPassed: 3, totalTests: 3, lastCode: 'ancien' });
  await db.upsertExerciseAttempt(user, 'algo-c1-e2', { solved: true, incrementAttempts: false, attemptsCount: 2, bestPassed: 3, totalTests: 3 });
  await db.upsertExerciseAttempt(user, 'algo-c1-e3', { solved: true, incrementAttempts: false, attemptsCount: 5, bestPassed: 4, totalTests: 4 });

  const carried = await db.getExerciseAttempt(user, 'algo-c1-e10');
  assert.equal(carried.solved, true);
  assert.equal(carried.attempts_count, 3);
  assert.equal(carried.last_code, null);
  assert.equal(await db.getExerciseAttempt(user, 'algo-c1-e11'), null, 'la tâche « commande » est différente : aucun report');
  assert.equal(await db.getExerciseAttempt(user, 'algo-c1-e12'), null, 'la tâche « permutation » est différente : aucun report');

  const algo = await db.getUserProgressSummary(user, 'b1-algo');
  assert.equal(algo.exercises.length, 1);
  assert.equal(algo.exercises[0].exercise_id, 'algo-c1-e10');
  assert.equal(algo.stats.solvedExercisesCount !== undefined ? algo.stats.solvedExercisesCount : algo.exercises.filter(e => e.solved).length, 1);

  // Avant le correctif, une ligne d'identifiant inconnu du catalogue était comptée dans le résumé de N'IMPORTE QUEL cours.
  const linux = await db.getUserProgressSummary(user, 'b1-linux');
  assert.equal(linux.exercises.length, 0, 'aucune fuite des exercices retirés vers un autre cours');
  db.clearMemoryStoresForTest();
});

test('report (relecture) : une tâche reportée « résolue » n\'a jamais une meilleure note inférieure au total', () => {
  const rows = [
    { user_id: 1, exercise_id: 'algo-c1-e1', attempts_count: 2, solved: true, best_passed: 3, total_tests: 3, last_code: 'x', solution_revealed: false },
    { user_id: 1, exercise_id: 'algo-c1-e10', attempts_count: 1, solved: false, best_passed: 1, total_tests: 5, last_code: 'y', solution_revealed: false }
  ];
  const merged = aliases.foldAttemptRows(rows).rows.find(row => row.exercise_id === 'algo-c1-e10');
  assert.equal(merged.solved, true);
  assert.equal(merged.best_passed, merged.total_tests, `${merged.best_passed}/${merged.total_tests}`);
});

test('routes : aucun identifiant retiré ne reçoit de progression (submit, reveal et sync refusent ou ignorent)', async () => {
  const jwt = require('jsonwebtoken');
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-retired';
  const { buildApp } = require('../server/app');
  const origSession = db.getSessionByJti;
  const origUser = db.getUserById;
  db.clearMemoryStoresForTest();
  db.getSessionByJti = async () => ({ jti: 'jti-retired', user_id: 903, is_valid: true });
  db.getUserById = async () => ({ id: 903, is_active: true, level: 'b3', subscription_status: 'active' });
  const app = buildApp({ logger: false });
  const cookies = { auth_token: jwt.sign({ userId: 903, jti: 'jti-retired' }, process.env.JWT_SECRET) };
  try {
    // Raison de la mise à jour (2026-11-23) : avec 21 identifiants retirés (3 b1-algo + 18 b3-linux),
    // on attribue une IP distincte par itération pour ne pas heurter le rate-limit par IP de Fastify.
    for (const [idx, id] of Object.keys(aliases.RETIRED_EXERCISES).entries()) {
      const remoteAddress = `10.99.0.${idx + 1}`;
      const submit = await app.inject({ method: 'POST', url: '/api/exercise/submit', remoteAddress, cookies, payload: { exerciseId: id, code: 'Algorithme X\nDébut\nFin' } });
      assert.equal(submit.statusCode, 400, `submit ${id} : ${submit.body}`);
      const reveal = await app.inject({ method: 'POST', url: '/api/exercise/reveal', remoteAddress, cookies, payload: { exerciseId: id } });
      assert.equal(reveal.statusCode, 400, `reveal ${id} : ${reveal.body}`);
    }
    const before = (await db.getUserProgressSummary(903)).exercises.length;
    const sync = await app.inject({ method: 'POST', url: '/api/progress/sync', cookies,
      payload: { exercises: Object.keys(aliases.RETIRED_EXERCISES).map(id => ({ exerciseId: id, lastCode: 'brouillon', solved: true })) } });
    assert.equal(sync.statusCode, 200, sync.body);
    for (const id of Object.keys(aliases.RETIRED_EXERCISES)) {
      assert.equal(await db.getExerciseAttempt(903, id), null, `${id} a reçu une ligne par /sync`);
    }
    assert.equal((await db.getUserProgressSummary(903)).exercises.length, before);
  } finally {
    db.getSessionByJti = origSession;
    db.getUserById = origUser;
    await app.close();
    db.clearMemoryStoresForTest();
  }
});

'use strict';

/**
 * EVAL-001 / EVAL-017 — le score d'un QCM ne peut pas dépasser le total en répétant une réponse,
 * et une réponse mal formée ne provoque plus de HTTP 500.
 * Chapitre 2 d'un cours payant : on s'authentifie ; chapitre 1 est libre (aucune authentification requise).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { buildApp } = require('../server/app');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-remediation-2026';

async function submit(app, answers, extra) {
  return app.inject({
    method: 'POST',
    url: '/api/qcm/submit',
    payload: Object.assign({ courseId: 'probabilites', chapter: 1, answers }, extra || {})
  });
}

async function firstQuestion(app) {
  // Récupère la bonne réponse de la question 0 par notation : on teste les 4 options.
  for (let sel = 0; sel < 4; sel++) {
    const r = await submit(app, [{ questionIndex: 0, selectedOption: sel }]);
    if (r.statusCode === 200 && r.json().results[0].correct) return { sel, total: r.json().total };
  }
  throw new Error('aucune option correcte trouvée pour la question 0');
}

test('EVAL-001 : répéter 12 fois la bonne réponse de la question 0 ne donne que 1 point', async () => {
  const app = buildApp({ logger: false });
  const { sel, total } = await firstQuestion(app);
  assert.ok(total >= 2, 'le chapitre de test doit avoir plusieurs questions');
  const answers = Array.from({ length: Math.min(12, total) }, () => ({ questionIndex: 0, selectedOption: sel }));
  const res = await submit(app, answers);
  assert.equal(res.statusCode, 200);
  const body = res.json();
  assert.equal(body.score, 1, 'les doublons ne comptent pas');
  assert.ok(body.score <= body.total);
  assert.ok(body.percentage <= 100);
  assert.equal(body.results.filter((r) => r.duplicate).length, answers.length - 1);
});

test('EVAL-001 : plus de réponses que de questions est refusé (400)', async () => {
  const app = buildApp({ logger: false });
  const { sel, total } = await firstQuestion(app);
  const answers = Array.from({ length: total + 1 }, () => ({ questionIndex: 0, selectedOption: sel }));
  const res = await submit(app, answers);
  assert.equal(res.statusCode, 400);
});

test('EVAL-017 : indice fractionnaire, null, chaîne ou tableau ne provoquent plus de 500', async () => {
  const app = buildApp({ logger: false });
  for (const bad of [[null], [{ questionIndex: 0.5, selectedOption: 0 }], [{ questionIndex: 'abc', selectedOption: 1 }],
    [[1, 2]], [{ questionIndex: 0, selectedOption: 1.5 }], [{ questionIndex: {}, selectedOption: [] }], ['x'], [42]]) {
    const res = await submit(app, bad);
    assert.equal(res.statusCode, 200, JSON.stringify(bad) + ' -> ' + res.statusCode);
    const body = res.json();
    assert.equal(body.score, 0);
    assert.ok(body.results.every((r) => r.correct === false));
  }
});

test('non-régression : une réponse correcte par question donne le total', async () => {
  const app = buildApp({ logger: false });
  const first = await submit(app, [{ questionIndex: 0, selectedOption: 0 }]);
  const total = first.json().total;
  // pour chaque question, trouver la bonne option puis les soumettre toutes ensemble
  const good = [];
  for (let q = 0; q < total; q++) {
    for (let sel = 0; sel < 6; sel++) {
      const r = await submit(app, [{ questionIndex: q, selectedOption: sel }]);
      if (r.json().results[0].correct) { good.push({ questionIndex: q, selectedOption: sel }); break; }
    }
  }
  assert.equal(good.length, total);
  const res = await submit(app, good);
  const body = res.json();
  assert.equal(body.score, total);
  assert.equal(body.percentage, 100);
  assert.equal(body.passed, true);
});

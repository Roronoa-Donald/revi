'use strict';

/**
 * Passage d'un examen de bout en bout (propriétaire, pilote Vague 1, suite de D1).
 *
 * Question posée : après la fermeture de la faille /sync (qui ignore les examens déclarés par le navigateur), le résultat d'un
 * examen est-il TOUJOURS enregistré côté serveur ? Oui : le chemin est /api/qcm/session/start puis /api/qcm/submit, le serveur
 * recalcule le score et le stocke dans qcm_exam_sessions ; GET /api/progress le relit. Ce test enchaîne les étapes avec un
 * élève authentifié, puis tente de forger un résultat par /sync.
 *
 * Limite assumée : base en mémoire (aucune connexion PostgreSQL ici). La persistance SQL elle-même est couverte par
 * tests/persistence-db.test.js (schéma) ; elle n'est pas vérifiée contre la base de production.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-exam-e2e';

const db = require('../server/db');
const { buildApp } = require('../server/app');

function authenticateAs(userId) {
  db.getSessionByJti = async jti => ({ jti, user_id: userId, is_valid: true });
  db.getUserById = async id => ({ id, is_active: true, level: 'b3', subscription_status: 'active' });
  return { auth_token: jwt.sign({ userId, jti: 'jti-exam-' + userId }, process.env.JWT_SECRET) };
}

test('examen : démarrage, soumission, résultat relu dans /api/progress, et /sync ne peut ni le forger ni l\'écraser', async () => {
  const origSession = db.getSessionByJti;
  const origUser = db.getUserById;
  db.clearMemoryStoresForTest();
  const app = buildApp({ logger: false });
  const course = 'b1-sql';
  try {
    const student = authenticateAs(9101);

    // Avant : aucun examen enregistré.
    const before = (await app.inject({ method: 'GET', url: '/api/progress?course=' + course, cookies: student })).json();
    assert.deepEqual(before.exams, []);
    assert.equal(before.stats.examsCount, 0);

    // 1. Démarrage de la session d'examen (serveur).
    const start = await app.inject({ method: 'POST', url: '/api/qcm/session/start', cookies: student, payload: { courseId: course, chapter: 'exam', durationMinutes: 30 } });
    assert.equal(start.statusCode, 200, start.body);
    const { sessionId, totalQuestions } = start.json();
    assert.ok(sessionId && totalQuestions > 0);

    // 2. Soumission : toutes les réponses « 0 », avec un score et un « passed » forgés dans le corps de la requête.
    const answers = Array.from({ length: totalQuestions }, (_, index) => ({ index, selected: 0 }));
    const submit = await app.inject({ method: 'POST', url: '/api/qcm/submit', cookies: student, payload: { sessionId, answers, score: 9999, percentage: 100, passed: true } });
    assert.equal(submit.statusCode, 200, submit.body);
    const graded = submit.json();
    assert.equal(graded.status, 'submitted');

    // Le score attendu est recalculé de façon indépendante à partir de la correction officielle (route de relecture).
    const review = (await app.inject({ method: 'GET', url: '/api/qcm/exam/review/' + sessionId, cookies: student })).json();
    const expectedScore = review.review.filter(item => item.correctChoice === 0).length;
    assert.equal(graded.score, expectedScore, 'le serveur recalcule le score ; le « 9999 » du client est ignoré');
    assert.equal(graded.percentage, Math.round((expectedScore / totalQuestions) * 100));
    assert.ok(graded.score < totalQuestions, 'le jeu de réponses de ce test ne doit pas être parfait, sinon le forgeage ne serait pas détectable');

    // 3. Le résultat est relu par la progression de l'élève (c'est ce que l'interface affiche).
    for (const url of ['/api/progress', '/api/progress?course=' + course]) {
      const progress = (await app.inject({ method: 'GET', url, cookies: student })).json();
      assert.equal(progress.exams.length, 1, url);
      assert.equal(progress.exams[0].sessionId, sessionId);
      assert.equal(progress.exams[0].score, expectedScore);
      assert.equal(progress.exams[0].percentage, graded.percentage);
      assert.equal(progress.stats.examsCount, 1);
      assert.equal(progress.stats.averageScore, graded.percentage);
    }

    // 4. Le navigateur envoie un faux résultat « parfait » par /sync (c'est ce que fait l'événement rd:exam-completed) : refusé.
    const sync = await app.inject({
      method: 'POST', url: '/api/progress/sync', cookies: student,
      payload: { exams: [{ courseId: course, clientExamKey: 'forge', score: totalQuestions, total: totalQuestions, passed: true }] }
    });
    assert.equal(sync.statusCode, 200, sync.body);
    assert.equal(sync.json().synced.exams, 0);
    assert.equal(sync.json().ignored.exams, 1);
    const after = (await app.inject({ method: 'GET', url: '/api/progress?course=' + course, cookies: student })).json();
    assert.equal(after.exams.length, 1, 'aucun examen ajouté par /sync');
    assert.equal(after.exams[0].percentage, graded.percentage, 'le résultat serveur n\'a pas été écrasé');

    // 5. Rejouer la soumission ne change pas le résultat (le résultat est définitif).
    const replay = await app.inject({ method: 'POST', url: '/api/qcm/submit', cookies: student, payload: { sessionId, answers: answers.map(a => ({ index: a.index, selected: 1 })) } });
    assert.equal(replay.json().alreadySubmitted, true);
    assert.equal(replay.json().score, expectedScore);

    // 6. Un autre élève ne voit pas cet examen.
    const other = authenticateAs(9102);
    const otherProgress = (await app.inject({ method: 'GET', url: '/api/progress?course=' + course, cookies: other })).json();
    assert.deepEqual(otherProgress.exams, []);
  } finally {
    db.getSessionByJti = origSession;
    db.getUserById = origUser;
    await app.close();
    db.clearMemoryStoresForTest();
  }
});

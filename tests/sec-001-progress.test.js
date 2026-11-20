'use strict';

/**
 * SEC-001 — /api/progress* : compte actif vérifié en base, cours et chapitres validés,
 * et plus aucune donnée de notation (box Leitner, passed/score d'examen) crue sur parole.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-sec-001';

const db = require('../server/db');
const { buildApp } = require('../server/app');

const cookie = (userId, extra) => ({ auth_token: jwt.sign(Object.assign({ userId }, extra || {}), process.env.JWT_SECRET) });

test('SEC-001 : session révoquée ou compte désactivé -> 401 sur toutes les routes de progression', async () => {
  const origSession = db.getSessionByJti;
  const origUser = db.getUserById;
  const app = buildApp({ logger: false });
  try {
    const cookies = cookie(77, { jti: 'jti-sec001' });
    const routes = [
      ['GET', '/api/progress', undefined],
      ['POST', '/api/progress/chapter', { courseId: 'b1-python', chapterNum: 1 }],
      ['POST', '/api/progress/flashcard', { courseId: 'b1-python', cardHash: 'c1', rating: 'good' }],
      ['POST', '/api/progress/sync', {}]
    ];
    db.getSessionByJti = async () => ({ jti: 'jti-sec001', user_id: 77, is_valid: false });
    db.getUserById = async () => ({ id: 77, is_active: true, level: 'b3', subscription_status: 'active' });
    for (const [method, url, payload] of routes) {
      const r = await app.inject({ method, url, cookies, payload });
      assert.equal(r.statusCode, 401, 'session révoquée : ' + method + ' ' + url);
    }
    db.getSessionByJti = async () => ({ jti: 'jti-sec001', user_id: 77, is_valid: true });
    db.getUserById = async () => ({ id: 77, is_active: false, level: 'b3', subscription_status: 'active' });
    for (const [method, url, payload] of routes) {
      const r = await app.inject({ method, url, cookies, payload });
      assert.equal(r.statusCode, 401, 'compte désactivé : ' + method + ' ' + url);
    }
  } finally {
    db.getSessionByJti = origSession;
    db.getUserById = origUser;
    await app.close();
  }
});

test('SEC-001 : cours inconnu et chapitre hors catalogue refusés (400)', async () => {
  db.clearMemoryStoresForTest();
  const app = buildApp({ logger: false });
  try {
    const cookies = cookie(501);
    const post = (url, payload) => app.inject({ method: 'POST', url, cookies, payload });
    assert.equal((await post('/api/progress/chapter', { courseId: 'cours-inexistant', chapterNum: 1 })).statusCode, 400);
    assert.equal((await post('/api/progress/chapter', { courseId: '__proto__', chapterNum: 1 })).statusCode, 400);
    assert.equal((await post('/api/progress/chapter', { courseId: 'b1-python', chapterNum: 7 })).statusCode, 400, 'b1-python a 6 chapitres');
    assert.equal((await post('/api/progress/chapter', { courseId: 'b1-python', chapterNum: 0 })).statusCode, 400);
    assert.equal((await post('/api/progress/chapter', { courseId: 'b1-python', chapterNum: 6 })).statusCode, 200);
    assert.equal((await post('/api/progress/flashcard', { courseId: 'cours-inexistant', cardHash: 'x', rating: 'good' })).statusCode, 400);
    assert.equal((await app.inject({ method: 'GET', url: '/api/progress?course=cours-inexistant', cookies })).statusCode, 400);
    // /sync ignore silencieusement les entrées hors registre
    const sync = await post('/api/progress/sync', { chapters: [
      { courseId: 'cours-inexistant', chapterNum: 1 }, { courseId: 'b1-python', chapterNum: 99 }, { courseId: 'b1-python', chapterNum: 2 }
    ] });
    assert.equal(sync.statusCode, 200);
    assert.equal(sync.json().synced.chapters, 1);
  } finally {
    await app.close();
    db.clearMemoryStoresForTest();
  }
});

test('SEC-001 : /sync ne permet plus de forger la boîte Leitner ni la réussite/score d\'un examen', async () => {
  db.clearMemoryStoresForTest();
  const app = buildApp({ logger: false });
  try {
    const cookies = cookie(502);
    const past = new Date(Date.now() - 86400000).toISOString();
    const res = await app.inject({
      method: 'POST', url: '/api/progress/sync', cookies,
      payload: {
        flashcards: [
          { courseId: 'b1-python', cardHash: 'forge', box: 3, nextReviewAt: past, rating: 'again' },
          { courseId: 'b1-python', cardHash: 'sans-note', box: 3, nextReviewAt: past }
        ],
        exams: [
          { courseId: 'b1-python', clientExamKey: 'k1', score: 999, total: 10, passed: true },
          { courseId: 'b1-python', clientExamKey: 'k2', score: 3, total: 10, passed: true },
          { courseId: 'b1-python', clientExamKey: 'k3', score: 8, total: 10, passed: false },
          { courseId: 'b1-python', clientExamKey: 'k4', score: 5, total: 1e9, passed: true }
        ]
      }
    });
    assert.equal(res.statusCode, 200);
    assert.equal(res.json().synced.flashcards, 1, 'la carte sans notation est ignorée');
    const progress = (await app.inject({ method: 'GET', url: '/api/progress', cookies })).json();
    const card = (progress.flashcards || []).find((c) => c.card_hash === 'forge');
    assert.ok(card, 'carte importée avec sa notation');
    assert.equal(card.box, 1, 'boîte recalculée par le serveur (again -> 1), pas 3');
    assert.ok(new Date(card.next_review_at).getTime() > Date.now(), 'date de révision recalculée, pas le passé forgé');
    // D1 : les examens déclarés par le client (4 entrées forgées) ne sont ni écrits ni exposés.
    assert.equal(res.json().synced.exams, 0);
    assert.equal(res.json().ignored.exams, 4);
    assert.equal(progress.practiceExams, undefined, 'plus aucun résultat d\'examen déclaré par le client dans le résumé');
    assert.deepEqual(progress.exams, [], 'seules les sessions serveur font foi');
  } finally {
    await app.close();
    db.clearMemoryStoresForTest();
  }
});

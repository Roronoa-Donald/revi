'use strict';

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-progress-integrity';

const db = require('../server/db');
const { buildApp } = require('../server/app');

function makeUserCookie(userId = 42, extra = {}) {
  const token = jwt.sign({ userId, level: 'b2', ...extra }, process.env.JWT_SECRET);
  return { auth_token: token };
}

function loadProgressSyncBrowserEnv({ verifyResponse, initialPathname = '/b1-python/chapitres/chapitre1.html' }) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'assets/js/progress-sync.js'), 'utf8');
  const fetchCalls = [];
  const docListeners = new Map();
  const winListeners = new Map();
  const storage = new Map();

  function addListener(map, type, fn) {
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(fn);
  }

  class CustomEventPolyfill {
    constructor(type, init = {}) {
      this.type = type;
      this.detail = init.detail;
    }
  }

  const document = {
    readyState: 'complete',
    body: { getAttribute: () => null },
    querySelector: () => null,
    addEventListener: (t, fn) => addListener(docListeners, t, fn),
    dispatchEvent: (ev) => {
      for (const fn of (docListeners.get(ev.type) || [])) fn(ev);
      return true;
    }
  };

  const window = {
    location: { pathname: initialPathname },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    addEventListener: (t, fn) => addListener(winListeners, t, fn),
    dispatchEvent: (ev) => {
      for (const fn of (winListeners.get(ev.type) || [])) fn(ev);
      return true;
    }
  };

  async function fetch(url, opts = {}) {
    fetchCalls.push({ url, opts });
    if (url === '/api/verify') {
      return { ok: true, status: 200, json: async () => verifyResponse };
    }
    if (url.startsWith('/api/progress/sync')) {
      return { ok: true, status: 200, json: async () => ({ ok: true, progress: { chapters: [] } }) };
    }
    if (url.startsWith('/api/progress')) {
      return { ok: true, status: 200, json: async () => ({ ok: true, chapters: [] }) };
    }
    return { ok: false, status: 404, json: async () => ({}) };
  }

  const sandbox = {
    window,
    document,
    localStorage: window.localStorage,
    CustomEvent: CustomEventPolyfill,
    fetch,
    console
  };
  vm.runInNewContext(code, sandbox);

  return { window, document, fetchCalls, CustomEvent: CustomEventPolyfill };
}

describe('Tâche 2.1 : Contrat /api/verify <-> progress-sync.js <-> cours.js', () => {
  test('GET /api/verify renvoie userId numérique quand la session DB est active et authentifiée', async (t) => {
    const app = buildApp({ logger: false });
    const origIsConnected = db.isConnected;
    const origGetSession = db.getSessionByJti;
    const origGetUser = db.getUserById;
    const origQuery = db.query;

    db.isConnected = () => true;
    db.getSessionByJti = async (jti) => ({
      jti,
      user_id: 42,
      is_valid: true,
      expires_at: new Date(Date.now() + 3600 * 1000).toISOString()
    });
    db.getUserById = async (id) => ({
      id,
      email: 'student42@example.com',
      display_name: 'Élève 42',
      level: 'b2',
      is_active: true,
      subscription_status: 'active',
      subscription_expires_at: new Date(Date.now() + 3600 * 1000).toISOString()
    });
    db.query = async () => ({ rows: [] });

    t.after(async () => {
      db.isConnected = origIsConnected;
      db.getSessionByJti = origGetSession;
      db.getUserById = origGetUser;
      db.query = origQuery;
      await app.close();
    });

    const res = await app.inject({
      method: 'GET',
      url: '/api/verify',
      cookies: makeUserCookie(42, { jti: 'jti-42' })
    });
    assert.equal(res.statusCode, 200);
    const body = res.json();
    assert.equal(body.authenticated, true);
    assert.equal(body.userId, 42);
    assert.equal(body.account.email, 'student42@example.com');
  });

  test('progress-sync.js résout /api/verify { authenticated: true, userId } et écoute les events sur window', async () => {
    const env = loadProgressSyncBrowserEnv({
      verifyResponse: {
        authenticated: true,
        userId: 42,
        account: { email: 'etu@example.com', displayName: 'Etu', level: 'b2' },
        level: 'b2'
      }
    });

    await new Promise((r) => setTimeout(r, 20));
    assert.ok(env.window.__rdUser, 'window.__rdUser doit être renseigné après /api/verify');
    assert.equal(env.window.__rdUser.userId, 42);

    // 1. rd:chapter-mastery sur window avec mastered/done false puis true
    env.window.dispatchEvent(new env.CustomEvent('rd:chapter-mastery', {
      detail: { courseId: 'b1-python', chapter: 1, mastered: false, done: false }
    }));
    const chUncheckCall = env.fetchCalls.find((c) => c.url === '/api/progress/chapter');
    assert.ok(chUncheckCall, 'window rd:chapter-mastery doit appeler POST /api/progress/chapter');
    assert.deepEqual(JSON.parse(chUncheckCall.opts.body), {
      courseId: 'b1-python',
      chapterNum: 1,
      masteryChecked: false
    });

    // 2. rd:flashcard-review sur window
    env.window.dispatchEvent(new env.CustomEvent('rd:flashcard-review', {
      detail: { courseId: 'b1-python', cardHash: 'fc-abc', rating: 'easy' }
    }));
    const fcCall = env.fetchCalls.find((c) => c.url === '/api/progress/flashcard');
    assert.ok(fcCall, 'window rd:flashcard-review doit appeler POST /api/progress/flashcard');

    // 3. rd:exam-completed sur window doit synchroniser l'examen côté serveur
    env.window.dispatchEvent(new env.CustomEvent('rd:exam-completed', {
      detail: { courseId: 'b1-python', score: 16, total: 20, percentage: 80, passed: true }
    }));
    const examSyncCall = env.fetchCalls.find((c) => c.url === '/api/progress/sync');
    assert.ok(examSyncCall, 'window rd:exam-completed doit envoyer POST /api/progress/sync');
    const syncBody = JSON.parse(examSyncCall.opts.body);
    assert.ok(syncBody.exams && syncBody.exams['b1-python'], 'exams doit contenir b1-python');
  });
});

describe('Tâche 2.2 : Intégrité DB progression, exams locaux et validation stricte toDbUserId', () => {
  test('POST /api/progress/sync ignore solved/bestPassed/solutionRevealed client mais persiste lastCode et ignore les exams déclarés (D1)', async (t) => {
    db.clearMemoryStoresForTest();
    const app = buildApp({ logger: false });
    t.after(async () => {
      await app.close();
      db.clearMemoryStoresForTest();
    });

    const cookies = makeUserCookie(505);
    const syncRes = await app.inject({
      method: 'POST',
      url: '/api/progress/sync',
      cookies,
      payload: {
        exercises: [
          {
            exerciseId: 'py-c1-e1',
            attemptsCount: 99,
            solved: true,
            bestPassed: 99,
            totalTests: 4,
            solutionRevealed: true,
            lastCode: 'print("brouillon")'
          }
        ],
        exams: {
          'b1-python': {
            score: 17,
            total: 20,
            percentage: 85,
            passed: true
          }
        }
      }
    });

    assert.equal(syncRes.statusCode, 200);
    const body = syncRes.json();
    assert.equal(body.ok, true);
    assert.equal(body.synced.exams, 0);
    assert.equal(body.ignored.exams, 1);

    const attempt = await db.getExerciseAttempt(505, 'py-c1-e1');
    assert.ok(attempt, 'Le brouillon exercice doit être enregistré');
    assert.equal(attempt.solved, false, 'solved ne doit JAMAIS être cru depuis /progress/sync');
    assert.equal(attempt.best_passed, 0, 'best_passed ne doit pas être falsifié depuis /progress/sync');
    assert.equal(attempt.solution_revealed, false, 'solution_revealed ne doit pas être falsifié depuis /progress/sync');
    assert.equal(attempt.attempts_count, 0, 'attempts_count ne doit pas être gonflé depuis /progress/sync');
    assert.equal(attempt.last_code, 'print("brouillon")');

    // Examens locaux stockés séparément sans polluer qcm_exam_sessions
    assert.equal(body.progress.exams.length, 0, 'qcm_exam_sessions certifiés ne doivent pas être pollués');
    assert.equal(body.progress.practiceExams, undefined, 'D1 : un score déclaré par le client n\'est ni stocké ni exposé');
  });

  test('toDbUserId rejette strictement toute valeur non numérique entière positive en mode PostgreSQL (ou invalide)', () => {
    assert.equal(typeof db.toDbUserId, 'function', 'server/db.js doit exporter toDbUserId');
    assert.equal(db.toDbUserId(42), 42);
    assert.equal(db.toDbUserId('42'), 42);
    assert.throws(() => db.toDbUserId('non-numeric-junk'), /userId/i);
    assert.throws(() => db.toDbUserId('0'), /userId/i);
    assert.throws(() => db.toDbUserId(-3), /userId/i);
    assert.throws(() => db.toDbUserId('12abc'), /userId/i);
  });

  test('Chapitres et exercices compléments (b1-algo Ch.6-10, b1-droit Ch.6) exclus de la maîtrise (API + DOM)', async (t) => {
    const app = buildApp({ logger: false });
    const origIsConnected = db.isConnected;
    const origGetSession = db.getSessionByJti;
    const origGetUser = db.getUserById;
    const origUpsertCh = db.upsertChapterProgress;
    const origUpsertEx = db.upsertExerciseAttempt;
    const origSummary = db.getUserProgressSummary;

    const writtenChapters = [];
    const writtenExercises = [];

    db.isConnected = () => true;
    db.getSessionByJti = async (jti) => ({
      jti, user_id: 606, is_valid: true,
      expires_at: new Date(Date.now() + 3600 * 1000).toISOString()
    });
    db.getUserById = async (id) => ({
      id, email: 'student606@example.com', display_name: 'Élève 606',
      level: 'b2', is_active: true, subscription_status: 'active',
      subscription_expires_at: new Date(Date.now() + 3600 * 1000).toISOString()
    });
    db.upsertChapterProgress = async (uid, courseId, chapterNum, checked) => {
      writtenChapters.push({ uid, courseId, chapterNum, checked });
      return { courseId, chapterNum, masteryChecked: checked };
    };
    db.upsertExerciseAttempt = async (uid, exerciseId, payload) => {
      writtenExercises.push({ uid, exerciseId, payload });
      return { exerciseId };
    };
    db.getUserProgressSummary = async () => ({ chapters: [], exercises: [], flashcards: [], exams: [] });

    t.after(async () => {
      db.isConnected = origIsConnected;
      db.getSessionByJti = origGetSession;
      db.getUserById = origGetUser;
      db.upsertChapterProgress = origUpsertCh;
      db.upsertExerciseAttempt = origUpsertEx;
      db.getUserProgressSummary = origSummary;
      await app.close();
    });

    const cookie = makeUserCookie(606, { jti: 'jti-606' });

    // 1. /api/progress/chapter ignore un chapitre complément
    const chRes = await app.inject({
      method: 'POST',
      url: '/api/progress/chapter',
      cookies: cookie,
      payload: { courseId: 'b1-algo', chapterNum: 6, masteryChecked: true }
    });
    assert.equal(chRes.statusCode, 200);
    assert.equal(chRes.json().ignored, true);
    assert.equal(chRes.json().reason, 'complement');
    assert.equal(writtenChapters.length, 0);

    // 2. /api/progress/sync ignore chapitres & exercices compléments mais synchronise le programme sourcé
    const syncRes = await app.inject({
      method: 'POST',
      url: '/api/progress/sync',
      cookies: cookie,
      payload: {
        chapters: [
          { courseId: 'b1-algo', chapterNum: 1, masteryChecked: true },
          { courseId: 'b1-algo', chapterNum: 6, masteryChecked: true },
          { courseId: 'b1-droit', chapterNum: 6, masteryChecked: true }
        ],
        exercises: [
          { exerciseId: 'algo-c1-e4', lastCode: 'Écrire("ok")' },
          { exerciseId: 'algo-c6-e1', lastCode: 'Écrire("comp")' },
          { exerciseId: 'dr-c6-e1', lastCode: 'analyse' }
        ]
      }
    });
    assert.equal(syncRes.statusCode, 200);
    assert.equal(syncRes.json().synced.chapters, 1);
    assert.equal(syncRes.json().synced.exercises, 1);
    assert.deepEqual(writtenChapters.map(c => `${c.courseId}:${c.chapterNum}`), ['b1-algo:1']);
    assert.deepEqual(writtenExercises.map(e => e.exerciseId), ['algo-c1-e4']);

    // 3. DOM généré : tous les labs des chapitres compléments portent data-complement="1" et aucun data-mark-done
    for (const [course, chapters] of [['b1-algo', [6, 7, 8, 9, 10]], ['b1-droit', [6]]]) {
      for (const n of chapters) {
        const html = fs.readFileSync(path.join(__dirname, '..', course, 'chapitres', `chapitre${n}.html`), 'utf8');
        assert.equal((html.match(/data-mark-done/g) || []).length, 0, `${course} Ch.${n} ne doit pas avoir de case de maîtrise`);
        const totalLabs = (html.match(/class="lab"/g) || []).length;
        const compLabs = (html.match(/class="lab"[^>]*data-complement="1"/g) || []).length;
        assert.ok(totalLabs > 0 && compLabs === totalLabs, `${course} Ch.${n} : ${compLabs}/${totalLabs} labs marqués data-complement="1"`);
      }
    }
  });
});
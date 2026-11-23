/**
 * server/routes/qcm.js
 *
 * Architecture d'évaluation QCM sécurisée pour revi-cours-html.
 *
 * Principes de sécurité et de conformité métrologique :
 * 1. Zéro fuite dans le DOM client (aucun attribut data-correct ni corrigé en mode examen).
 * 2. Séparation étanche entre entraînement formatif et examen sommatif :
 *    - L'absence de sessionId ne permet JAMAIS de basculer une épreuve d'examen en entraînement libre.
 *    - Les questions d'examens ne sont JAMAIS vérifiables unitairement par /verify (HTTP 403 permanent).
 *    - Si un utilisateur a une session d'examen active sur un cours, /verify est totalement verrouillé (anti-oracle).
 * 3. Défense Anti-Oracle : interdiction de sonder les propositions une à une.
 * 4. Défense Anti-Rejeu et Idempotence : une session soumise est figée et renvoie son score sans recalcul.
 * 5. Isolation utilisateur : une session appartient à son créateur et ne peut être soumise par un tiers.
 * 6. Expiration temporelle stricte côté serveur avec tolérance réseau de 30 secondes.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { COURSES } = require('../courses');
const { resolveActiveUser, requireActiveUser, requireCourseAccess } = require('../utils/auth');
const db = require('../db');

/**
 * Notation serveur d'un jeu de réponses (EVAL-001 / EVAL-017).
 * - chaque élément doit être un objet ; l'indice de question et l'option choisie doivent être des entiers ;
 * - une question n'est comptée qu'UNE fois : la première réponse valide gagne, les doublons sont ignorés
 *   (donc score <= total et pourcentage <= 100 quoi que le client envoie) ;
 * - plus de réponses que de questions : refus 400 (flux aberrant).
 * Renvoie { error } ou { score, results }.
 */
function gradeAnswers(answers, questions, { revealExplanation }) {
  const total = questions.length;
  if (answers.length > total) {
    return { error: 'Trop de réponses : au plus une par question est attendue.' };
  }
  const seen = new Set();
  let score = 0;
  const results = answers.map((ans) => {
    if (ans === null || typeof ans !== 'object' || Array.isArray(ans)) {
      return { index: null, valid: false, correct: false };
    }
    const rawIdx = ans.questionIndex != null ? ans.questionIndex : ans.index;
    const rawSel = ans.selectedOption != null ? ans.selectedOption : ans.selected;
    const qIdx = typeof rawIdx === 'number' || typeof rawIdx === 'string' ? Number(rawIdx) : NaN;
    const sel = typeof rawSel === 'number' || typeof rawSel === 'string' ? Number(rawSel) : NaN;
    if (!Number.isInteger(qIdx) || qIdx < 0 || qIdx >= total) {
      return { index: Number.isFinite(qIdx) ? qIdx : null, valid: false, correct: false };
    }
    if (seen.has(qIdx)) {
      return { index: qIdx, valid: false, correct: false, duplicate: true };
    }
    seen.add(qIdx);
    const q = questions[qIdx];
    const correctIdx = typeof q.correct === 'number' ? q.correct : q.answer;
    const isCorrect = Number.isInteger(sel) && sel === correctIdx;
    if (isCorrect) score++;
    return {
      index: qIdx,
      valid: true,
      correct: isCorrect,
      explanation: revealExplanation(q, isCorrect)
    };
  });
  return { score, results };
}

// Caches en mémoire (contenu statique des chapitres, questions d'examen et durées maximales)
const chapterCache = new Map();
const examQuestionCache = new Map();
const examDurationCache = new Map();

const MAX_EXAM_DURATION_MINUTES = 120;
const MAX_CHAPTER_DURATION_MINUTES = 60;

function getCourseDirs(courseId) {
  return [
    courseId,
    courseId.replace(/\s+/g, '-').toLowerCase(),
    courseId.replace(/\s+/g, '-'),
    courseId.toLowerCase(),
    courseId.replace(/_/g, '-')
  ];
}

async function getClientUserKey(req) {
  const user = await resolveActiveUser(req);
  if (user && user.userId != null) return `user:${user.userId}`;
  return `ip:${req.ip || 'unknown'}`;
}

function isExamChapter(chapter) {
  return chapter === 'exam' || chapter === 'examen' || chapter === 'simulateur' || Number(chapter) === 0;
}

function loadCourseChapters(courseId) {
  if (chapterCache.has(courseId)) {
    return chapterCache.get(courseId);
  }
  if (!Object.prototype.hasOwnProperty.call(COURSES, courseId)) {
    return null;
  }

  const contentDir = path.resolve(__dirname, '..', 'content');
  const possibleDirs = getCourseDirs(courseId);

  for (const d of possibleDirs) {
    const dirPath = path.join(contentDir, d);
    if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
      const p1 = path.join(dirPath, 'chapitres-1-3.js');
      const p2 = path.join(dirPath, 'chapitres-4-6.js');
      if (fs.existsSync(p1) && fs.existsSync(p2)) {
        try {
          const chapters = [...require(p1), ...require(p2)];
          chapterCache.set(courseId, chapters);
          return chapters;
        } catch {
          return null;
        }
      }
      const individual = [];
      let i = 1;
      while (fs.existsSync(path.join(dirPath, `chapitre${i}.js`))) {
        try {
          individual.push(require(path.join(dirPath, `chapitre${i}.js`)));
        } catch {
          return null;
        }
        i++;
      }
      if (individual.length > 0) {
        chapterCache.set(courseId, individual);
        return individual;
      }
    }
  }
  return null;
}

const handwrittenExamQcm = require('../exercises/handwritten-exam-qcm');

function loadCourseExamQuestions(courseId) {
  if (examQuestionCache.has(courseId)) {
    return examQuestionCache.get(courseId);
  }
  if (!Object.prototype.hasOwnProperty.call(COURSES, courseId)) {
    return null;
  }
  if (Object.prototype.hasOwnProperty.call(handwrittenExamQcm, courseId)) {
    examQuestionCache.set(courseId, handwrittenExamQcm[courseId]);
    return handwrittenExamQcm[courseId];
  }

  const contentDir = path.resolve(__dirname, '..', 'content');
  const possibleDirs = getCourseDirs(courseId);

  for (const d of possibleDirs) {
    const dir = path.join(contentDir, d);
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue;
    const candidates = [
      path.join(dir, 'pages.js'),
      path.join(dir, 'pages', 'examens-exercices.js')
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) {
        const txt = fs.readFileSync(c, 'utf8');
        // Supporte const mastery = [ ... ] et const EXAMEN_QCM = [ ... ]
        const match = txt.match(/const (?:mastery|EXAMEN_QCM)\s*=\s*\[([\s\S]*?)\];/);
        if (match) {
          const re = /\{\s*(?:stem|q)\s*:\s*['"`](.*?)['"`]\s*,\s*(?:opts|choices|options)\s*:\s*\[(.*?)\]\s*,\s*(?:correct|answer)\s*:\s*(\d+)/g;
          const items = [];
          let item;
          while ((item = re.exec(match[1])) !== null) {
            const opts = Array.from(item[2].matchAll(/['"`](.*?)['"`]/g)).map(x => x[1]);
            const expMatch = match[1].slice(item.index).match(/exp\s*:\s*['"`](.*?)['"`]/);
            items.push({
              stem: item[1],
              opts,
              correct: parseInt(item[3], 10),
              exp: expMatch ? expMatch[1] : ''
            });
          }
          if (items.length > 0) {
            examQuestionCache.set(courseId, items);
            return items;
          }
        }
      }
    }
  }
  return null;
}

function loadCourseExamDurationMinutes(courseId) {
  if (examDurationCache.has(courseId)) {
    return examDurationCache.get(courseId);
  }
  const contentDir = path.resolve(__dirname, '..', 'content');
  const possibleDirs = getCourseDirs(courseId);
  for (const d of possibleDirs) {
    const dir = path.join(contentDir, d);
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue;
    const candidates = [
      path.join(dir, 'pages.js'),
      path.join(dir, 'pages', 'examens-exercices.js')
    ];
    for (const c of candidates) {
      if (!fs.existsSync(c)) continue;
      const txt = fs.readFileSync(c, 'utf8');
      const m = txt.match(/data-timer[^>]*data-minutes="(\d+)"/);
      if (m) {
        const mins = Math.min(Math.max(parseInt(m[1], 10), 5), MAX_EXAM_DURATION_MINUTES);
        examDurationCache.set(courseId, mins);
        return mins;
      }
    }
  }
  examDurationCache.set(courseId, MAX_EXAM_DURATION_MINUTES);
  return MAX_EXAM_DURATION_MINUTES;
}

function resolveMaxDurationMinutes(courseId, chapter) {
  return isExamChapter(chapter)
    ? loadCourseExamDurationMinutes(courseId)
    : MAX_CHAPTER_DURATION_MINUTES;
}

function resolveQuestions(courseId, chapter) {
  if (isExamChapter(chapter)) {
    return loadCourseExamQuestions(courseId);
  }
  const chapters = loadCourseChapters(courseId);
  if (!chapters) return null;
  const num = Number(chapter);
  const chap = chapters.find(c => Number(c.n) === num) || chapters[num - 1];
  if (!chap) return null;
  const quiz = chap.questions || chap.quiz || [];
  return Array.isArray(quiz) ? quiz : null;
}

async function qcmRoutes(fastify) {
  // ==========================================================================
  // 1. Démarrer une session d'examen sommatif sécurisé
  // ==========================================================================
  const startExamHandler = async (req, reply) => {
    const { courseId, chapter, durationMinutes = 60 } = req.body || {};

    if (!courseId || typeof courseId !== 'string') {
      return reply.code(400).send({ error: 'Identifiant de cours invalide ou manquant' });
    }
    if (chapter == null) {
      return reply.code(400).send({ error: 'Numéro de chapitre ou mention examen manquant' });
    }

    const access = await requireCourseAccess(req, reply, { courseId, chapter });
    if (!access) return;
    const authUser = access.free ? access.user : access;

    const questions = resolveQuestions(courseId, chapter);
    if (!questions || questions.length === 0) {
      return reply.code(404).send({ error: 'Évaluation non trouvée ou sans questions QCM' });
    }

    const sessionId = crypto.randomUUID();
    const maxDuration = resolveMaxDurationMinutes(courseId, chapter);
    const requested = durationMinutes == null ? Math.min(60, maxDuration) : Number(durationMinutes);
    const duration = Number.isFinite(requested) && requested > 0
      ? Math.min(Math.max(requested, 5), maxDuration)
      : Math.min(60, maxDuration);
    const now = Date.now();
    const expiresAt = now + duration * 60 * 1000;
    const resolvedUserId = authUser && authUser.userId != null ? authUser.userId : null;
    const userKey = resolvedUserId != null ? `user:${resolvedUserId}` : `ip:${req.ip || 'unknown'}`;

    const session = {
      sessionId,
      userKey,
      userId: resolvedUserId != null ? resolvedUserId : userKey,
      courseId,
      chapter,
      mode: 'exam',
      totalQuestions: questions.length,
      startedAt: now,
      expiresAt,
      status: 'in_progress', // 'in_progress' | 'submitted' | 'expired'
      submittedAt: null,
      score: null,
      percentage: null,
      passed: null,
      answers: null
    };

    await db.saveExamSession(session);

    return {
      sessionId,
      courseId,
      chapter,
      totalQuestions: questions.length,
      startedAt: now,
      expiresAt,
      durationMinutes: duration,
      mode: 'exam'
    };
  };

  fastify.post('/session/start', startExamHandler);
  fastify.post('/exam/start', startExamHandler);

  // ==========================================================================
  // 2. Vérification unitaire formative (Strictement interdite en évaluation sommative)
  // ==========================================================================
  const verifyPracticeHandler = async (req, reply) => {
    const { courseId, chapter, questionIndex, selectedOption, sessionId } = req.body || {};

    if (!courseId || typeof courseId !== 'string') {
      return reply.code(400).send({ error: 'Identifiant de cours invalide ou manquant' });
    }
    if (chapter == null) {
      return reply.code(400).send({ error: 'Numéro de chapitre invalide ou manquant' });
    }
    if (typeof questionIndex !== 'number' || questionIndex < 0) {
      return reply.code(400).send({ error: 'Index de question invalide' });
    }
    if (typeof selectedOption !== 'number' || selectedOption < 0) {
      return reply.code(400).send({ error: 'Option sélectionnée invalide' });
    }

    // RÈGLE DE SÉCURITÉ 1 :
    // Les questions d'examens (chapitre 'exam', 'simulateur', 0) ne sont JAMAIS accessibles
    // en vérification unitaire, même si aucun sessionId n'est transmis par le client.
    if (isExamChapter(chapter)) {
      return reply.code(403).send({
        error: "Oracle interdit : les questions d'examen sommatif ne peuvent pas faire l'objet d'une vérification unitaire immédiate."
      });
    }

    // Contrôle d'accès cours / chapitre (chapitres 2+ exigent session active + niveau + abonnement)
    const access = await requireCourseAccess(req, reply, { courseId, chapter });
    if (!access) return;

    // RÈGLE DE SÉCURITÉ 2 :
    // Si un sessionId est fourni et correspond à une session active, verify est bloqué.
    if (sessionId) {
      const session = await db.getExamSession(sessionId);
      if (session && session.status === 'in_progress') {
        return reply.code(403).send({
          error: "Oracle interdit : la vérification unitaire immédiate est désactivée pendant une session d'examen sommatif."
        });
      }
    }

    // RÈGLE DE SÉCURITÉ 3 :
    // Même si l'apprenant omet intentionnellement sessionId dans sa requête,
    // si le serveur sait qu'il a une session d'examen active sur ce cours, verify est bloqué.
    const authUser = access.free ? access.user : access;
    const userKey = authUser && authUser.userId != null ? `user:${authUser.userId}` : `ip:${req.ip || 'unknown'}`;
    const activeSession = await db.findActiveExamSession(userKey, courseId);
    if (activeSession && activeSession.status === 'in_progress' && Date.now() <= activeSession.expiresAt + 30000) {
      return reply.code(403).send({
        error: "Oracle interdit : vous avez une session d'examen sommatif active en cours sur ce cours."
      });
    }

    const questions = resolveQuestions(courseId, chapter);
    if (!questions || questionIndex >= questions.length) {
      return reply.code(404).send({ error: 'Chapitre ou question non trouvé' });
    }

    const q = questions[questionIndex];
    const correctIdx = typeof q.correct === 'number' ? q.correct : q.answer;
    const isCorrect = (selectedOption === correctIdx);

    return {
      valid: true,
      correct: isCorrect,
      explanation: isCorrect ? (q.exp || q.explanation || 'Bonne réponse !') : (q.exp || q.explanation || null)
    };
  };

  fastify.post('/verify', verifyPracticeHandler);
  fastify.post('/practice/verify', verifyPracticeHandler);

  // ==========================================================================
  // 3. Soumission et clôture sécurisée d'une évaluation / examen
  // ==========================================================================
  const submitHandler = async (req, reply) => {
    const { courseId, chapter, answers, mode, sessionId } = req.body || {};

    // CAS A : Soumission avec session d'examen déclarée
    if (sessionId) {
      const session = await db.getExamSession(sessionId);
      if (!session) {
        return reply.code(404).send({ error: "Session d'examen introuvable ou expirée" });
      }

      // Contrôle d'isolation strict : session liée à son créateur uniquement
      const callerKey = await getClientUserKey(req);
      if (!session.userKey || session.userKey !== callerKey) {
        return reply.code(403).send({ error: "Accès refusé : cette session appartient à un autre utilisateur." });
      }

      // Protection anti-rejeu et idempotence : si déjà soumis, renvoie le score acquis sans modification
      if (session.status === 'submitted') {
        return {
          sessionId: session.sessionId,
          alreadySubmitted: true,
          total: session.totalQuestions,
          score: session.score,
          percentage: session.percentage,
          passed: session.passed,
          submittedAt: session.submittedAt,
          status: 'submitted'
        };
      }

      // Vérification d'expiration de session (tolérance réseau de 30 secondes)
      const now = Date.now();
      if (now > session.expiresAt + 30000) {
        await db.updateExamSession(sessionId, { status: 'expired' });
        return reply.code(400).send({ error: "Session d'examen expirée : le délai imparti est dépassé." });
      }

      if (!Array.isArray(answers)) {
        return reply.code(400).send({ error: 'Le champ answers doit être un tableau' });
      }

      const questions = resolveQuestions(session.courseId, session.chapter);
      if (!questions) {
        return reply.code(500).send({ error: 'Erreur interne de chargement du référentiel' });
      }

      const total = questions.length;
      const graded = gradeAnswers(answers, questions, {
        // En session d'examen sommatif, aucune explication n'est divulguée
        revealExplanation: () => null
      });
      if (graded.error) return reply.code(400).send({ error: graded.error });
      const { score, results } = graded;

      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      const passed = percentage >= 70;

      // Verrouillage définitif de la session côté serveur via db.js
      const updated = await db.updateExamSession(sessionId, {
        status: 'submitted',
        submittedAt: now,
        score,
        percentage,
        passed,
        answers
      });

      if (updated && updated.alreadySubmitted) {
        return {
          sessionId: updated.sessionId,
          alreadySubmitted: true,
          total: updated.totalQuestions,
          score: updated.score,
          percentage: updated.percentage,
          passed: updated.passed,
          submittedAt: updated.submittedAt,
          status: 'submitted'
        };
      }

      return {
        sessionId: session.sessionId,
        total,
        score,
        percentage,
        passed,
        submittedAt: now,
        status: 'submitted',
        results
      };
    }

    // CAS B : Soumission sans sessionId
    if (!courseId || typeof courseId !== 'string') {
      return reply.code(400).send({ error: 'Identifiant de cours invalide ou manquant' });
    }
    if (chapter == null) {
      return reply.code(400).send({ error: 'Numéro de chapitre invalide ou manquant' });
    }

    // RÈGLE DE SÉCURITÉ MAJEURE :
    // Un examen sommatif (chapter === 'exam', 'simulateur', 0) NE PEUT PAS être soumis
    // sans session, même si le client prétend envoyer mode: 'practice' !
    if (isExamChapter(chapter)) {
      return reply.code(403).send({
        error: "Évaluation sommative : une session d'examen active est obligatoire pour soumettre cette épreuve."
      });
    }

    const access = await requireCourseAccess(req, reply, { courseId, chapter });
    if (!access) return;

    if (!Array.isArray(answers)) {
      return reply.code(400).send({ error: 'Le champ answers doit être un tableau' });
    }

    const questions = resolveQuestions(courseId, chapter);
    if (!questions) {
      return reply.code(404).send({ error: 'Évaluation ou questions non trouvées' });
    }

    const total = questions.length;
    const isExam = mode === 'exam';
    const graded = gradeAnswers(answers, questions, {
      revealExplanation: (q, isCorrect) => ((!isExam || isCorrect) ? (q.exp || q.explanation || null) : null)
    });
    if (graded.error) return reply.code(400).send({ error: graded.error });
    const { score, results } = graded;

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    return {
      total,
      score,
      percentage,
      passed: percentage >= 70,
      mode: isExam ? 'exam' : 'practice',
      results
    };
  };

  fastify.post('/submit', submitHandler);
  fastify.post('/exam/submit', submitHandler);

  // ==========================================================================
  // 4. Consultation d'état de session
  // ==========================================================================
  const getSessionHandler = async (req, reply) => {
    const { sessionId } = req.params || {};
    let session = await db.getExamSession(sessionId);
    if (!session) {
      return reply.code(404).send({ error: "Session introuvable" });
    }

    const callerKey = await getClientUserKey(req);
    if (session.userKey && session.userKey !== callerKey) {
      return reply.code(403).send({ error: "Accès refusé : cette session appartient à un autre utilisateur." });
    }

    const now = Date.now();
    const isExpired = session.status === 'in_progress' && (now > session.expiresAt + 30000);
    if (isExpired) {
      session = await db.updateExamSession(sessionId, { status: 'expired' });
    }

    return {
      sessionId: session.sessionId,
      courseId: session.courseId,
      chapter: session.chapter,
      status: session.status,
      startedAt: session.startedAt,
      expiresAt: session.expiresAt,
      remainingSeconds: Math.max(0, Math.floor((session.expiresAt - now) / 1000)),
      totalQuestions: session.totalQuestions,
      submittedAt: session.submittedAt,
      score: session.score,
      percentage: session.percentage,
      passed: session.passed
    };
  };

  fastify.get('/session/:sessionId', getSessionHandler);
  fastify.get('/exam/session/:sessionId', getSessionHandler);

  // ==========================================================================
  // 5. Consultation de la correction après clôture définitive
  // ==========================================================================
  fastify.get('/exam/review/:sessionId', async (req, reply) => {
    const user = await requireActiveUser(req, reply);
    if (!user) return;

    const { sessionId } = req.params || {};
    const session = await db.getExamSession(sessionId);
    if (!session) {
      return reply.code(404).send({ error: "Session introuvable" });
    }
    if (session.userKey !== `user:${user.userId}`) {
      return reply.code(403).send({ error: "Accès refusé : cette session appartient à un autre utilisateur." });
    }
    if (session.status !== 'submitted' || !session.submittedAt) {
      return reply.code(403).send({
        error: "Examen non clôturé : la consultation de la correction est interdite avant soumission définitive."
      });
    }

    const questions = resolveQuestions(session.courseId, session.chapter);
    if (!questions) {
      return reply.code(500).send({ error: "Impossible de charger les questions" });
    }

    const review = (session.answers || []).map(ans => {
      const qIdx = Number(ans.questionIndex != null ? ans.questionIndex : ans.index);
      const q = questions[qIdx];
      if (!q) return null;
      const correctIdx = typeof q.correct === 'number' ? q.correct : q.answer;
      return {
        questionIndex: qIdx,
        stem: q.stem || q.q,
        userChoice: ans.selectedOption != null ? ans.selectedOption : ans.selected,
        correctChoice: correctIdx,
        isCorrect: (ans.selectedOption != null ? ans.selectedOption : ans.selected) === correctIdx,
        explanation: q.exp || q.explanation || null
      };
    }).filter(Boolean);

    return {
      sessionId: session.sessionId,
      score: session.score,
      total: session.totalQuestions,
      percentage: session.percentage,
      review
    };
  });
}

module.exports = qcmRoutes;

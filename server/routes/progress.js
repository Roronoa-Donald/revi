/**
 * server/routes/progress.js
 *
 * Persistance et synchronisation de la progression étudiant (Lot 3A) :
 * - GET /api/progress (?course=...)
 * - POST /api/progress/chapter
 * - POST /api/progress/flashcard
 * - POST /api/progress/sync
 */
'use strict';

const db = require('../db');
const { COURSES } = require('../courses');
const courseConfig = require('../exercises/course-config');
const exerciseCatalogue = require('../exercises');
const MAX_SYNC_ITEMS = 500;
const MAX_EXAM_KEY_LENGTH = 64;
// SEC-001 : la progression exige un compte ACTIF (session non révoquée, compte non désactivé),
// vérifié en base, et non plus un simple JWT valide.
const { requireActiveUser } = require('../utils/auth');

const VALID_RATINGS = new Set(['again', 'hard', 'good', 'easy']);

/** Cours connu du registre ; les modules sans chapitres (epreuves, preparation-web) n'ont pas de progression de chapitre. */
function isKnownCourse(courseId) {
  return typeof courseId === 'string' && Object.prototype.hasOwnProperty.call(COURSES, courseId);
}

/** Nombre de chapitres d'un cours (catalogue), 0 si le cours n'en a pas. */
function chapterCount(courseId) {
  const cfg = Object.prototype.hasOwnProperty.call(courseConfig, courseId) ? courseConfig[courseId] : null;
  return cfg && Number.isInteger(cfg.chapters) ? cfg.chapters : 0;
}

function isValidChapter(courseId, chapterNum) {
  return isKnownCourse(courseId) && Number.isInteger(chapterNum) && chapterNum >= 1 && chapterNum <= chapterCount(courseId);
}

function resolveUserId(user) {
  if (!user) return null;
  return user.userId != null ? user.userId : user.id;
}

async function progressRoutes(fastify) {
  // ==========================================================================
  // 1. Résumé de progression (portail global ou filtré par cours)
  // ==========================================================================
  fastify.get('/progress', async (request, reply) => {
    const user = await requireActiveUser(request, reply);
    if (!user) return;

    const userId = resolveUserId(user);
    const courseId = request.query && typeof request.query.course === 'string' && request.query.course.trim()
      ? request.query.course.trim()
      : null;

    if (courseId && !isKnownCourse(courseId)) {
      return reply.code(400).send({ error: 'Cours inconnu.' });
    }

    const summary = await db.getUserProgressSummary(userId, courseId);
    return reply.send(summary);
  });

  // ==========================================================================
  // 2. Mise à jour de la maîtrise d'un chapitre
  // ==========================================================================
  fastify.post('/progress/chapter', async (request, reply) => {
    const user = await requireActiveUser(request, reply);
    if (!user) return;

    const userId = resolveUserId(user);
    const body = request.body || {};
    const courseId = typeof body.courseId === 'string' ? body.courseId.trim() : '';
    const chapterNum = Number(body.chapterNum);
    const masteryChecked = body.masteryChecked !== undefined ? Boolean(body.masteryChecked) : true;

    if (!courseId) {
      return reply.code(400).send({ error: 'Identifiant de cours (courseId) requis.' });
    }
    if (!isKnownCourse(courseId)) {
      return reply.code(400).send({ error: 'Cours inconnu (courseId).' });
    }
    if (!isValidChapter(courseId, chapterNum)) {
      return reply.code(400).send({ error: 'Numéro de chapitre (chapterNum) invalide pour ce cours.' });
    }
    if (exerciseCatalogue.isComplementChapter(courseId, chapterNum)) {
      return reply.send({ ok: true, ignored: true, reason: 'complement', chapter: null });
    }

    const chapter = await db.upsertChapterProgress(userId, courseId, chapterNum, masteryChecked);
    return reply.send({ ok: true, chapter });
  });

  // ==========================================================================
  // 3. Révision d'une flashcard Leitner (1j / 3j / 7j)
  // ==========================================================================
  fastify.post('/progress/flashcard', async (request, reply) => {
    const user = await requireActiveUser(request, reply);
    if (!user) return;

    const userId = resolveUserId(user);
    const body = request.body || {};
    const courseId = typeof body.courseId === 'string' ? body.courseId.trim() : '';
    const cardHash = typeof body.cardHash === 'string' ? body.cardHash.trim() : '';
    const rating = typeof body.rating === 'string' ? body.rating.trim().toLowerCase() : 'good';

    if (!courseId) {
      return reply.code(400).send({ error: 'Identifiant de cours (courseId) requis.' });
    }
    if (!isKnownCourse(courseId)) {
      return reply.code(400).send({ error: 'Cours inconnu (courseId).' });
    }
    if (!cardHash || cardHash.length > 128) {
      return reply.code(400).send({ error: 'Identifiant de carte (cardHash) requis.' });
    }
    if (!VALID_RATINGS.has(rating)) {
      return reply.code(400).send({ error: 'Évaluation (rating) invalide : again, hard, good ou easy attendu.' });
    }

    const flashcard = await db.upsertFlashcardLeitner(userId, courseId, cardHash, { rating });
    return reply.send({ ok: true, flashcard });
  });

  // ==========================================================================
  // 4. Synchronisation initiale d'un paquet localStorage à la connexion
  // ==========================================================================
  fastify.post('/progress/sync', async (request, reply) => {
    const user = await requireActiveUser(request, reply);
    if (!user) return;

    const userId = resolveUserId(user);
    const body = request.body || {};
    let syncedChapters = 0;
    let syncedExercises = 0;
    let syncedFlashcards = 0;
    let ignoredExams = 0;

    // A) Chapitres (tableau ou dictionnaire par cours)
    const rawChapters = body.chapters;
    if (Array.isArray(rawChapters)) {
      for (const item of rawChapters) {
        if (!item || typeof item !== 'object') continue;
        const courseId = String(item.courseId || item.course || '').trim();
        const chapterNum = Number(item.chapterNum != null ? item.chapterNum : item.chapter);
        const masteryChecked = item.masteryChecked !== undefined
          ? Boolean(item.masteryChecked)
          : Boolean(item.done !== undefined ? item.done : true);
        if (isValidChapter(courseId, chapterNum) && !exerciseCatalogue.isComplementChapter(courseId, chapterNum)) {
          await db.upsertChapterProgress(userId, courseId, chapterNum, masteryChecked);
          syncedChapters += 1;
        }
      }
    } else if (rawChapters && typeof rawChapters === 'object') {
      for (const [courseId, courseMap] of Object.entries(rawChapters)) {
        if (!courseMap || typeof courseMap !== 'object') continue;
        for (const [chKey, chVal] of Object.entries(courseMap)) {
          const numMatch = String(chKey).match(/(\d+)/);
          const chapterNum = numMatch ? parseInt(numMatch[1], 10) : NaN;
          const done = typeof chVal === 'object' && chVal !== null ? Boolean(chVal.done) : Boolean(chVal);
          if (isValidChapter(courseId, chapterNum) && !exerciseCatalogue.isComplementChapter(courseId, chapterNum) && done) {
            await db.upsertChapterProgress(userId, courseId, chapterNum, true);
            syncedChapters += 1;
          }
        }
      }
    }

    // B) Essais d'exercices : seul le brouillon lastCode peut provenir du client.
    //    solved, bestPassed, attemptsCount et solutionRevealed sont strictement contrôlés
    //    par le serveur (/api/exercise/submit et /api/exercise/reveal).
    //    Les exercices des chapitres compléments hors programme sont exclus de la maîtrise.
    const rawExercises = body.exercises || body.attempts;
    if (Array.isArray(rawExercises)) {
      for (const item of rawExercises.slice(0, MAX_SYNC_ITEMS)) {
        if (!item || typeof item !== 'object') continue;
        const exerciseId = String(item.exerciseId || item.id || '').trim();
        const exObj = exerciseId ? exerciseCatalogue.getExercise(exerciseId) : null;
        if (!exObj || exerciseCatalogue.isComplementExercise(exObj)) continue;
        const draftCode = item.lastCode !== undefined ? item.lastCode : item.last_code;
        await db.upsertExerciseAttempt(userId, exerciseId, {
          incrementAttempts: false,
          attemptsCount: 0,
          solved: false,
          bestPassed: 0,
          totalTests: 0,
          lastCode: draftCode,
          solutionRevealed: false
        });
        syncedExercises += 1;
      }
    } else if (rawExercises && typeof rawExercises === 'object') {
      for (const [exerciseId, item] of Object.entries(rawExercises).slice(0, MAX_SYNC_ITEMS)) {
        const exObj = exerciseId ? exerciseCatalogue.getExercise(exerciseId) : null;
        if (!exObj || !item || typeof item !== 'object' || exerciseCatalogue.isComplementExercise(exObj)) continue;
        const draftCode = item.lastCode !== undefined ? item.lastCode : item.last_code;
        await db.upsertExerciseAttempt(userId, exerciseId, {
          incrementAttempts: false,
          attemptsCount: 0,
          solved: false,
          bestPassed: 0,
          totalTests: 0,
          lastCode: draftCode,
          solutionRevealed: false
        });
        syncedExercises += 1;
      }
    }

    // C) Cartes Leitner (tableau ou dictionnaire)
    const rawFlashcards = body.flashcards || body.leitner;
    if (Array.isArray(rawFlashcards)) {
      for (const item of rawFlashcards) {
        if (!item || typeof item !== 'object') continue;
        const courseId = String(item.courseId || item.course || '').trim();
        const cardHash = String(item.cardHash || item.card_hash || '').trim();
        if (!isKnownCourse(courseId) || !cardHash || cardHash.length > 128) continue;
        // SEC-001 : `box` et `nextReviewAt` fournis par le client sont ignorés ; la boîte est calculée par le serveur.
        const rating = item.rating && VALID_RATINGS.has(String(item.rating).toLowerCase())
          ? String(item.rating).toLowerCase()
          : null;
        if (!rating) continue;
        await db.upsertFlashcardLeitner(userId, courseId, cardHash, { rating });
        syncedFlashcards += 1;
      }
    } else if (rawFlashcards && typeof rawFlashcards === 'object') {
      for (const [courseId, cardsMap] of Object.entries(rawFlashcards)) {
        if (!cardsMap || typeof cardsMap !== 'object') continue;
        for (const [cardHash, item] of Object.entries(cardsMap)) {
          if (!isKnownCourse(courseId) || !cardHash || cardHash.length > 128 || !item || typeof item !== 'object') continue;
          const rating = item.rating && VALID_RATINGS.has(String(item.rating).toLowerCase())
            ? String(item.rating).toLowerCase()
            : null;
          if (!rating) continue;
          await db.upsertFlashcardLeitner(userId, courseId, cardHash, { rating });
          syncedFlashcards += 1;
        }
      }
    }

    // D) Examens déclarés par le client : IGNORÉS (D1). Un score envoyé par le navigateur est invérifiable ;
    //    seules les sessions serveur (qcm_exam_sessions, /api/qcm) font foi pour toute réussite, attestation ou classement.
    //    Aucune écriture : on ne fait que compter ce qui a été ignoré pour que le client le sache.
    const rawExams = body.exams;
    if (Array.isArray(rawExams)) ignoredExams = rawExams.length;
    else if (rawExams && typeof rawExams === 'object') ignoredExams = Object.keys(rawExams).length;

    const progress = await db.getUserProgressSummary(userId);
    return reply.send({
      ok: true,
      synced: {
        chapters: syncedChapters,
        exercises: syncedExercises,
        flashcards: syncedFlashcards,
        exams: 0
      },
      ignored: { exams: ignoredExams },
      progress
    });
  });
}

module.exports = progressRoutes;

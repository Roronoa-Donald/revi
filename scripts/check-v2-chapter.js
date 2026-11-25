#!/usr/bin/env node
'use strict';

/**
 * Contrôleur mécanique générique d'un chapitre V2 (prêt pour b3-linux et la suite de la Vague 2/3) :
 *   1. Contrat de chapitre V2 (before/prereqs, 3..5 objectifs, blocks, memo, qcm, flashcards)
 *   2. Porte G8 QCM + amorces de QCM distinctes (`check-qcm-quality.js --check-openings`)
 *   3. Exemple résolu distinct des exercices (aucun nom propre ni nombre partagé)
 *   4. Fuites anti-triche (`check-test-leaks.js` = 0 HIGH)
 *   5. Exercices analyse conformes (fermés/numériques ou saisie courte ≤ 3 mots avec variantes)
 *   6. Linter « le cours dicte l'exercice » (`lint-course-dictates-exercise.js --strict`)
 *   7. Scan d'émojis (0 émoji)
 *
 * Usage :
 *   node scripts/check-v2-chapter.js <cours> <numéro|all>
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');
const { checkV2ChapterQuality } = require('./lib/v2-quality-checks');

const ROOT = path.resolve(__dirname, '..');
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

function checkChapter(course, n) {
  const errors = [];
  const dir = path.join(ROOT, 'server', 'content', course);
  const chapPath = path.join(dir, `chapitre${n}.js`);
  const exPath = path.join(dir, `chapitre${n}-exercices.js`);
  const notionsPath = path.join(dir, 'notions.json');

  if (!fs.existsSync(chapPath)) {
    console.error(`[FAIL] ${chapPath} introuvable`);
    return 1;
  }

  const rawChap = fs.readFileSync(chapPath, 'utf8');
  const rawEx = fs.existsSync(exPath) ? fs.readFileSync(exPath, 'utf8') : '';
  if (EMOJI_RE.test(rawChap)) errors.push(`Émoji détecté dans chapitre${n}.js`);
  if (EMOJI_RE.test(rawEx)) errors.push(`Émoji détecté dans chapitre${n}-exercices.js`);

  const ch = require(chapPath);
  const exs = fs.existsSync(exPath) ? require(exPath) : (Array.isArray(ch.exercises) ? ch.exercises : []);
  const notions = fs.existsSync(notionsPath) ? JSON.parse(fs.readFileSync(notionsPath, 'utf8')) : { notions: [] };
  const notionMap = new Map((notions.notions || []).map((x) => [x.id, x]));

  // 1. Contrat V2
  if (ch.template !== 2) errors.push('template !== 2');
  if (!ch.before || !ch.before.why) errors.push('before.why manquant');
  for (const pr of (ch.before && ch.before.prereqs) || []) {
    if (!pr.notion) continue;
    const nt = notionMap.get(pr.notion);
    if (!nt) errors.push(`Prérequis inconnu dans notions.json : ${pr.notion}`);
    else if (n > 1 && nt.chapter >= n) errors.push(`Prérequis ${pr.notion} enseigné au Ch.${nt.chapter} (>= ${n})`);
    else if (n === 1 && nt.chapter > 1) errors.push(`Prérequis ${pr.notion} enseigné au Ch.${nt.chapter} (> 1)`);
  }
  if (!Array.isArray(ch.objectives) || ch.objectives.length < 3 || ch.objectives.length > 5) {
    errors.push(`objectifs hors [3..5] : ${(ch.objectives || []).length}`);
  } else {
    ch.objectives.forEach((o, i) => {
      if (!Array.isArray(o.covers) || !o.covers.length) errors.push(`objectif #${i + 1} sans covers`);
    });
  }
  if (!Array.isArray(ch.blocks) || !ch.blocks.length) errors.push('blocks vide');
  for (const b of ch.blocks || []) {
    if (!b.explanation) errors.push(`bloc « ${b.title} » sans explanation`);
    if (!b.analogy) errors.push(`bloc « ${b.title} » sans analogy`);
    if (!b.worked || !Array.isArray(b.worked.steps) || !b.worked.steps.length) errors.push(`bloc « ${b.title} » sans worked.steps`);
    if (!b.pitfall || !b.pitfall.symptom || !b.pitfall.correction) errors.push(`bloc « ${b.title} » sans pitfall complet`);
    if (!b.mnemonic) errors.push(`bloc « ${b.title} » sans mnemonic`);
  }

  // 2. QCM G8 + amorces distinctes
  const qcmList = ch.qcm || ch.questions || [];
  if (!Array.isArray(qcmList) || qcmList.length < 10) {
    errors.push(`QCM < 10 : ${(qcmList || []).length}`);
  } else {
    const tmpQcm = path.join(os.tmpdir(), `${course}-ch${n}-qcm.json`);
    fs.writeFileSync(tmpQcm, JSON.stringify({ questions: qcmList }));
    const args = [path.join(ROOT, 'scripts', 'check-qcm-quality.js'), tmpQcm, '--check-openings'];
    if (fs.existsSync(notionsPath)) args.push('--registry', notionsPath, '--chapter', String(n));
    const qr = spawnSync(process.execPath, args, { encoding: 'utf8' });
    fs.rmSync(tmpQcm, { force: true });
    if (qr.status !== 0) {
      errors.push(`check-qcm-quality.js --check-openings Ch.${n} échoué :\n${qr.stdout}${qr.stderr}`);
    }
  }

  // 3. Quatre contrôles qualité V2 (exemple distinct, amorces QCM, 0 fuite HIGH, analyse conforme)
  const v2q = checkV2ChapterQuality(ch, exs);
  for (const e of v2q.errors) errors.push(e);

  if (errors.length) {
    console.error(`[FAIL] ${course} Ch.${n} (${errors.length} erreur(s)) :`);
    for (const e of errors) console.error('  -', e);
    return 1;
  }

  console.log(`[OK] ${course} Ch.${n} : ${ch.blocks.length} blocs, ${qcmList.length} QCM (G8+amorces), ${exs.length} exercices (exemple distinct, 0 fuite HIGH, analyse conforme, 0 émoji)`);
  return 0;
}

function main() {
  const argv = process.argv.slice(2);
  const keepGoing = argv.includes('--all-errors');
  const pos = argv.filter((a) => !a.startsWith('--'));
  const course = pos[0];
  const arg = pos[1];
  if (!course || !arg) {
    console.error('Usage : node scripts/check-v2-chapter.js <cours> <numéro|all> [--all-errors]');
    process.exit(2);
  }
  const dir = path.join(ROOT, 'server', 'content', course);
  if (!fs.existsSync(dir)) {
    console.error(`Cours introuvable : ${dir}`);
    process.exit(2);
  }
  const chapters = arg === 'all'
    ? fs.readdirSync(dir)
      .filter((f) => /^chapitre(\d+)\.js$/.test(f))
      .map((f) => Number(f.match(/\d+/)[0]))
      .sort((a, b) => a - b)
    : [Number(arg)];

  let failed = 0;
  for (const n of chapters) {
    const code = checkChapter(course, n);
    if (code !== 0) {
      failed++;
      if (!keepGoing) process.exit(code);
    }
  }

  // Linter « le cours dicte l'exercice » en mode --strict --v2-checks
  const lintArgs = [
    path.join(ROOT, 'scripts', 'lint-course-dictates-exercise.js'),
    '--course', course,
    '--strict',
    '--v2-checks'
  ];
  if (arg !== 'all' && chapters.length === 1) {
    lintArgs.push('--chapter', String(chapters[0]));
  }
  const lr = spawnSync(process.execPath, lintArgs, { encoding: 'utf8' });
  if (lr.status !== 0) {
    console.error(`[FAIL] lint-course-dictates-exercise.js --course ${course} --strict --v2-checks :\n${lr.stdout}${lr.stderr}`);
    failed++;
  }
  if (failed > 0) process.exit(1);
}

if (require.main === module) {
  main();
}

module.exports = { checkChapter };

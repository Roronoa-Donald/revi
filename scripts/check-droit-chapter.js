#!/usr/bin/env node
'use strict';

/**
 * Contrôle mécanique d'un chapitre V2 de `b1-droit` :
 *   1. Contrat de chapitre V2 (before/prereqs, 3..5 objectives, blocks avec analogie/exemple/piège/mnémonique/practice, memo, qcm, flashcards, mastery)
 *   2. Porte G8 QCM (4 options, >= 10 questions, réfutations >= 15 car., biais de longueur/position <= 40 %, aucun terme futur)
 *   3. Contrat d'exercices A.5, 100 % `language: 'analyse'` (zéro éditeur de code), exécution réelle de `runAnalyse` sur solutions et starters
 *   4. Aucune mention parasite de Bash/Python/RGPD/CNIL/Cour de cassation/art. 1217/L. 113-9 (droit togolais strict)
 *   5. Scan d'émojis (0 émoji)
 *
 * Usage :
 *   node scripts/check-droit-chapter.js <1..6|all>
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const localRunner = require('../server/services/execution/local-runner');
const { matchOutputs } = require('../server/exercises/runner');

const ROOT = path.resolve(__dirname, '..');
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
const FORBIDDEN_RE = [
  { re: /\bBash\b|\bscripté\b|\b#!\/bin\/bash\b|\bread\s+-r\b/i, label: 'mention Bash / script' },
  { re: /\bRGPD\b|\bCNIL\b|\bCour de cassation\b|\bChronopost\b|\bFaurecia\b|\bL\.\s*113-9\b|\b1217\b/i, label: 'contamination droit français post-2016 / RGPD' }
];

async function checkChapter(n) {
  const chPath = path.join(ROOT, `server/content/b1-droit/chapitre${n}.js`);
  const exPath = path.join(ROOT, `server/content/b1-droit/chapitre${n}-exercices.js`);
  const notionsPath = path.join(ROOT, 'server/content/b1-droit/notions.json');
  const errors = [];

  for (const p of [chPath, exPath, notionsPath]) {
    if (!fs.existsSync(p)) {
      console.error(`[FAIL] fichier manquant : ${p}`);
      return 1;
    }
  }

  // 0. Scan émojis + mentions interdites
  for (const p of [chPath, exPath]) {
    const raw = fs.readFileSync(p, 'utf8');
    if (EMOJI_RE.test(raw)) errors.push(`Émoji détecté dans ${path.relative(ROOT, p)}`);
    for (const f of FORBIDDEN_RE) {
      if (f.re.test(raw)) errors.push(`${f.label} détecté(e) dans ${path.relative(ROOT, p)}`);
    }
  }

  delete require.cache[require.resolve(chPath)];
  delete require.cache[require.resolve(exPath)];
  const ch = require(chPath);
  const exs = require(exPath);
  const notions = JSON.parse(fs.readFileSync(notionsPath, 'utf8'));
  const notionMap = new Map(notions.notions.map(x => [x.id, x]));

  // 1. Contrat V2
  if (ch.template !== 2) errors.push('template !== 2');
  if (ch.n !== n) errors.push(`ch.n=${ch.n} != ${n}`);
  if (!ch.before || !Array.isArray(ch.before.prereqs) || !ch.before.why) errors.push('before incomplet');
  if (!Array.isArray(ch.objectives) || ch.objectives.length < 3 || ch.objectives.length > 5) {
    errors.push(`objectives doit contenir 3..5 items (${(ch.objectives || []).length})`);
  }
  if (!Array.isArray(ch.blocks) || ch.blocks.length < 3) errors.push('blocks insuffisant (< 3)');

  const explainedSoFar = new Set();
  const exById = new Map(exs.map(e => [e.id, e]));
  for (const b of ch.blocks || []) {
    for (const nid of b.notions || []) {
      const nt = notionMap.get(nid);
      if (!nt) errors.push(`bloc « ${b.title} » : notion absente de notions.json : ${nid}`);
      else if (nt.chapter > n) errors.push(`bloc « ${b.title} » : notion future ${nid} (Ch.${nt.chapter})`);
      explainedSoFar.add(nid);
    }
    if (!b.explanation) errors.push(`bloc « ${b.title} » sans explanation`);
    if (!b.analogy) errors.push(`bloc « ${b.title} » sans analogy`);
    if (!b.worked || !Array.isArray(b.worked.steps) || !b.worked.steps.length) {
      errors.push(`bloc « ${b.title} » sans worked.steps`);
    }
    if (!b.pitfall || !b.pitfall.symptom || !b.pitfall.correction) {
      errors.push(`bloc « ${b.title} » sans pitfall complet`);
    }
    if (!b.mnemonic) errors.push(`bloc « ${b.title} » sans mnemonic`);
    for (const exId of b.practice || []) {
      const ex = exById.get(exId);
      if (!ex) errors.push(`bloc « ${b.title} » pointe vers un exercice inexistant : ${exId}`);
      else {
        for (const nid of (ex.contract && ex.contract.notions) || []) {
          const nt = notionMap.get(nid);
          if (nt && nt.chapter === n && !explainedSoFar.has(nid)) {
            errors.push(`bloc « ${b.title} » référence ${exId} qui demande ${nid} avant son bloc`);
          }
        }
      }
    }
  }

  // 2. QCM G8 via check-qcm-quality.js
  if (!Array.isArray(ch.qcm) || ch.qcm.length < 10) {
    errors.push(`QCM < 10 : ${(ch.qcm || []).length}`);
  } else {
    const tmpQcm = path.join(require('os').tmpdir(), `b1-droit-ch${n}-qcm.json`);
    fs.writeFileSync(tmpQcm, JSON.stringify({ questions: ch.qcm }));
    const qr = spawnSync('node', [
      path.join(ROOT, 'scripts/check-qcm-quality.js'),
      tmpQcm,
      '--registry', notionsPath,
      '--chapter', String(n)
    ], { encoding: 'utf8' });
    fs.unlinkSync(tmpQcm);
    if (qr.status !== 0) {
      errors.push(`check-qcm-quality.js Ch.${n} échoué :\n${qr.stdout}\n${qr.stderr}`);
    }
  }

  // 3. Exercices : 100 % analyse, runAnalyse sur solutions et rejet starters
  if (exs.length < 6) errors.push(`moins de 6 exercices (${exs.length})`);
  for (const ex of exs) {
    if (ex.language !== 'analyse') errors.push(`${ex.id} : language doit être 'analyse' (trouvé ${ex.language})`);
    if (!ex.contract) errors.push(`${ex.id} : contrat A.5 manquant`);
    for (const nid of (ex.contract && ex.contract.notions) || []) {
      const nt = notionMap.get(nid);
      if (!nt) errors.push(`${ex.id} : notion absente de notions.json : ${nid}`);
      else if (nt.chapter > n) errors.push(`${ex.id} : notion future ${nid} (Ch.${nt.chapter})`);
    }
    if (!Array.isArray(ex.hints) || ex.hints.length < 2) errors.push(`${ex.id} : au moins 2 indices requis`);

    for (const t of ex.tests || []) {
      const sol = await localRunner.runAnalyse(ex.solution, t.stdin);
      if (!sol.ok || !matchOutputs(sol.data.stdout, t.expected, t, ex)) {
        errors.push(`[Solution] ${ex.id} (${t.label}) échoué : got=${JSON.stringify(sol.data && sol.data.stdout)}, exp=${JSON.stringify(t.expected)}`);
      }
    }
    let starterAllPass = true;
    for (const t of ex.tests || []) {
      const st = await localRunner.runAnalyse(ex.starter, t.stdin);
      if (!st.ok || !matchOutputs(st.data.stdout, t.expected, t, ex)) {
        starterAllPass = false;
        break;
      }
    }
    if (starterAllPass && (ex.tests || []).length > 0) {
      errors.push(`[Starter] ${ex.id} : le starter passe tous les tests cachés !`);
    }
  }

  // 4. Objectifs pointent des items existants
  const qIds = new Set((ch.qcm || []).map(q => q.id));
  for (const o of ch.objectives || []) {
    for (const c of o.covers || []) {
      if (!qIds.has(c) && !exById.has(c)) {
        errors.push(`Objectif référence un item inexistant : ${c}`);
      }
    }
  }

  if (errors.length) {
    console.error(`[FAIL] b1-droit Ch.${n} (${errors.length} erreur(s)) :`);
    for (const e of errors) console.error('  - ' + e);
    return 1;
  }
  console.log(`[OK] b1-droit Ch.${n} : ${ch.blocks.length} blocs, ${ch.qcm.length} QCM, ${exs.length} exercices (100% analyse, solutions OK, starters rejetés, 0 émoji, 0 contamination)`);
  return 0;
}

(async () => {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: node scripts/check-droit-chapter.js <1..6|all>');
    process.exit(1);
  }
  const chapters = arg === 'all' ? [1, 2, 3, 4, 5, 6] : [Number(arg)];
  let code = 0;
  for (const n of chapters) {
    const r = await checkChapter(n);
    if (r !== 0) code = 1;
  }
  process.exit(code);
})();

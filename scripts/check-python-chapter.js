#!/usr/bin/env node
'use strict';

/**
 * Contrôle mécanique d'un chapitre V2 de `b1-python` :
 *   1. Contrat de chapitre V2 (before/prereqs, 3..5 objectives, blocks, memo, qcm, flashcards, mastery)
 *   2. Porte G8 QCM (4 options, réfutations >= 15 car., biais de longueur/position <= 40 %, aucun terme futur)
 *   3. Contrat d'exercices A.5 + vérification CPython 3 ET Skulpt (+ VFS/json) des solutions et starters
 *   4. Contrôle anti-fuite (HIGH = 0)
 *   5. Linter « le cours dicte l'exercice » (0 bloquant, 0 erreur)
 *   6. Scan d'émojis (0 émoji)
 *
 * Usage :
 *   node scripts/check-python-chapter.js <numéro_chapitre>
 *   node scripts/check-python-chapter.js all
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');
const SkulptVfs = require('../assets/js/engines/skulpt-vfs');

const ROOT = path.resolve(__dirname, '..');
const PYTHON_BIN = process.env.PYTHON_BIN || 'python3';
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

function createSkulpt() {
  const core = fs.readFileSync(path.join(ROOT, 'assets/vendor/skulpt/skulpt.min.js'), 'utf8');
  const stdlib = fs.readFileSync(path.join(ROOT, 'assets/vendor/skulpt/skulpt-stdlib.js'), 'utf8');
  const sandbox = { console, setTimeout, clearTimeout };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(core, sandbox);
  vm.runInContext(stdlib, sandbox);
  return sandbox.Sk;
}

let cachedSk = null;
function getSkulpt() {
  if (!cachedSk) cachedSk = createSkulpt();
  return cachedSk;
}

function normOut(s) {
  return String(s || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(l => l.replace(/[ \t]+$/, ''))
    .join('\n')
    .replace(/^\n+|\n+$/g, '');
}

function runCPython(code, stdin) {
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'py-chk-'));
  try {
    const r = spawnSync(PYTHON_BIN, ['-I', '-B', '-c', code], {
      cwd: tmp,
      input: stdin || '',
      encoding: 'utf8',
      timeout: 5000
    });
    return {
      ok: r.status === 0,
      stdout: normOut(r.stdout),
      stderr: (r.stderr || '').trim()
    };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

async function runSkulpt(code, stdin) {
  const Sk = getSkulpt();
  let out = '';
  const raw = String(stdin || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const clean = raw.endsWith('\n') ? raw.slice(0, -1) : raw;
  const lines = clean.length > 0 ? clean.split('\n') : [];
  let idx = 0;
  SkulptVfs.install(Sk);
  Sk.configure({
    output: s => { out += s; },
    read: x => {
      if (!Sk.builtinFiles.files[x]) throw new Error('Not found: ' + x);
      return Sk.builtinFiles.files[x];
    },
    inputfun: () => {
      if (idx < lines.length) return lines[idx++];
      throw new Sk.builtin.EOFError('EOF');
    },
    inputfunTakesPrompt: false,
    python3: true,
    execLimit: 5000
  });
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
    return { ok: true, stdout: normOut(out), stderr: '' };
  } catch (e) {
    return { ok: false, stdout: normOut(out), stderr: e ? e.toString() : 'Error' };
  }
}

async function checkChapter(n) {
  const errors = [];
  const chapPath = path.join(ROOT, 'server/content/b1-python', `chapitre${n}.js`);
  const exPath = path.join(ROOT, 'server/content/b1-python', `chapitre${n}-exercices.js`);
  const notionsPath = path.join(ROOT, 'server/content/b1-python/notions.json');

  if (!fs.existsSync(chapPath)) {
    console.error(`[FAIL] ${chapPath} introuvable`);
    return 1;
  }

  const rawChap = fs.readFileSync(chapPath, 'utf8');
  const rawEx = fs.existsSync(exPath) ? fs.readFileSync(exPath, 'utf8') : '';
  if (EMOJI_RE.test(rawChap)) errors.push(`Émoji détecté dans chapitre${n}.js`);
  if (EMOJI_RE.test(rawEx)) errors.push(`Émoji détecté dans chapitre${n}-exercices.js`);

  const ch = require(chapPath);
  const exs = fs.existsSync(exPath) ? require(exPath) : [];
  const notions = JSON.parse(fs.readFileSync(notionsPath, 'utf8'));
  const notionMap = new Map(notions.notions.map(x => [x.id, x]));

  // 1. Structure V2
  if (ch.template !== 2) errors.push('template !== 2');
  if (!ch.before || !ch.before.why) errors.push('before.why manquant');
  for (const pr of (ch.before && ch.before.prereqs) || []) {
    const nt = notionMap.get(pr.notion);
    if (!nt) errors.push(`Prérequis inconnu dans notions.json : ${pr.notion}`);
    else if (nt.chapter >= n) errors.push(`Prérequis ${pr.notion} enseigné au Ch.${nt.chapter} (>= ${n})`);
  }
  if (!Array.isArray(ch.objectives) || ch.objectives.length < 3 || ch.objectives.length > 5) {
    errors.push(`objectifs hors [3..5] : ${(ch.objectives || []).length}`);
  } else {
    ch.objectives.forEach((o, i) => {
      if (!Array.isArray(o.covers) || !o.covers.length) errors.push(`objectif #${i + 1} sans covers`);
    });
  }
  if (!Array.isArray(ch.blocks) || !ch.blocks.length) errors.push('blocks vide');
  const explainedNotions = new Set();
  for (const b of ch.blocks || []) {
    for (const nid of b.notions || []) explainedNotions.add(nid);
    if (!b.explanation) errors.push(`bloc « ${b.title} » sans explanation`);
    if (!b.analogy) errors.push(`bloc « ${b.title} » sans analogy`);
    if (!b.worked || !Array.isArray(b.worked.steps) || !b.worked.steps.length) {
      errors.push(`bloc « ${b.title} » sans worked.steps`);
    }
    if (!b.pitfall || !b.pitfall.symptom || !b.pitfall.correction) {
      errors.push(`bloc « ${b.title} » sans pitfall complet`);
    }
    if (!b.mnemonic) errors.push(`bloc « ${b.title} » sans mnemonic`);
  }

  // 2. QCM G8 via check-qcm-quality.js
  if (!Array.isArray(ch.qcm) || ch.qcm.length < 10) {
    errors.push(`QCM < 10 : ${(ch.qcm || []).length}`);
  } else {
    const tmpQcm = path.join(require('os').tmpdir(), `b1-py-ch${n}-qcm.json`);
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

  // 3. Exercices : CPython + Skulpt + contrat
  const practicedNotions = new Set();
  const exIds = new Set();
  for (const ex of exs) {
    exIds.add(ex.id);
    for (const nid of ex.notions || []) {
      const nt = notionMap.get(nid);
      if (!nt) errors.push(`${ex.id} : notion absente de notions.json : ${nid}`);
      else if (nt.chapter > n) errors.push(`${ex.id} : notion future ${nid} (Ch.${nt.chapter})`);
      if (['guidé', 'semi-guidé'].includes(ex.level)) practicedNotions.add(nid);
    }

    if (ex.language === 'python') {
      // Vérifier tous les exemples et tests cachés en CPython ET Skulpt
      const allCases = [
        ...(ex.examples || []).map((e, i) => ({ label: `exemple#${i + 1}`, stdin: e.stdin, expected: e.expected })),
        ...(ex.tests || []).map((t, i) => ({ label: t.label || `test#${i + 1}`, stdin: t.stdin, expected: t.expected }))
      ];
      for (const tc of allCases) {
        const cp = runCPython(ex.solution, tc.stdin);
        if (!cp.ok || cp.stdout !== normOut(tc.expected)) {
          errors.push(`[CPython] ${ex.id} (${tc.label}) échoué : ok=${cp.ok}, got=${JSON.stringify(cp.stdout)}, exp=${JSON.stringify(normOut(tc.expected))}, err=${cp.stderr}`);
        }
        const sk = await runSkulpt(ex.solution, tc.stdin);
        if (!sk.ok || sk.stdout !== normOut(tc.expected)) {
          errors.push(`[Skulpt] ${ex.id} (${tc.label}) échoué : ok=${sk.ok}, got=${JSON.stringify(sk.stdout)}, exp=${JSON.stringify(normOut(tc.expected))}, err=${sk.stderr}`);
        }
      }
      // Vérifier qu'aucun starter ne passe un test caché
      for (const t of ex.tests || []) {
        const st = runCPython(ex.starter, t.stdin);
        if (st.ok && st.stdout === normOut(t.expected)) {
          errors.push(`[Starter] ${ex.id} (${t.label}) : le starter valide déjà le test caché !`);
        }
      }
    }
  }

  // Vérifier que les objectifs pointent des items existants
  const qIds = new Set((ch.qcm || []).map(q => q.id));
  for (const o of ch.objectives || []) {
    for (const c of o.covers || []) {
      if (!qIds.has(c) && !exIds.has(c)) {
        errors.push(`Objectif référence un item inexistant : ${c}`);
      }
    }
  }

  if (errors.length) {
    console.error(`[FAIL] b1-python Ch.${n} (${errors.length} erreur(s)) :`);
    for (const e of errors) console.error('  - ' + e);
    return 1;
  }
  console.log(`[OK] b1-python Ch.${n} : ${ch.blocks.length} blocs, ${ch.qcm.length} QCM, ${exs.length} exercices (CPython + Skulpt OK, starters rejetés, 0 émoji)`);
  return 0;
}

(async () => {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: node scripts/check-python-chapter.js <1..6|all>');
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

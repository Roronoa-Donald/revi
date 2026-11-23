#!/usr/bin/env node
'use strict';
/**
 * Porte G8 — qualité des QCM d'un chapitre (script, pas de relecture à l'œil).
 *
 * Usage : node scripts/check-qcm-quality.js <qcm.json> [--registry <notions.json> --chapter <k>] [--json]
 *
 * Contrôles (bloquants) :
 *   1. chaque question a exactement 4 options et un `answer` (0..3) valide ;
 *   2. `refutations` : une réfutation non vide (>= 15 caractères) pour CHAQUE distracteur,
 *      et aucune pour la bonne réponse ;
 *   3. biais de longueur : la bonne réponse est la SEULE plus longue (strictement) dans
 *      au plus 40 % des questions, et la SEULE plus courte dans au plus 40 % (biais inverse) ; le total « plus longue ou à égalité » est rapporté ;
 *   4. biais de position : aucune lettre n'est la bonne réponse dans plus de 40 % des questions ;
 *   5. (si --registry) aucune commande « kind: command » du registre introduite APRÈS le
 *      chapitre courant n'apparaît entre backticks dans un énoncé ou une option.
 * Limite assumée : le contrôle 5 ne détecte pas un terme absent du registre (voir 01 §3).
 */
const fs = require('fs');
const { checkQcmOptionOpenings } = require('./lib/v2-quality-checks');

function parseArgs(argv) {
  const a = { file: null, registry: null, chapter: null, json: false, checkOpenings: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--registry') a.registry = argv[++i];
    else if (argv[i] === '--chapter') a.chapter = Number(argv[++i]);
    else if (argv[i] === '--json') a.json = true;
    else if (argv[i] === '--check-openings') a.checkOpenings = true;
    else if (!a.file) a.file = argv[i];
  }
  return a;
}

const LETTERS = ['A', 'B', 'C', 'D'];
const MAX_SHARE = 0.4;

function checkQcm(data, registry, chapter, options = {}) {
  const errors = [];
  const qs = Array.isArray(data) ? data : (data.questions || []);
  if (!qs.length) errors.push('aucune question');
  let strictLongest = 0, longestOrTied = 0, strictShortest = 0;
  const positions = [0, 0, 0, 0];
  const rows = [];
  for (const q of qs) {
    const id = q.id || '?';
    const qOptions = Array.isArray(q.options) ? q.options : q.opts;
    if (!Array.isArray(qOptions) || qOptions.length !== 4) { errors.push(id + ' : 4 options exigées'); continue; }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) { errors.push(id + ' : answer invalide'); continue; }
    positions[q.answer]++;
    const lens = qOptions.map((o) => String(o).length);
    const good = lens[q.answer];
    const others = lens.filter((_, i) => i !== q.answer);
    const isStrict = others.every((l) => good > l);
    const isTied = others.every((l) => good >= l);
    const isShortest = others.every((l) => good < l);
    if (isShortest) strictShortest++;
    if (isStrict) strictLongest++;
    if (isTied) longestOrTied++;
    rows.push({ id, answer: LETTERS[q.answer], lens, longest: isStrict, shortest: isShortest });
    const ref = q.refutations || {};
    const refOf = (i) => (ref[LETTERS[i]] !== undefined ? ref[LETTERS[i]] : ref[String(i)]);
    for (let i = 0; i < 4; i++) {
      const L = LETTERS[i];
      if (i === q.answer) {
        if (refOf(i)) errors.push(id + ' : réfutation fournie pour la bonne réponse ' + L);
      } else if (typeof refOf(i) !== 'string' || refOf(i).trim().length < 15) {
        errors.push(id + ' : distracteur ' + L + ' sans réfutation (>= 15 caractères)');
      }
    }
  }
  const n = rows.length || 1;
  const strictShare = strictLongest / n;
  if (strictShare > MAX_SHARE) errors.push('biais de longueur : bonne réponse seule plus longue dans ' + strictLongest + '/' + rows.length + ' (' + Math.round(strictShare * 100) + ' % > 40 %)');
  if (strictShortest / n > MAX_SHARE) errors.push('biais de longueur inverse : bonne réponse seule plus courte dans ' + strictShortest + '/' + rows.length + ' (> 40 %)');
  const maxPos = Math.max.apply(null, positions);
  if (maxPos / n > MAX_SHARE) errors.push('biais de position : lettre ' + LETTERS[positions.indexOf(maxPos)] + ' = bonne réponse dans ' + maxPos + '/' + rows.length + ' questions (> 40 %)');

  if (registry && Number.isFinite(chapter)) {
    const later = new Map();
    for (const nt of registry.notions || []) {
      if (nt.kind === 'command' && nt.chapter > chapter) for (const m of nt.match || []) later.set(String(m).split(/\s+/)[0], nt);
    }
    // Mots-clés (kind: construct, ex. Si, TantQue, Tableau) : introduits plus tard, ils ne doivent pas apparaître dans le QCM
    // d'un chapitre antérieur (comparaison sensible à la casse, mot entier : le mot-clé « Pour » n'est pas la préposition « pour »).
    const laterWords = [];
    for (const nt of registry.notions || []) {
      if (nt.kind === 'construct' && nt.chapter > chapter) for (const m of nt.match || []) laterWords.push({ word: String(m), nt });
    }
    const escRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const q of qs) {
      const opts = Array.isArray(q.options) ? q.options : (Array.isArray(q.opts) ? q.opts : []);
      const text = [q.stem].concat(opts).join('\n');
      const re = /`([^`]+)`/g; let m;
      while ((m = re.exec(text))) {
        const first = m[1].trim().split(/\s+/)[0];
        if (later.has(first)) errors.push((q.id || '?') + ' : `' + first + '` est introduit au Ch.' + later.get(first).chapter + ' (> Ch.' + chapter + ')');
      }
      for (const { word, nt } of laterWords) {
        if (new RegExp('(^|[^\\p{L}\\p{N}_])' + escRe(word) + '($|[^\\p{L}\\p{N}_])', 'u').test(text)) {
          errors.push((q.id || '?') + ' : mot-clé « ' + word + ' » introduit au Ch.' + nt.chapter + ' (> Ch.' + chapter + ')');
        }
      }
    }
  }
  if (options && options.checkOpenings) {
    const openings = checkQcmOptionOpenings(qs);
    for (const v of openings.violations) {
      errors.push(
        v.questionId + ' : amorce identique « ' + v.prefix + ' » sur les options ' +
        LETTERS[v.optionA] + ' et ' + LETTERS[v.optionB]
      );
    }
  }

  return {
    questions: rows.length,
    strictLongest, longestOrTied, strictShortest,
    strictLongestPct: Math.round(strictShare * 100),
    positions: { A: positions[0], B: positions[1], C: positions[2], D: positions[3] },
    rows, errors, ok: errors.length === 0
  };
}

module.exports = { checkQcm };

if (require.main === module) {
  const a = parseArgs(process.argv.slice(2));
  if (!a.file) { console.error('Usage : check-qcm-quality.js <qcm.json> [--registry f --chapter k] [--check-openings] [--json]'); process.exit(2); }
  const data = JSON.parse(fs.readFileSync(a.file, 'utf8'));
  const registry = a.registry ? JSON.parse(fs.readFileSync(a.registry, 'utf8')) : null;
  const r = checkQcm(data, registry, a.chapter, { checkOpenings: a.checkOpenings });
  if (a.json) console.log(JSON.stringify(r, null, 2));
  else {
    r.rows.forEach((x) => console.log(x.id + '  bonne=' + x.answer + '  longueurs=' + x.lens.join('/') + (x.longest ? '  <- seule plus longue' : '') + (x.shortest ? '  <- seule plus courte' : '')));
    console.log('questions=' + r.questions + '  bonne-réponse-seule-plus-longue=' + r.strictLongest + ' (' + r.strictLongestPct + ' %)  plus-longue-ou-égalité=' + r.longestOrTied);
    console.log('positions=' + JSON.stringify(r.positions));
    r.errors.forEach((e) => console.log('ERREUR : ' + e));
    console.log(r.ok ? 'G8 : OK' : 'G8 : ECHEC (' + r.errors.length + ')');
  }
  process.exit(r.ok ? 0 : 1);
}

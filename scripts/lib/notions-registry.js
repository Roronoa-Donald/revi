'use strict';

/**
 * Registre des notions d'un cours : server/content/<cours>/notions.json (W0.4).
 * Source de vérité unique de « première introduction » (champ `chapter`) ; lu par le linter
 * « le cours dicte l'exercice » et par le générateur, jamais servi au navigateur.
 *
 * Schéma : voir STEP2_PLAN/01_SOCLE_TECHNIQUE.md §3.
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const KINDS = new Set(['command', 'option', 'construct', 'concept']);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function registryPath(course) {
  return path.join(ROOT, 'server', 'content', course, 'notions.json');
}

function hasRegistry(course) {
  return fs.existsSync(registryPath(course));
}

function loadRegistry(course) {
  const file = registryPath(course);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

/**
 * Valide un registre. Renvoie la liste (éventuellement vide) des erreurs, chacune en une phrase.
 * @param {object} reg
 * @param {{now?: Date, exerciseIds?: Set<string>}} [opts] now : date de référence pour l'expiration des exceptions ;
 *        exerciseIds : si fourni, une exception dont l'exercice n'existe pas est « orpheline ».
 */
function validateRegistry(reg, opts = {}) {
  const errors = [];
  const now = opts.now || new Date();
  const err = (message) => errors.push(message);

  if (!reg || typeof reg !== 'object') return ['registre : objet attendu'];
  if (typeof reg.course !== 'string' || !reg.course) err('registre : champ « course » manquant');
  if (typeof reg.lang !== 'string' || !reg.lang) err('registre : champ « lang » manquant');
  if (reg.langs !== undefined) {
    if (!Array.isArray(reg.langs) || reg.langs.length === 0 || reg.langs.some((l) => typeof l !== 'string' || !l.trim())) {
      err('registre : « langs » doit être un tableau non vide de langages');
    }
  }
  if (!Number.isInteger(reg.version) || reg.version < 1) err('registre : « version » entière ≥ 1 attendue');
  if (!Array.isArray(reg.notions)) {
    err('registre : « notions » doit être un tableau');
    return errors;
  }

  const ids = new Set();
  let maxChapter = 0;
  reg.notions.forEach((n, i) => {
    const where = 'notion #' + (i + 1) + (n && n.id ? ' (' + n.id + ')' : '');
    if (!n || typeof n !== 'object') return err(where + ' : objet attendu');
    if (typeof n.id !== 'string' || !/^[a-z0-9]+(?:[.\-][A-Za-z0-9]+)*$/.test(n.id)) err(where + ' : « id » invalide');
    else if (ids.has(n.id)) err(where + ' : id en double');
    else ids.add(n.id);
    if (!KINDS.has(n.kind)) err(where + ' : « kind » doit être command|option|construct|concept');
    if (!Array.isArray(n.match) || n.match.length === 0 || n.match.some((m) => typeof m !== 'string' || !m.trim())) {
      err(where + ' : « match » doit être un tableau non vide de chaînes non vides');
    }
    if (!Number.isInteger(n.chapter) || n.chapter < 1) err(where + ' : « chapter » (première introduction) entier ≥ 1 obligatoire');
    else maxChapter = Math.max(maxChapter, n.chapter);
  });

  if (reg.migrated !== undefined) {
    if (!reg.migrated || typeof reg.migrated !== 'object' || Array.isArray(reg.migrated)) err('registre : « migrated » doit être un objet { "<chapitre>": true }');
    else {
      for (const [k, v] of Object.entries(reg.migrated)) {
        if (!/^[1-9]\d*$/.test(k)) err('migrated : clé de chapitre invalide « ' + k + ' »');
        if (typeof v !== 'boolean') err('migrated[' + k + '] : booléen attendu');
      }
    }
  }

  if (reg.exceptions !== undefined) {
    if (!Array.isArray(reg.exceptions)) err('registre : « exceptions » doit être un tableau');
    else {
      reg.exceptions.forEach((e, i) => {
        const where = 'exception #' + (i + 1);
        if (!e || typeof e !== 'object') return err(where + ' : objet attendu');
        for (const field of ['exercise', 'item', 'reason', 'approvedBy']) {
          if (typeof e[field] !== 'string' || !e[field].trim()) err(where + ' : « ' + field + ' » non vide obligatoire');
        }
        if (typeof e.expires !== 'string' || !DATE_RE.test(e.expires)) err(where + ' : « expires » (AAAA-MM-JJ) obligatoire');
        else if (new Date(e.expires + 'T23:59:59Z') < now) err(where + ' : exception expirée le ' + e.expires);
        if (opts.exerciseIds && typeof e.exercise === 'string' && !opts.exerciseIds.has(e.exercise)) {
          err(where + ' : exception orpheline, exercice inconnu « ' + e.exercise + ' »');
        }
      });
    }
  }
  return errors;
}

/** Les identifiants de notion cités (exercice, QCM, prérequis) existent-ils tous dans le registre ? */
function missingIds(reg, referenced) {
  const known = new Set((reg.notions || []).map((n) => n.id));
  return [...new Set(referenced)].filter((id) => !known.has(id));
}

/** Chapitre de première introduction d'un jeton (null si jamais enseigné). Comparaison sensible à la casse sauf `ci`. */
function buildIndex(reg, { ci = false } = {}) {
  const index = new Map();
  const key = (s) => (ci ? foldKey(s) : s);
  for (const n of reg.notions) {
    for (const m of n.match) {
      const k = key(m);
      const prev = index.get(k);
      if (!prev || n.chapter < prev.chapter) index.set(k, { id: n.id, kind: n.kind, chapter: n.chapter });
    }
  }
  return {
    lookup(token) { return index.get(key(token)) || null; },
    size: index.size
  };
}

function foldKey(s) {
  return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

module.exports = { KINDS, registryPath, hasRegistry, loadRegistry, validateRegistry, missingIds, buildIndex, foldKey };

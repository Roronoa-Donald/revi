'use strict';

/**
 * Test « par état » pour les exercices du terminal simulé (W0.6).
 *
 * Le contrat historique d'un test est stdin -> stdout ; il n'existe aucun moyen de vérifier l'état final
 * d'un système de fichiers. Ce module compare le résultat d'un moteur à état (shell-sim) à une attente :
 *
 *   { expectStdout?: string,
 *     expectCwd?: string,
 *     expectFs?: [{ path, exists?: boolean, type?, mode?, owner?, group?, content?, linkTo? }],
 *     expectCmds?: [string] }          // chaque commande attendue doit figurer dans cmdLog, dans cet ordre
 *
 * Fonction pure : aucune E/S, aucune exécution. Le tout reste côté serveur (les attentes sont des tests cachés).
 * Intégré à `runner.js` (Vague 1) : un test portant `state` est évalué avec la sortie ET l'état du moteur.
 */

/** Normalise une commande saisie : espaces réduits, guillemets ôtés (la sortie, elle, est comparée séparément). */
function normalizeCmd(value) {
  // Une barre oblique finale ne change pas le chemin désigné (« cd /var/log/ » = « cd /var/log ») ; « / » seul est conservé.
  return String(value == null ? '' : value).replace(/["']/g, '').trim().split(/\s+/).map((word) => (word.length > 1 ? word.replace(/\/+$/, '') || '/' : word)).join(' ');
}

function normalizeStdout(value) {
  return String(value == null ? '' : value).replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n+$/, '');
}

const KNOWN_KEYS = ['expectStdout', 'expectCwd', 'expectFs', 'expectCmds'];
const KNOWN_FS_KEYS = ['path', 'exists', 'type', 'mode', 'owner', 'group', 'content', 'linkTo'];

function normalizeMode(value) {
  const s = String(value);
  return /^[0-7]{1,4}$/.test(s) ? ('000' + s).slice(-3) : s;
}

/** Spec valide : objet, au moins une clé connue, aucune clé inconnue (revue W0.1 R-06 : une faute de frappe ne doit pas « réussir »). */
function specErrors(test) {
  if (!test || typeof test !== 'object' || Array.isArray(test)) return ['spec'];
  const keys = Object.keys(test);
  if (!keys.some((k) => KNOWN_KEYS.includes(k))) return ['spec:vide'];
  const errors = keys.filter((k) => !KNOWN_KEYS.includes(k)).map((k) => 'spec:cle-inconnue:' + k);
  if (test.expectFs !== undefined) {
    const list = Array.isArray(test.expectFs) ? test.expectFs : null;
    if (!list || list.some((w) => !w || typeof w !== 'object' || Array.isArray(w) || typeof w.path !== 'string')) {
      errors.push('spec:expectFs');
    } else {
      for (const w of list) {
        for (const fk of Object.keys(w)) {
          if (!KNOWN_FS_KEYS.includes(fk)) errors.push('spec:expectFs:cle-inconnue:' + fk);
        }
      }
    }
  }
  if (test.expectCmds !== undefined && !Array.isArray(test.expectCmds)) errors.push('spec:expectCmds');
  return errors;
}

/** @returns {{ ok: boolean, failures: string[] }} */
function checkState(result, spec) {
  const res = result || {};
  const test = spec;
  const invalid = specErrors(test);
  if (invalid.length) return { ok: false, failures: invalid };
  const failures = [];

  if (typeof test.expectStdout === 'string') {
    if (normalizeStdout(res.stdout) !== normalizeStdout(test.expectStdout)) failures.push('stdout');
  }
  if (typeof test.expectCwd === 'string') {
    if (res.cwd !== test.expectCwd) failures.push('cwd');
  }
  if (Array.isArray(test.expectCmds)) {
    const log = (Array.isArray(res.cmdLog) ? res.cmdLog : []).map(normalizeCmd);
    let from = 0;
    for (const wanted of test.expectCmds) {
      const at = log.indexOf(normalizeCmd(wanted), from);
      if (at === -1) { failures.push('cmd:' + wanted); break; }
      from = at + 1;
    }
  }
  if (Array.isArray(test.expectFs)) {
    const fs = res.fsState && typeof res.fsState === 'object' ? res.fsState : {};
    for (const want of test.expectFs) {
      const node = Object.prototype.hasOwnProperty.call(fs, want.path) ? fs[want.path] : null;
      if (want.exists === false) {
        if (node) failures.push('fs:' + want.path + ':present');
        continue;
      }
      if (!node) { failures.push('fs:' + want.path + ':absent'); continue; }
      for (const field of ['type', 'mode', 'owner', 'group', 'content', 'linkTo']) {
        if (want[field] === undefined) continue;
        // Cohérence avec shell-sim : owner/group omis valent 'root' ; mode '0644' équivaut à '644'.
        const actualVal = (field === 'owner' || field === 'group')
          ? (node[field] === undefined ? 'root' : node[field])
          : (field === 'mode' && node.mode !== undefined ? normalizeMode(node.mode) : node[field]);
        const expectedVal = field === 'mode' ? normalizeMode(want.mode) : want[field];
        if (actualVal !== expectedVal) failures.push('fs:' + want.path + ':' + field);
      }
    }
  }
  return { ok: failures.length === 0, failures };
}

module.exports = { checkState, normalizeStdout, normalizeCmd, specErrors };

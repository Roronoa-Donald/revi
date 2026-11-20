'use strict';

/**
 * Test « par état » pour les exercices du terminal simulé (W0.6).
 *
 * Le contrat historique d'un test est stdin -> stdout ; il n'existe aucun moyen de vérifier l'état final
 * d'un système de fichiers. Ce module compare le résultat d'un moteur à état (shell-sim) à une attente :
 *
 *   { expectStdout?: string,
 *     expectCwd?: string,
 *     expectFs?: [{ path, exists?: boolean, type?, mode?, content?, linkTo? }],
 *     expectCmds?: [string] }          // chaque commande attendue doit figurer dans cmdLog, dans cet ordre
 *
 * Fonction pure : aucune E/S, aucune exécution. Le tout reste côté serveur (les attentes sont des tests cachés).
 * L'intégration à `runner.js` (fichier épinglé par les preuves de correction) est faite au premier exercice migré.
 */

/** Normalise une commande saisie : espaces réduits, guillemets ôtés (la sortie, elle, est comparée séparément). */
function normalizeCmd(value) {
  return String(value == null ? '' : value).replace(/["']/g, '').trim().split(/\s+/).join(' ');
}

function normalizeStdout(value) {
  return String(value == null ? '' : value).replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n+$/, '');
}

/** @returns {{ ok: boolean, failures: string[] }} */
function checkState(result, spec) {
  const failures = [];
  const res = result || {};
  const test = spec || {};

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
      for (const field of ['type', 'mode', 'content', 'linkTo']) {
        if (want[field] !== undefined && node[field] !== want[field]) failures.push('fs:' + want.path + ':' + field);
      }
    }
  }
  return { ok: failures.length === 0, failures };
}

module.exports = { checkState, normalizeStdout, normalizeCmd };

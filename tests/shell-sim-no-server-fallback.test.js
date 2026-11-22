'use strict';

/**
 * Terminal simulé : jamais de repli serveur pour le bouton « Exécuter » (Vague 2, condition d'entrée).
 * Le serveur ne reçoit pas la machine de l'exercice : sa sortie pourrait différer de celle du navigateur. Si le moteur du
 * navigateur est absent, le routeur répond par une erreur claire, sans appeler /api/execute.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROUTER_SOURCE = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'execution-router.js'), 'utf8');

/** Charge le routeur comme dans un navigateur : `root` = le bac à sable, avec ou sans le moteur de terminal simulé. */
function loadRouter({ withShellSim }) {
  const calls = [];
  const sandbox = {
    ExecutionInterface: require('../assets/js/engines/engine-interface'),
    ServerEngine: require('../assets/js/engines/server-engine'),
    PseudoCodeEngine: require('../assets/js/engines/pseudo-code-engine'),
    fetch: (...args) => { calls.push(args); return Promise.reject(new Error('le serveur ne doit pas être appelé')); }
  };
  if (withShellSim) sandbox.ShellSimEngine = require('../assets/js/engines/shell-sim-engine');
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(ROUTER_SOURCE, sandbox);
  return { router: new sandbox.ExecutionRouter(), calls };
}

test('moteur du terminal simulé absent : erreur claire, aucun appel au serveur', async () => {
  const { router, calls } = loadRouter({ withShellSim: false });
  const result = await router.execute('shell-sim', 'pwd', '', {});
  assert.notEqual(result.status, 'success');
  assert.match(result.stderr, /terminal simulé s’exécute dans votre navigateur/);
  assert.equal(calls.length, 0, 'aucun appel réseau pour un terminal simulé');
});

test('moteur présent : exécution locale, sans appel réseau', async () => {
  const { router, calls } = loadRouter({ withShellSim: true });
  const result = await router.execute('shell-sim', 'pwd', '', {});
  assert.equal(result.status, 'success');
  assert.equal(result.stdout, '/home/awa\n');
  assert.equal(calls.length, 0);
});

test('le pseudo-code reste exécuté localement, lui aussi sans appel réseau', async () => {
  const { router, calls } = loadRouter({ withShellSim: false });
  const result = await router.execute('algo', 'Algorithme T\nDébut\n  Écrire 1\nFin', '', {});
  assert.equal(result.status, 'success', result.stderr);
  assert.equal(calls.length, 0);
});

'use strict';

const { parentPort, workerData } = require('node:worker_threads');

async function runTask() {
  const { kind, code, stdin, machine } = workerData || {};
  try {
    const engine = kind === 'sql'
      ? require('../../../assets/js/engines/sql-wasm-engine')
      : (kind === 'shellsim'
        ? require('../../../assets/js/engines/shell-sim-engine')
        : require('../../../assets/js/engines/pseudo-code-engine'));
    // `machine` : options de la machine simulée (terminal simulé seulement), fournies par le catalogue serveur.
    const res = kind === 'shellsim'
      ? await engine.execute(String(code || ''), String(stdin || ''), machine && typeof machine === 'object' ? machine : undefined)
      : await engine.execute(String(code || ''), String(stdin || ''));
    parentPort.postMessage({ ok: true, res });
  } catch (err) {
    parentPort.postMessage({
      ok: false,
      error: err && err.message ? err.message : 'Erreur d’exécution locale'
    });
  }
}

runTask();
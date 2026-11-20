'use strict';

/**
 * Pont Node vers l'extracteur Python (py_extract.py) du linter W0.5.
 * Un seul sous-processus par lot (performances) ; code lu sur stdin, jamais exécuté.
 * Si python3 est indisponible : `fatal` est renseigné et rien n'est contourné.
 */
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const SCRIPT = path.join(__dirname, 'py_extract.py');

/**
 * @param {Array<{id: string, code: string}>} items identifiants uniques
 * @param {{python?: string}} [opts]
 * @returns {{results: Map<string, {ok: boolean, elements: Array, error: string}>, fatal?: string}}
 */
function extractPython(items, { python = process.env.PYTHON_BIN || 'python3' } = {}) {
  const results = new Map();
  if (!items.length) return { results };
  const run = spawnSync(python, ['-I', SCRIPT], {
    input: JSON.stringify({ items }),
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    timeout: 60000
  });
  if (run.error) return { results, fatal: 'python3 indisponible (' + python + ') : ' + run.error.code };
  if (run.status !== 0) {
    const firstLine = String(run.stderr || '').split('\n')[0];
    return { results, fatal: 'extracteur Python en échec (code ' + run.status + ') : ' + firstLine };
  }
  let parsed;
  try {
    parsed = JSON.parse(run.stdout);
  } catch (_err) {
    return { results, fatal: 'sortie de l’extracteur Python illisible' };
  }
  for (const res of parsed.results || []) results.set(res.id, res);
  return { results };
}

module.exports = { extractPython, SCRIPT };

#!/usr/bin/env node
// Runner de lecture seule : charge le moteur tel quel (require, comme tests/execution-engines.test.js),
// exécute les 17 fixtures, compare la sortie EXACTE, et vérifie que les lignes non marquées
// [h]/[a] existent mot pour mot dans le bloc <div class="pseudo"> cité.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const engine = require(path.join(ROOT, 'assets/js/engines/pseudo-code-engine.js'));
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'pseudo_fixtures.json'), 'utf8'));

function htmlBlockLines(ref) {
  const m = /^(.*):(\d+)(?:-(\d+))?$/.exec(ref);
  const lines = fs.readFileSync(path.join(ROOT, m[1]), 'utf8').split('\n');
  const from = +m[2], to = +(m[3] || m[2]);
  const txt = lines.slice(from - 1, to).join('\n')
    .replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  return txt.split('\n').map(s => s.trim());
}
function verbatimCheck(f) {
  const pool = new Set();
  f.refs.forEach(r => htmlBlockLines(r).forEach(l => pool.add(l)));
  const missing = [];
  f.source.split('\n').forEach(l => {
    if (!l.trim() || /\/\/ \[(h|a)\]\s*$/.test(l)) return;
    const t = l.trim().replace(/\s*\/\/.*$/, '');
    if (![...pool].some(p => p.replace(/\s*\/\/.*$/, '') === t || p.startsWith(t) || t.startsWith(p) && p.length > 8)) missing.push(t);
  });
  return missing;
}
const SYM = [['←', '<-'], ['×', '*'], ['−', '-'], ['≤', '<='], ['≥', '>='], ['≠', '!=']];
const norm = s => SYM.reduce((a, [x, y]) => a.split(x).join(y), s);
const msg = r => (r.compileError || r.stderr || r.userMessage || '').replace(/\s+/g, ' ').slice(0, 150);

(async () => {
  const out = [], out2 = [];
  let pass = 0, pass2 = 0, srcBad = 0;
  for (const f of data.fixtures) {
    const miss = verbatimCheck(f);
    if (miss.length) { srcBad++; console.error('SOURCE NON VERBATIM ' + f.id + ': ' + JSON.stringify(miss)); }
    for (const [label, code, bucket] of [['brut', f.source, out], ['symboles normalisés', norm(f.source), out2]]) {
      const r = await engine.execute(code, f.stdin);
      const ok = r.status === 'success' && r.stdout === f.expected;
      if (label === 'brut' && ok) pass++; if (label !== 'brut' && ok) pass2++;
      const detail = ok ? '' : (r.status === 'success' ? 'sortie différente: ' + JSON.stringify(r.stdout) + ' (attendu ' + JSON.stringify(f.expected) + ')' : r.status + ': ' + msg(r));
      bucket.push((ok ? 'PASS ' : 'FAIL ') + f.id + (detail ? ' | ' + detail : ''));
    }
  }
  console.log('=== Moteur actuel, sources du cours telles quelles ===');
  out.forEach(l => console.log(l));
  console.log('TOTAL brut: ' + pass + ' PASS / ' + (data.fixtures.length - pass) + ' FAIL (sur ' + data.fixtures.length + ')');
  console.log('\n=== Diagnostic : mêmes programmes après remplacement ← × − ≤ ≥ ≠ par <- * - <= >= != ===');
  out2.forEach(l => console.log(l));
  console.log('TOTAL normalisé: ' + pass2 + ' PASS / ' + (data.fixtures.length - pass2) + ' FAIL');
  console.log('Sources verbatim: ' + (data.fixtures.length - srcBad) + '/' + data.fixtures.length + ' fixtures sans ligne non justifiée');
  process.exit(pass === data.fixtures.length ? 0 : 1);
})();

'use strict';

/** W0.5 : « le cours dicte l'exercice » — linter (API + CLI), extracteurs Bash / Python / pseudo, fixtures. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const CLI = path.join(ROOT, 'scripts', 'lint-course-dictates-exercise.js');
const FIXTURES = path.join(__dirname, 'fixtures', 'linter');
const notions = require('../scripts/lib/notions-registry');
const { lintCourse, lintAll, exitCodeOf } = require('../scripts/lint-course-dictates-exercise');
const bash = require('../scripts/lib/lint/bash');
const pseudo = require('../scripts/lib/lint/pseudo');
const python = require('../scripts/lib/lint/python');
const TEXT = new Set(['brief', 'goal', 'hint', 'takeaway']);

function runCli(args) {
  return spawnSync(process.execPath, [CLI, ...args], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
}

/** Copie une fixture dans un dossier temporaire et permet d'en modifier le registre. */
function tempFixture(name, mutate) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lint-w05-'));
  fs.cpSync(path.join(FIXTURES, name), dir, { recursive: true });
  if (mutate) {
    const file = path.join(dir, 'server', 'content', 'fx-bash', 'notions.json');
    const reg = JSON.parse(fs.readFileSync(file, 'utf8'));
    mutate(reg, dir);
    fs.writeFileSync(file, JSON.stringify(reg, null, 2));
  }
  return dir;
}

const has = (findings, exercise, item, source) => findings.some((f) =>
  f.exercise === exercise && f.item === item && (source === undefined || f.source === source));

test('registres réels valides et chaque notion a un chapitre', () => {
  for (const course of ['b1-linux', 'b1-algo', 'b1-python']) {
    const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'server', 'content', course, 'notions.json'), 'utf8'));
    const ids = new Set(require('../server/exercises').listExercises().filter((e) => e.course === course).map((e) => e.id));
    assert.deepEqual(notions.validateRegistry(reg, { exerciseIds: ids }), [], course);
  }
});

test('acceptation 1 : cas connus b1-linux (API, mode strict)', () => {
  const r = lintCourse('b1-linux');
  assert.deepEqual(r.errors, []);
  assert.ok(has(r.findings, 'lx-c2-e3', 'declare'), 'declare dans lx-c2-e3');
  assert.ok(has(r.findings, 'lx-c2-e3', 'feature:declare-A'), 'declare -A dans lx-c2-e3');
  assert.ok(has(r.findings, 'lx-c2-e3', 'printf'), 'printf dans lx-c2-e3');
  assert.ok(has(r.findings, 'lx-c5-e2', 'feature:declare-A'), 'declare -A dans lx-c5-e2');
  assert.ok(r.findings.some((f) => f.item === 'printf' && f.exercise === 'lx-c3-e2'), 'printf dans lx-c3-e2');
  assert.ok(has(r.findings, 'lx-c1-e3', 'feature:for-in', 'solution'), 'for-in Ch.7 dans lx-c1-e3');
  for (const item of ['ls -l', 'ln -s', 'chmod']) {
    assert.ok(r.findings.some((f) => f.item === item && TEXT.has(f.source)), item + ' signalé dans le texte');
  }
  const f = r.findings.find((x) => x.item === 'feature:for-in');
  assert.equal(f.taughtAt, null); // chapitre sentinelle 7 (absent des 6 chapitres réels) = jamais enseigné
  assert.equal(f.blocking, false);
});

test('acceptation 2 : b1-python py-c5-e3 signale le module json jamais enseigné', () => {
  const r = lintCourse('b1-python');
  assert.deepEqual(r.errors, []);
  const f = r.findings.find((x) => x.exercise === 'py-c5-e3' && x.item === 'json');
  assert.ok(f, 'json signalé');
  assert.equal(f.kind, 'module');
  assert.equal(f.taughtAt, null);
});

test('acceptation 3 : b1-algo signale langage-interdit python et pascal sur les pages', () => {
  const r = lintCourse('b1-algo');
  assert.deepEqual(r.errors, []);
  const forbidden = r.findings.filter((f) => f.kind === 'langage-interdit' && f.source === 'page');
  assert.ok(forbidden.some((f) => f.language === 'python'), 'python');
  assert.ok(forbidden.some((f) => f.language === 'pascal'), 'pascal');
  for (const f of forbidden) assert.ok(f.file.startsWith('b1-algo/') && f.line > 0, f.file);
});

test('acceptation 4 : fixture conforme = 0 constat, exit 0 ; chapitre 2 = exit 1', () => {
  const ok = lintCourse('fx-bash', { root: path.join(FIXTURES, 'conforme'), exercises: JSON.parse(fs.readFileSync(path.join(FIXTURES, 'conforme', 'exercises.json'), 'utf8')) });
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.findings.length, 0);
  assert.equal(exitCodeOf(ok), 0);

  const cliOk = runCli(['--report', '--fixture', path.join(FIXTURES, 'conforme')]);
  assert.equal(cliOk.status, 0, cliOk.stdout + cliOk.stderr);

  const cliKo = runCli(['--report', '--fixture', path.join(FIXTURES, 'chapitre2')]);
  assert.equal(cliKo.status, 1, cliKo.stdout + cliKo.stderr);
  assert.match(cliKo.stdout, /BLOQUANT.*fx-c1-e2 solution : command chmod/);
});

test('acceptation 5 : chapitre non migré avec constats = exit 0 en --report, exit 1 en --strict', () => {
  const dir = tempFixture('chapitre2', (reg) => { reg.migrated = {}; });
  try {
    const report = runCli(['--report', '--fixture', dir]);
    assert.equal(report.status, 0, report.stdout + report.stderr);
    assert.match(report.stdout, /constat\(s\) dont 0 bloquant/);
    const strict = runCli(['--strict', '--fixture', dir]);
    assert.equal(strict.status, 1, strict.stdout + strict.stderr);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('acceptation 6 : exception valide retire le constat ; expirée, orpheline, sans raison = exit 1', () => {
  const valid = { exercise: 'fx-c1-e2', item: 'chmod', reason: 'Notion volontairement anticipée (test)', approvedBy: 'relecteur', expires: '2999-12-31' };
  const cases = [
    ['valide', { ...valid }, 0],
    ['expirée', { ...valid, expires: '2020-01-01' }, 1],
    ['orpheline', { ...valid, exercise: 'fx-inconnu' }, 1],
    ['sans raison', { ...valid, reason: '' }, 1]
  ];
  for (const [label, exc, expected] of cases) {
    const dir = tempFixture('chapitre2', (reg) => { reg.exceptions = [exc]; });
    try {
      const out = runCli(['--report', '--fixture', dir]);
      assert.equal(out.status, expected, label + ' : ' + out.stdout + out.stderr);
      if (label === 'valide') {
        const api = lintCourse('fx-bash', { root: dir, exercises: JSON.parse(fs.readFileSync(path.join(dir, 'exercises.json'), 'utf8')) });
        assert.equal(api.findings.filter((f) => f.item === 'chmod').length, 0, 'constat retiré');
        assert.equal(api.exceptions.applied, 1);
      }
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('acceptation 7 : uncovered liste php, javascript, sql, analyse avec leur nombre d\'exercices', () => {
  const r = lintAll();
  const langs = new Map(r.uncovered.map((u) => [u.language, u.exercises]));
  for (const lang of ['php', 'javascript', 'sql', 'analyse']) {
    assert.ok(langs.get(lang) > 0, lang + ' non listé');
  }
  assert.equal(r.errors.length, 0, r.errors.join(' | '));
});

test('acceptation 8 : CLI --report --out sur le catalogue réel, exit 0, moins de 60 s', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lint-w05-out-'));
  const out = path.join(dir, 'rapport.json');
  try {
    const started = Date.now();
    const run = runCli(['--report', '--out', out]);
    const elapsed = Date.now() - started;
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.ok(elapsed < 60000, 'durée ' + elapsed + ' ms');
    const json = JSON.parse(fs.readFileSync(out, 'utf8'));
    assert.ok(Array.isArray(json.findings) && Array.isArray(json.uncovered));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('option --json : sortie JSON valide sur un cours', () => {
  const run = runCli(['--json', '--course', 'b1-python']);
  assert.equal(run.status, 0, run.stderr);
  const json = JSON.parse(run.stdout);
  assert.equal(json.courses[0].course, 'b1-python');
});

test('option inconnue : exit 2', () => {
  const run = runCli(['--inconnue']);
  assert.equal(run.status, 2);
});

test('Bash : chaînes et commentaires ignorés, fonctions locales exclues', () => {
  const items = (code) => bash.extractBashCode(code).map((e) => e.item);
  assert.ok(!items('echo "for x in a b"').includes('feature:for-in'), 'for dans une chaîne');
  assert.ok(!items('echo bonjour # printf ici').includes('printf'), 'printf en commentaire');
  assert.ok(!items('f() { echo; }\nf').includes('f'), 'fonction utilisateur');
  assert.ok(items('declare -A t\nprintf "%s" x').includes('feature:declare-A'));
  assert.ok(items('[ -z "$x" ]').includes('feature:test-bracket'));
  assert.ok(!items('[ -z "$x" ]').includes('[ -z'), 'opérateur de test non compté comme option');
  assert.ok(!items('test -f x').includes('test -f'), 'test -f : pas d’option de commande');
});

test('Bash : prose sans mots ambigus, span avec vocabulaire complet', () => {
  assert.deepEqual(bash.extractBashProse('Lisez le fichier et lancez read pour lire.').map((e) => e.item), []);
  assert.ok(bash.extractBashProse('Utilisez ls -l pour voir.').some((e) => e.item === 'ls -l'));
  assert.ok(bash.extractBashSpan('read -r x').some((e) => e.item === 'read'));
});

test('pseudo : mots-clés de la grammaire, mots ordinaires ignorés, chaînes retirées', () => {
  const grammarItems = (code) => pseudo.extractPseudo(code, { isPhrase: (p) => p === 'Sinon Si' }).map((e) => e.item);
  const items = grammarItems('Pour i de 1 à n\n  Si i > 2 Alors\n    Afficher "Pour rien"\n  Sinon Si i = 1\nFinPour');
  assert.ok(items.includes('Pour') && items.includes('Si') && items.includes('Alors'));
  assert.ok(items.includes('Sinon Si'), 'phrase multi-mots');
  assert.ok(!items.includes('de') && !items.includes('à'), 'mots ordinaires');
  assert.ok(items.includes('FinPour'), 'FinPour est un mot-clé');
});

test('Python : module, builtin, méthode, mot-clé ; erreur de syntaxe signalée sans exécution', () => {
  const r = python.extractPython([
    { id: 'ok', code: 'import json\nx = int(input())\nprint(x.split())\nfor i in range(2):\n    pass\n' },
    { id: 'ko', code: 'def f(:\n' }
  ]);
  assert.equal(r.fatal, undefined);
  const ok = r.results.get('ok');
  assert.equal(ok.ok, true);
  const kinds = ok.elements.map((e) => e.kind + ':' + e.item);
  for (const k of ['module:json', 'builtin:int', 'builtin:input', 'method:split', 'builtin:print', 'keyword:for']) {
    assert.ok(kinds.includes(k), k);
  }
  assert.equal(r.results.get('ko').ok, false);
});

test('Python : interpréteur absent = erreur explicite, aucun contournement', () => {
  const r = python.extractPython([{ id: 'a', code: 'x = 1' }], { python: 'interpreteur-inexistant-w05' });
  assert.ok(r.fatal && r.fatal.includes('indisponible'), r.fatal);
});

test('lintCourse : constats dédoublonnés par (exercice, source, item), exit code selon --strict', () => {
  const r = lintCourse('b1-linux');
  const keys = r.findings.map((f) => f.exercise + '|' + f.source + '|' + f.item);
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(exitCodeOf(r), 0);
  assert.equal(exitCodeOf(r, { strict: true }), 1);
});

// --- Corrections de revue W0.5 (R-01 à R-04) ---
test('revue R-02 : un code cité pour être INTERDIT (« sans sum() ») n\'est pas exigé', () => {
  const { lintCourse } = require('../scripts/lint-course-dictates-exercise');
  const registry = { course: 'fx', lang: 'python', version: 1, review: { status: 'x' }, migrated: {}, exceptions: [], notions: [{ id: 'kw.print', kind: 'builtin', match: ['print'], chapter: 1 }] };
  const base = { id: 'fx-c1-e1', course: 'fx', chapter: 1, language: 'python', starter: 'print(1)', solution: 'print(1)', hints: [] };
  const withNeg = lintCourse('fx', { registry, exercises: [Object.assign({}, base, { brief: 'Calculez sans <code>sum()</code> ni <code>max()</code>.' })] });
  const names = withNeg.findings.map((f) => f.item);
  assert.ok(!names.includes('sum') && !names.includes('max'), JSON.stringify(names));
  const asked = lintCourse('fx', { registry, exercises: [Object.assign({}, base, { brief: 'Utilisez <code>sum()</code>.' })] });
  assert.ok(asked.findings.some((f) => f.item === 'sum'));
});

test('revue R-03 : un span Python non analysable est signalé dans unparsed', () => {
  const { lintCourse } = require('../scripts/lint-course-dictates-exercise');
  const registry = { course: 'fx', lang: 'python', version: 1, review: { status: 'x' }, migrated: {}, exceptions: [], notions: [{ id: 'kw.print', kind: 'builtin', match: ['print'], chapter: 1 }] };
  const ex = { id: 'fx-c1-e1', course: 'fx', chapter: 1, language: 'python', starter: 'print(1)', solution: 'print(1)', brief: 'Complétez <code>x = </code>.', hints: [] };
  const res = lintCourse('fx', { registry, exercises: [ex] });
  assert.ok(res.unparsed.length >= 1, JSON.stringify(res.unparsed));
});

test('revue R-04 : --out refuse d\'écraser un fichier du dépôt', () => {
  const { spawnSync } = require('node:child_process');
  const script = path.join(__dirname, '..', 'scripts', 'lint-course-dictates-exercise.js');
  const res = spawnSync(process.execPath, [script, '--report', '--course', 'b1-python', '--out', path.join(__dirname, '..', 'package.json')], { encoding: 'utf8' });
  assert.equal(res.status, 2, res.stdout + res.stderr);
  assert.match(res.stderr, /refus d'écraser/);
});

test('revue R-01 : le chapitre sentinelle de b1-linux est déclaré et rapporté « jamais enseigné »', () => {
  const reg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'server', 'content', 'b1-linux', 'notions.json'), 'utf8'));
  assert.equal(reg.review.sentinelChapter, 7);
  const { lintCourse } = require('../scripts/lint-course-dictates-exercise');
  const res = lintCourse('b1-linux');
  assert.ok(res.findings.filter((f) => f.taughtAt === 7).length === 0);
});

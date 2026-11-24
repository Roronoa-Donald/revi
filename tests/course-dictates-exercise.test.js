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
  // Vague 2 : ajout de b1-droit (analyse) et b3-linux (bash / shell-sim) au contrôle de validité des registres réels.
  for (const course of ['b1-linux', 'b1-algo', 'b1-python', 'b1-droit', 'b3-linux']) {
    const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'server', 'content', course, 'notions.json'), 'utf8'));
    const ids = new Set(require('../server/exercises').listExercises().filter((e) => e.course === course).map((e) => e.id));
    assert.deepEqual(notions.validateRegistry(reg, { exerciseIds: ids }), [], course);
  }
});

test('acceptation Vague 2 : b3-linux (bash / shell-sim + analyse) a 0 constat, 0 erreur et couvre 20/20 exercices', () => {
  // Raison de la mise à jour (2026-11-24) : lintCourse() couvre désormais aussi les exercices `analyse`
  // des cours mixtes (10 shell-sim + 10 analyse = 20 exercices contrôlés, 0 ignoré).
  const r = lintCourse('b3-linux');
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.findings, [], 'b3-linux migré (Ch.1..3) ne doit comporter aucun constat');
  assert.equal(r.checked, 20);
  assert.deepEqual(r.uncovered, []);
});

test('acceptation Vague 2 : b1-droit (analyse) a 0 constat, 0 erreur et 0 mention Bash/Python sur ses pages', () => {
  const r = lintCourse('b1-droit');
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.findings, [], 'b1-droit migré (Ch.1..6) ne doit comporter aucun constat');
  assert.equal(r.checked, 36);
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
  // Vague 2 : `ln -s` était signalé dans le texte de lx-c2-e3 (liens), placé au chapitre 2 alors que `ln` est enseigné au chapitre 3.
  // Cet atelier est maintenant au chapitre 6 : la violation est corrigée, et le contrôle devient son contraire. Le repérage dans le
  // texte reste prouvé par `printf` et `feature:pattern-removal`, jamais enseignés mais cités dans les indices d'ateliers.
  // Vague 2 (chapitre 4) : `ls -l` et `chmod` (enseignés au chapitre 6) étaient cités dans les ateliers lx-c4-e1..e3 (scripts chmod), alors classés
  // au chapitre 4 ; ces ateliers sont désormais au chapitre 6 : la violation est corrigée, le contrôle devient son contraire (raison : le contenu a
  // changé de chapitre, la détection dans le texte reste prouvée).
  for (const item of ['printf', 'feature:pattern-removal']) {
    assert.ok(r.findings.some((f) => f.item === item && TEXT.has(f.source)), item + ' signalé dans le texte');
  }
  for (const item of ['ls -l', 'chmod']) {
    assert.ok(!r.findings.some((f) => f.item === item && ['lx-c4-e1', 'lx-c4-e2', 'lx-c4-e3'].includes(f.exercise) && TEXT.has(f.source)), item + ' n’est plus cité avant le chapitre 6 par lx-c4-e1..e3');
  }
  assert.ok(!r.findings.some((f) => f.item === 'ln -s' && f.exercise === 'lx-c2-e3'), 'lx-c2-e3 (liens) n’est plus avant le chapitre où ln est enseigné');
  const f = r.findings.find((x) => x.item === 'feature:for-in');
  assert.equal(f.taughtAt, null); // chapitre sentinelle 7 (absent des 6 chapitres réels) = jamais enseigné
  assert.equal(f.blocking, false);
});

test('acceptation 2 : b1-python a 0 constat (json enseigné au Ch.5) et le linter signale un module non enseigné sur fixture synthétique', () => {
  // Vague 2 : b1-python est reconstruit au gabarit V2 (Ch.1..6 migrés) et enseigne désormais le module json au Ch.5
  // avant py-c5-e3 (et py-c1-e1 sans def, py-c3-e1 déplacé au Ch.4, py-c3-e2 sans try). L'ancien contrôle positif
  // sur py-c5-e3 devient son contraire (0 constat sur b1-python) et la détection d'un module jamais enseigné
  // est prouvée sur une fixture Python synthétique isolée.
  const r = lintCourse('b1-python');
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.findings, [], 'b1-python migré (Ch.1..6) ne doit plus comporter aucun constat');

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'w05-py-mod-'));
  try {
    fs.mkdirSync(path.join(tmp, 'server/content/fx-py'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'server/content/fx-py/notions.json'), JSON.stringify({
      course: 'fx-py', lang: 'python', version: 1,
      migrated: { '5': true },
      notions: [{ id: 'py.print', kind: 'command', match: ['print'], chapter: 1 }]
    }));
    const det = lintCourse('fx-py', {
      root: tmp,
      exercises: [{
        id: 'fx-c5-e3', course: 'fx-py', chapter: 5, language: 'python',
        starter: 'import json\n', solution: 'import json\nprint(json.dumps({}))\n',
        brief: '', goal: '', hints: [], takeaway: ''
      }]
    });
    assert.deepEqual(det.errors, []);
    const f = det.findings.find((x) => x.exercise === 'fx-c5-e3' && x.item === 'json');
    assert.ok(f, 'json signalé sur fixture');
    assert.equal(f.kind, 'module');
    assert.equal(f.taughtAt, null);
    assert.equal(f.blocking, true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('acceptation 3 : b1-algo a 0 langage-interdit python/pascal et le linter les détecte sur fixture synthétique', () => {
  // Vague 2 : tous les chapitres (Ch.1..10) et pages transverses de b1-algo sont désormais en pseudo-code pur (Décision 2) ;
  // l'ancien contrôle positif sur les pages historiques devient son contraire (0 violation dans b1-algo),
  // et la détection de python/pascal sur page est prouvée sur une fixture synthétique isolée.
  const r = lintCourse('b1-algo');
  assert.deepEqual(r.errors, []);
  const forbidden = r.findings.filter((f) => f.kind === 'langage-interdit');
  assert.deepEqual(forbidden, [], 'b1-algo ne doit plus contenir aucune mention python ou pascal');

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'w05-lang-'));
  try {
    fs.mkdirSync(path.join(tmp, 'server/content/fx-algo'), { recursive: true });
    fs.mkdirSync(path.join(tmp, 'fx-algo/chapitres'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'server/content/fx-algo/notions.json'), JSON.stringify({
      course: 'fx-algo', lang: 'pseudo', version: 1,
      migrated: { '1': true },
      forbidden: { languages: ['python', 'pascal'], scope: 'pages-et-labs' },
      notions: []
    }));
    fs.writeFileSync(path.join(tmp, 'fx-algo/chapitres/chapitre1.html'),
      '<main><p>Traduction Python : print(1)</p><p>En Pascal : writeln(1);</p></main>');
    const det = lintCourse('fx-algo', { root: tmp, exercises: [] });
    assert.deepEqual(det.errors, []);
    const hits = det.findings.filter((f) => f.kind === 'langage-interdit' && f.source === 'page');
    assert.ok(hits.some((f) => f.language === 'python'), 'python détecté sur fixture');
    assert.ok(hits.some((f) => f.language === 'pascal'), 'pascal détecté sur fixture');
    for (const f of hits) assert.ok(f.file.startsWith('fx-algo/') && f.line > 0, f.file);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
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

test('terminal simulé (Vague 1) : séance de l\'exemple, commandes attendues par les tests d\'état et commandes autorisées sont contrôlées', () => {
  // Raison de la mise à jour (2026-11-23) : `b3-linux` ajoute 10 exercices `shell-sim` au catalogue
  // en plus des 22 de `b1-linux` ; on vérifie la couverture `shell-sim` sur les deux cours.
  const allShellSim = require('../server/exercises').listExercises().filter((e) => e.language === 'shell-sim');
  const real = allShellSim.filter((e) => e.course === 'b1-linux');
  const realB3 = allShellSim.filter((e) => e.course === 'b3-linux');
  assert.ok(real.length >= 3, 'les exercices terminal du catalogue b1-linux sont couverts');
  assert.equal(realB3.length, 10, 'les 10 exercices terminal de b3-linux sont couverts');
  const reference = lintCourse('b1-linux', { exercises: real });
  assert.equal(reference.checked, real.length, 'le terminal simulé b1-linux n\'est plus « non couvert »');
  assert.deepEqual(reference.findings.filter((f) => f.blocking), [], 'les exercices terminal b1-linux n\'utilisent que des notions enseignées');
  const refB3 = lintCourse('b3-linux', { exercises: realB3 });
  assert.equal(refB3.checked, realB3.length, 'le terminal simulé b3-linux n\'est plus « non couvert »');
  assert.deepEqual(refB3.findings.filter((f) => f.blocking), [], 'les exercices terminal b3-linux n\'utilisent que des notions enseignées');

  // Contrôle négatif : une commande jamais enseignée à ce chapitre est signalée dans CHACUNE des sources propres au terminal.
  const base = real.find((e) => e.id === 'lx-c1-e6');
  const bad = {
    ...base,
    solution: 'whoami\ncp a b\n',
    examples: [{ stdin: '', expected: 'tom@debian:~$ chmod 755 x\ntom@debian:~$ whoami\ntom' }],
    tests: [{ expected: 'x', state: { expectCmds: ['whoami', 'rm -r a'] } }],
    machine: { allow: ['whoami', 'mv'] }
  };
  const findings = lintCourse('b1-linux', { exercises: [bad] }).findings.filter((f) => f.chapter === 1);
  assert.ok(has(findings, 'lx-c1-e6', 'chmod', 'example'), 'séance de l\'exemple');
  assert.ok(has(findings, 'lx-c1-e6', 'rm', 'state'), 'commandes attendues par un test d\'état');
  assert.ok(has(findings, 'lx-c1-e6', 'mv', 'machine'), 'commandes autorisées de la machine');
  assert.ok(has(findings, 'lx-c1-e6', 'cp', 'solution'), 'solution');
  assert.ok(findings.every((f) => f.blocking), 'chapitre migré : bloquant');
});

test('terminal simulé (relecture) : allow d\'un test ou d\'un exemple, invite root « # » et chemin avec espaces sont aussi contrôlés', () => {
  const base = require('../server/exercises').listExercises().find((e) => e.id === 'lx-c1-e6');
  const probe = (patch) => lintCourse('b1-linux', { exercises: [{ ...base, ...patch }] }).findings.filter((f) => f.chapter === 1);
  assert.ok(has(probe({ tests: [{ expected: 'x', machine: { allow: ['whoami', 'chmod'] } }] }), 'lx-c1-e6', 'chmod', 'machine'), 'allow d\'un test');
  assert.ok(has(probe({ examples: [{ stdin: '', expected: 'x', machine: { allow: ['chmod'] } }] }), 'lx-c1-e6', 'chmod', 'machine'), 'allow d\'un exemple');
  assert.ok(has(probe({ examples: [{ stdin: '', expected: 'root@debian:~# chmod 755 x\nroot@debian:~# whoami\nroot' }] }), 'lx-c1-e6', 'chmod', 'example'), 'invite root #');
  assert.ok(has(probe({ examples: [{ stdin: '', expected: 'tom@debian:/home/tom/mon dossier$ chmod 755 x' }] }), 'lx-c1-e6', 'chmod', 'example'), 'chemin avec espace');
});

test('linter bash : les options de sudo et un sudo imbriqué ne masquent plus la commande lancée (revue indépendante Ch.5, R-01)', () => {
  const items = (code) => bash.extractBashCode(code).map((e) => e.item);
  assert.ok(items('sudo -u bob rm x').includes('sudo -u'), 'l\'option « sudo -u » est relevée (hors registre : violation)');
  assert.ok(items('sudo sudo useradd -m x').includes('useradd'), 'un sudo imbriqué est déballé');
  assert.ok(items('sudo useradd -m x').includes('useradd -m'));
});

// Vague 2 (b1-linux Ch.6, chapitre migré) : registre « legacy ». Les 18 ateliers Bash historiques (classés au chapitre 6) citent read, if, for…
// (chapitre sentinelle 7) : leurs constats restent RAPPORTÉS mais ne bloquent pas. Garde-fous testés : exemption explicite et motivée,
// limitée aux exercices Bash existants du cours ; aucun exercice V2 (terminal simulé, grille) n'en bénéficie.
test('legacy : les ateliers historiques sont rapportés sans bloquer ; un chapitre 6 migré bloque pour tout autre exercice', () => {
  const dir = tempFixture('chapitre2', (reg) => { reg.migrated = { 1: true, 2: true }; });
  try {
    const blocked = runCli(['--report', '--fixture', dir]);
    assert.equal(blocked.status, 1, 'sans exemption, le constat sur fx-c1-e2 (chapitre 2 migré) bloque');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  const exempted = tempFixture('chapitre2', (reg) => {
    reg.migrated = { 1: true, 2: true };
    reg.legacy = { reason: 'Atelier historique de test, conservé tel quel (identifiant figé).', exercises: ['fx-c1-e2'] };
  });
  try {
    const r = lintCourse('fx-bash', { root: exempted, exercises: JSON.parse(fs.readFileSync(path.join(exempted, 'exercises.json'), 'utf8')) });
    assert.deepEqual(r.errors, []);
    const own = r.findings.filter((f) => f.exercise === 'fx-c1-e2');
    assert.ok(own.length >= 1, 'les constats restent rapportés');
    assert.ok(own.every((f) => f.legacy === true && f.blocking === false), 'marqués legacy, non bloquants');
    assert.ok(r.findings.filter((f) => f.exercise !== 'fx-c1-e2').every((f) => !f.legacy), 'les autres exercices ne sont pas exemptés');
    const cli = runCli(['--report', '--fixture', exempted]);
    assert.equal(cli.status, 0, cli.stdout + cli.stderr);
    assert.match(cli.stdout, /\[ATELIER HISTORIQUE\]/);
  } finally {
    fs.rmSync(exempted, { recursive: true, force: true });
  }
});

test('legacy : exemption refusée (erreur, exit 1) sans raison, pour un exercice inconnu ou qui n\'est pas un atelier Bash', () => {
  const exercises = JSON.parse(fs.readFileSync(path.join(FIXTURES, 'chapitre2', 'exercises.json'), 'utf8'));
  const bad = [
    ['sans raison', { exercises: ['fx-c1-e2'] }, /raison/],
    ['liste absente', { reason: 'x' }, /raison/],
    ['exercice inconnu', { reason: 'Test', exercises: ['fx-c9-e9'] }, /inconnu/],
    ['langage autre que Bash', { reason: 'Test', exercises: ['fx-c1-e2'] }, /n'est pas un atelier Bash/]
  ];
  for (const [label, legacy, expected] of bad) {
    const dir = tempFixture('chapitre2', (reg) => { reg.legacy = legacy; });
    try {
      const list = label === 'langage autre que Bash' ? exercises.map((e) => (e.id === 'fx-c1-e2' ? { ...e, language: 'analyse' } : e)) : exercises;
      const r = lintCourse('fx-bash', { root: dir, exercises: list });
      assert.ok(r.errors.some((e) => expected.test(e)), label + ' : ' + JSON.stringify(r.errors));
      assert.equal(exitCodeOf({ errors: r.errors, findings: r.findings }), 1, label);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('legacy : sur b1-linux, aucun exercice V2 n\'est exempté et le chapitre 6 migré ne bloque que par ses exercices V2', () => {
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'server', 'content', 'b1-linux', 'notions.json'), 'utf8'));
  assert.equal(reg.migrated['6'], true);
  assert.equal(reg.legacy.exercises.length, 18);
  assert.ok(reg.legacy.exercises.every((id) => /^lx-c[1-6]-e[1-3]$/.test(id)), 'uniquement les 18 ateliers historiques');
  const r = lintCourse('b1-linux');
  assert.deepEqual(r.errors, []);
  assert.ok(r.findings.length >= 1 && r.findings.every((f) => f.legacy === true && f.blocking === false), 'tous les constats sont des ateliers historiques');
  const v2 = require('../server/exercises').listExercises().filter((e) => e.course === 'b1-linux' && /^lx-c6-e(4|5|6|7|8|9|1[0-3])$/.test(e.id));
  assert.equal(v2.length, 10);
  assert.ok(v2.every((e) => !reg.legacy.exercises.includes(e.id) && e.language !== 'shell'));
});

test('lint : l\'exemption « legacy » refuse un exercice V2 (position ou contrat), même écrit en Bash (revue indépendante Ch.6, constat 2)', () => {
  const exercises = JSON.parse(fs.readFileSync(path.join(FIXTURES, 'chapitre2', 'exercises.json'), 'utf8'));
  for (const marker of [{ position: 1 }, { contract: { level: 'guidé' } }]) {
    const dir = tempFixture('chapitre2', (reg) => { reg.legacy = { reason: 'Test', exercises: ['fx-c1-e2'] }; });
    try {
      const list = exercises.map((e) => (e.id === 'fx-c1-e2' ? { ...e, ...marker } : e));
      const r = lintCourse('fx-bash', { root: dir, exercises: list });
      assert.ok(r.errors.some((e) => /exercice V2/.test(e)), JSON.stringify(marker) + ' : ' + JSON.stringify(r.errors));
      assert.equal(exitCodeOf({ errors: r.errors, findings: r.findings }), 1);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('cours mixtes : tous les exercices analyse des 5 cours dotés d\'un registre sont contrôlés (0 ignoré)', () => {
  const expected = { 'b1-algo': 83, 'b1-droit': 36, 'b1-linux': 80, 'b1-python': 48, 'b3-linux': 20 };
  for (const [course, count] of Object.entries(expected)) {
    const r = lintCourse(course);
    assert.deepEqual(r.errors, [], course);
    assert.equal(r.checked, count, course + ' checked');
    assert.deepEqual(r.uncovered, [], course + ' uncovered doit être vide');
    const blocking = r.findings.filter((f) => f.blocking);
    assert.deepEqual(blocking, [], course + ' ne doit avoir aucun constat bloquant');
  }
});

test('cours mixtes : une notion ou commande ultérieure dans un exercice analyse est détectée et bloquante (bash, pseudo, python + reg.langs)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'w05-mixed-'));
  try {
    // 1. Cours mixte bash + analyse : commande `chage` (Ch.2) et concept `visudo` (Ch.3) cités dans un exercice analyse du Ch.1
    fs.mkdirSync(path.join(tmp, 'server/content/fx-mix-bash'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'server/content/fx-mix-bash/notions.json'), JSON.stringify({
      course: 'fx-mix-bash', lang: 'bash', langs: ['bash', 'analyse'], version: 1,
      migrated: { '1': true },
      notions: [
        { id: 'cmd.id', kind: 'command', match: ['id'], chapter: 1 },
        { id: 'cmd.chage', kind: 'command', match: ['chage'], chapter: 2 },
        { id: 'concept.visudo', kind: 'concept', match: ['visudo', '/etc/sudoers'], chapter: 3 }
      ]
    }));
    const rBash = lintCourse('fx-mix-bash', {
      root: tmp,
      exercises: [{
        id: 'fmb-c1-e1', course: 'fx-mix-bash', chapter: 1, language: 'analyse',
        brief: '<p>Exécutez <code>chage -M 90</code> puis vérifiez visudo dans /etc/sudoers.</p>',
        goal: '', hints: [], takeaway: '', starter: '[Cas 1]\nA_COMPLETER', solution: '[Cas 1]\n90'
      }]
    });
    assert.deepEqual(rBash.errors, []);
    assert.equal(rBash.checked, 1);
    assert.deepEqual(rBash.uncovered, []);
    assert.ok(rBash.findings.some((f) => f.item === 'chage' && f.blocking === true && f.taughtAt === 2), 'chage bloquant');
    assert.ok(rBash.findings.some((f) => f.item === 'visudo' && f.blocking === true && f.taughtAt === 3), 'visudo bloquant');
    assert.ok(rBash.findings.some((f) => f.item === '/etc/sudoers' && f.blocking === true && f.taughtAt === 3), '/etc/sudoers. en fin de phrase bloquant');

    // 2. Cours mixte python + analyse : `json` (Ch.5) + module `sqlite3` (absent du registre) dans <code> d'un exercice analyse du Ch.1
    fs.mkdirSync(path.join(tmp, 'server/content/fx-mix-py'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'server/content/fx-mix-py/notions.json'), JSON.stringify({
      course: 'fx-mix-py', lang: 'python', version: 1,
      migrated: { '1': true },
      notions: [
        { id: 'py.print', kind: 'command', match: ['print'], chapter: 1 },
        { id: 'py.json', kind: 'command', match: ['json'], chapter: 5 }
      ]
    }));
    const rPy = lintCourse('fx-mix-py', {
      root: tmp,
      exercises: [{
        id: 'fmp-c1-e1', course: 'fx-mix-py', chapter: 1, language: 'analyse',
        brief: '<p>Indiquez le rôle de <code>json.load(f)</code> et de <code>import sqlite3</code>.</p>',
        goal: '', hints: [], takeaway: '', starter: '[Cas 1]\nA_COMPLETER', solution: '[Cas 1]\ndict'
      }]
    });
    assert.deepEqual(rPy.errors, []);
    assert.equal(rPy.checked, 1);
    assert.ok(rPy.findings.some((f) => f.item === 'json' && f.blocking === true && f.taughtAt === 5), 'json bloquant');
    assert.ok(rPy.findings.some((f) => f.item === 'sqlite3' && f.blocking === true && f.taughtAt === null), 'module Python jamais enseigné détecté');

    // 3. Cours mixte pseudo + analyse : `TantQue` (Ch.5) en <pre>, `Tableau` (Ch.6) dans starter brut et `ET` (Ch.3) en prose
    fs.mkdirSync(path.join(tmp, 'server/content/fx-mix-pseudo'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'server/content/fx-mix-pseudo/notions.json'), JSON.stringify({
      course: 'fx-mix-pseudo', lang: 'pseudo', version: 1,
      migrated: { '1': true },
      notions: [
        { id: 'kw.ecrire', kind: 'construct', match: ['Écrire'], chapter: 1 },
        { id: 'concept.log', kind: 'concept', match: ['ET', 'OU'], chapter: 3 },
        { id: 'kw.tantque', kind: 'construct', match: ['TantQue', 'FinTantQue'], chapter: 5 },
        { id: 'kw.tableau', kind: 'construct', match: ['Tableau'], chapter: 6 }
      ]
    }));
    const rPseudo = lintCourse('fx-mix-pseudo', {
      root: tmp,
      exercises: [{
        id: 'fmps-c1-e1', course: 'fx-mix-pseudo', chapter: 1, language: 'analyse',
        brief: '<p>Tracez avec ET :</p><pre>TantQue n &gt; 0 Faire\n  Écrire n\nFinTantQue</pre>',
        goal: '', hints: [], takeaway: '',
        starter: '[Cas 1]\nTableau T[1..5] : Entiers\nA_COMPLETER',
        solution: '[Cas 1]\n0'
      }]
    });
    assert.deepEqual(rPseudo.errors, []);
    assert.equal(rPseudo.checked, 1);
    assert.ok(rPseudo.findings.some((f) => f.item === 'TantQue' && f.blocking === true && f.taughtAt === 5), 'TantQue bloquant');
    assert.ok(rPseudo.findings.some((f) => f.item === 'Tableau' && f.blocking === true && f.taughtAt === 6), 'Tableau dans starter brut bloquant');
    assert.ok(rPseudo.findings.some((f) => f.item === 'ET' && f.blocking === true && f.taughtAt === 3), 'concept ET (2 lettres majuscules) bloquant');

    // 4. Revue indépendante : PKG_CONTEXT ne masque JAMAIS une commande après ponctuation
    const { extractBashProse } = require('../scripts/lib/lint/bash');
    assert.deepEqual(extractBashProse('Exécutez apt full-upgrade tree'), []);
    const afterPunct = extractBashProse('Installez les paquets. chmod 755 fichier ; après apt update, grep motif');
    assert.ok(afterPunct.some((e) => e.kind === 'command' && e.item === 'chmod'), 'chmod après point détecté');
    assert.ok(afterPunct.some((e) => e.kind === 'command' && e.item === 'grep'), 'grep après virgule détecté');

    // 5. Revue indépendante : reg.langs multi-langages respecte la casse de chaque unit.lang
    fs.mkdirSync(path.join(tmp, 'server/content/fx-mix-case'), { recursive: true });
    fs.writeFileSync(path.join(tmp, 'server/content/fx-mix-case/notions.json'), JSON.stringify({
      course: 'fx-mix-case', lang: 'pseudo', langs: ['pseudo', 'bash'], version: 1,
      migrated: { '1': true },
      notions: [
        { id: 'cmd.chmod', kind: 'command', match: ['chmod'], chapter: 1 },
        { id: 'opt.chmod-r', kind: 'option', match: ['chmod -r'], chapter: 1 },
        { id: 'opt.chmod-R', kind: 'option', match: ['chmod -R'], chapter: 2 }
      ]
    }));
    const rCase = lintCourse('fx-mix-case', {
      root: tmp,
      exercises: [{
        id: 'fmc-c1-e1', course: 'fx-mix-case', chapter: 1, language: 'shell',
        brief: '<p>Modifiez récursivement.</p>',
        goal: '', hints: [], takeaway: '',
        starter: 'chmod -R 755 dossier\n', solution: 'chmod -R 755 dossier\n'
      }]
    });
    assert.ok(rCase.findings.some((f) => f.item === 'chmod -R' && f.blocking === true && f.taughtAt === 2), 'chmod -R reste sensible à la casse en bash');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

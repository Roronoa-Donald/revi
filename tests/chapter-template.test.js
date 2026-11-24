'use strict';

/** W0.8 : gabarit de chapitre V2 (validateur, matrice, rendu, CSS, QCM G8, hook course-kit). */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const T = require('../scripts/chapter-template');
const kit = require('../scripts/course-kit');
const { checkQcm } = require('../scripts/check-qcm-quality');
const { validateRegistry } = require('../scripts/lib/notions-registry');
const F = require('./fixtures/template-chapter');

const clone = (v) => JSON.parse(JSON.stringify(v));
const run = (ch, exercises = F.exercises, registry = F.registry) =>
  T.validateChapterContract(ch, { registry, exercises, chapterNumber: F.chapter.n });

/** Applique une mutation sur des copies et renvoie les erreurs. */
function mutate(fn) {
  const ch = clone(F.chapter);
  const exercises = clone(F.exercises);
  const registry = clone(F.registry);
  fn({ ch, exercises, registry });
  return run(ch, exercises, registry).errors;
}

function expectCriterion(criterion, fn) {
  const errors = mutate(fn);
  const hit = errors.filter((e) => e.criterion === criterion);
  assert.ok(hit.length > 0, 'critère ' + criterion + ' attendu, reçu : ' + JSON.stringify(errors));
}

const LETTERS = ['A', 'B', 'C', 'D'];

test('la fixture est un registre valide et passe le contrat sans erreur', () => {
  assert.deepEqual(validateRegistry(F.registry), []);
  const { errors, matrix } = run(F.chapter);
  assert.deepEqual(errors, []);
  assert.equal(matrix.length, 3);
});

test('critère 1 : prérequis absent du registre', () => {
  expectCriterion('1', ({ ch }) => { ch.before.prereqs[0].notion = 'thermo.absent'; });
});

test('critère 2 : moins de 3 objectifs, objectif sans lien, lien inexistant', () => {
  expectCriterion('2', ({ ch }) => { ch.objectives = ch.objectives.slice(0, 2); });
  expectCriterion('2', ({ ch }) => { ch.objectives[0].covers = []; });
  expectCriterion('2', ({ ch }) => { ch.objectives[0].covers = ['zz9']; });
});

test('critère 2 : plus de 5 objectifs', () => {
  expectCriterion('2', ({ ch }) => {
    const extra = { text: 'Objectif supplémentaire.', covers: ['q1'] };
    ch.objectives = ch.objectives.concat([extra, extra, extra]);
  });
});

test('critère 3 : notion utilisée dans un bloc antérieur à son explication', () => {
  expectCriterion('3', ({ ch }) => { ch.blocks[0].practice = ['th3-e1', 'th3-e2']; });
});

test('critère 3 : explication vide, notion introduite sans bloc', () => {
  expectCriterion('3', ({ ch }) => { ch.blocks[0].explanation = ''; });
  expectCriterion('3', ({ ch }) => { ch.blocks[1].notions = ['thermo.hysteresis']; });
});

test('critère 4 : exemple résolu à une seule étape', () => {
  expectCriterion('4', ({ ch }) => { ch.blocks[1].worked.steps = ch.blocks[1].worked.steps.slice(0, 1); });
});

test('critère 5 : piège sans source', () => {
  expectCriterion('5', ({ ch }) => { ch.blocks[0].pitfall.source = ''; });
});

test('critère 6 : mnémonique vide', () => {
  expectCriterion('6', ({ ch }) => { ch.blocks[1].mnemonic = ''; });
});

test('critère 8 : distracteur sans réfutation, réfutation sur la bonne réponse, option manquante, answer invalide', () => {
  expectCriterion('8', ({ ch }) => { delete ch.questions[1].refutations['2']; });
  expectCriterion('8', ({ ch }) => { ch.questions[0].refutations['0'] = 'Réfutation fournie pour la bonne réponse.'; });
  expectCriterion('8', ({ ch }) => { ch.questions[2].opts = ch.questions[2].opts.slice(0, 3); });
  expectCriterion('8', ({ ch }) => { ch.questions[3].answer = 7; });
});

test('critère 9 : level invalide, notions vides, notion hors registre, notion introduite plus tard', () => {
  expectCriterion('9', ({ exercises }) => { exercises[0].level = 'expert'; });
  expectCriterion('9', ({ exercises }) => { exercises[1].notions = []; });
  expectCriterion('9', ({ exercises }) => { exercises[0].notions = ['thermo.absent']; });
  expectCriterion('9', ({ registry }) => { registry.notions.find((n) => n.id === 'thermo.seuil').chapter = 4; });
});

test('critère 9 : notion Évaluée sans Pratiquée', () => {
  // Exercice e2 passé en autonome : hystérésis n\'est plus pratiquée (aucun guidé ou semi-guidé).
  const errors = mutate(({ exercises }) => { exercises[1].level = 'autonome'; });
  assert.ok(errors.some((e) => e.criterion === '9' && /hysteresis/.test(e.message)), JSON.stringify(errors));
});

test('critère 10 : champ success vide, énoncé réduit à « Cas N », « lisez l\'entrée standard » hors programme', () => {
  expectCriterion('10', ({ exercises }) => { exercises[2].success = ''; });
  expectCriterion('10', ({ exercises }) => { exercises[0].expected = 'Cas 1'; });
  expectCriterion('10', ({ exercises }) => { exercises[1].context = 'Question 2'; });
  expectCriterion('10', ({ exercises }) => {
    exercises[1].given = 'Lisez l’entrée standard, puis répondez.';
  });
});

test('matrice Notion : valeurs attendues pour la fixture', () => {
  const { matrix } = run(F.chapter);
  const byId = Object.fromEntries(matrix.map((r) => [r.id, r]));
  for (const id of ['thermo.seuil', 'thermo.hysteresis', 'thermo.cycle']) {
    assert.deepEqual(byId[id], { id, introduite: true, expliquee: true, illustree: true, pratiquee: true, evaluee: true });
  }
  const rendered = T.renderNotionMatrix(matrix);
  assert.match(rendered, /<caption>[^<]+<\/caption>/);
  assert.equal((rendered.match(/<th scope="col">/g) || []).length, 6);
  assert.equal((rendered.match(/<th scope="row">/g) || []).length, 3);
  assert.ok(rendered.includes('>oui<'));
  assert.ok(!rendered.includes('<script'));
});

test('rendu V2 : ordre des sections A.3 et QCM conforme', () => {
  const html = T.renderChapterV2(F.course, F.chapter, { registry: F.registry, exercises: F.exercises });
  const order = [
    'id="avant-de-commencer"', 'id="objectifs"', 'id="bloc-1"', 'id="bloc-2"',
    'id="carte-memo"', 'id="qcm"', 'id="matrice"'
  ].map((m) => {
    const idx = html.indexOf(m);
    assert.ok(idx >= 0, 'section absente : ' + m);
    return idx;
  });
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(html.startsWith('<link rel="stylesheet" href="/assets/css/chapter-template.css">'));
  // Ancre QCM pour generate-code-labs.js : deux espaces devant <h2>N. QCM
  assert.match(html, /  <h2>\d+\. QCM/);
});

test('rendu V2 : data-correct unique par question, trois réfutations par question dans .q__exp', () => {
  const html = T.renderChapterV2(F.course, F.chapter, { registry: F.registry, exercises: F.exercises });
  const blocks = html.split('<div class="q" id="').slice(1);
  assert.equal(blocks.length, 4);
  for (const b of blocks) {
    assert.equal((b.match(/data-correct="1"/g) || []).length, 1);
    const exp = b.slice(b.indexOf('<div class="q__exp">'));
    const refut = exp.slice(exp.indexOf('<ul class="q__refut">'), exp.indexOf('</ul>'));
    assert.equal((refut.match(/<li>/g) || []).length, 3);
  }
});

test('rendu V2 : aucune balise script issue des données', () => {
  const ch = clone(F.chapter);
  ch.blocks[0].explanation = '<script>alert(1)</script><p>Texte</p>';
  ch.questions[0].stem = '<script>alert(2)</script> Question';
  ch.objectives[0].text = '<img src=x onerror=alert(3)>';
  const html = T.renderChapterV2(F.course, ch, { registry: F.registry, exercises: F.exercises });
  assert.ok(!/<script/i.test(html), 'balise script exécutable trouvée');
});

test('checklist A.6 : 14 lignes « [ ] »', () => {
  const md = T.a6Checklist('fixture-thermostat', 3);
  const lines = md.split('\n').filter((l) => l.startsWith('[ ] '));
  assert.equal(lines.length, 14);
  assert.match(md, /^# Checklist A\.6/);
});

test('critère G8 : la fixture passe check-qcm-quality (appel direct et CLI)', () => {
  // Format V2 brut (opts + réfutations par index), sans adaptateur.
  const g8 = F.chapter.questions.map((q, i) => ({ id: 'q' + (i + 1), opts: q.opts, answer: q.answer, refutations: q.refutations }));
  assert.equal(checkQcm(g8, null, null).ok, true);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rd-w08-g8-'));
  const file = path.join(dir, 'qcm.json');
  fs.writeFileSync(file, JSON.stringify(g8));
  const res = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'check-qcm-quality.js'), file], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stdout, /G8 : OK/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('hook course-kit : template 2 délègue, sans template le chemin historique reste utilisé', () => {
  const v2 = clone(F.chapter);
  v2.exercises = F.exercises;
  const course = Object.assign({}, F.course, { registry: F.registry });
  const viaHook = kit.chapter(course, v2);
  assert.equal(viaHook, T.renderChapterV2(course, v2));
  assert.ok(viaHook.includes('<!-- labs-anchor -->'));
  // Chapitre sans template : le chemin historique ne doit pas produire les blocs V2.
  const legacy = { n: 1, title: 'Ancien', situation: 'x', objectives: ['a'], sections: [], questions: [], pitfalls: [], method: [], summary: [], checklist: [], mastery: [] };
  assert.ok(!kit.chapter(F.course, legacy).includes('tpl-block'));
});

test('R-02 : registre introuvable ou contrat violé => la génération LÈVE (pas de page silencieuse)', () => {
  const v2 = clone(F.chapter);
  v2.exercises = F.exercises;
  assert.throws(() => kit.chapter(F.course, v2), /registre notions\.json introuvable/);
  const bad = clone(v2);
  bad.objectives = bad.objectives.slice(0, 2);
  const course = Object.assign({}, F.course, { registry: F.registry });
  assert.throws(() => kit.chapter(course, bad), /contrat non respecté.*\[2\]/);
  assert.match(T.renderChapterV2(F.course, v2, { allowNoRegistry: true, exercises: F.exercises }), /Matrice Notion non générée/);
});

test('R-01 : mode sécurisé (examen) : aucune bonne réponse, explication ni réfutation dans le DOM', () => {
  const html = T.renderChapterV2(F.course, F.chapter, { registry: F.registry, exercises: F.exercises, secure: true });
  assert.ok(!html.includes('data-correct'));
  assert.ok(!html.includes('q__refut'));
  assert.match(html, /<div class="qcm" data-secure="1">/);
  assert.ok(html.includes('<div class="q__exp" data-secure="1"></div>'));
  for (const q of F.chapter.questions) {
    assert.ok(!html.includes(q.exp));
    for (const r of Object.values(q.refutations)) assert.ok(!html.includes(r));
  }
  // Entraînement : le comportement reste inchangé.
  const train = T.renderChapterV2(F.course, F.chapter, { registry: F.registry, exercises: F.exercises });
  assert.ok(train.includes('data-correct="1"'));
});

test('R-03 : generate-code-labs place les exercices APRÈS le QCM pour un chapitre V2', () => {
  const html = T.renderChapterV2(F.course, F.chapter, { registry: F.registry, exercises: F.exercises });
  const marker = '<!-- labs-anchor -->';
  assert.ok(html.indexOf(marker) > html.indexOf('id="qcm"'));
  assert.ok(html.indexOf(marker) < html.indexOf('id="matrice"'));
  // Le QCM se ferme avant le marqueur : aucune section de labs ne peut s'imbriquer dans la section QCM.
  const qcmEnd = html.indexOf('</section>', html.indexOf('id="qcm"'));
  assert.ok(qcmEnd !== -1 && qcmEnd < html.indexOf(marker));
  // Exécution réelle du générateur sur la page V2 (cours b1-linux, chapitre 1 : exercices du catalogue).
  const labs = require('../scripts/generate-code-labs');
  const out = labs.transformChapter('<html><head></head><body>\n' + html + '\n</body></html>', 'b1-linux', 1);
  const iQcm = out.indexOf('id="qcm"');
  const iEx = out.indexOf('id="exercices"');
  const iMat = out.indexOf('id="matrice"');
  assert.ok(iQcm !== -1 && iEx !== -1 && iMat !== -1);
  assert.ok(iQcm < iEx && iEx < iMat, 'ordre A.3 : QCM, exercices, matrice');
  const qcmClose = out.indexOf('</section>', iQcm);
  assert.ok(qcmClose < iEx, 'les exercices ne sont pas imbriqués dans la section QCM');
  // Idempotence : un second passage ne duplique rien.
  const twice = labs.transformChapter(out, 'b1-linux', 1);
  assert.equal(twice, out);
});

test('CSS : sélecteurs requis présents, pas de couleur en dur hors var(), thème sombre présent', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets', 'css', 'chapter-template.css'), 'utf8');
  for (const sel of ['.tpl-before', '.tpl-block', '.tpl-worked', '.tpl-pitfall', '.tpl-memo', '.q__refut', '.tpl-matrix']) {
    assert.ok(css.includes(sel), 'sélecteur absent : ' + sel);
  }
  assert.ok(css.includes('[data-theme="dark"]'));
  const decls = css.replace(/\/\*[\s\S]*?\*\//g, '').match(/(?:^|[;{\s])(color|background(?:-color)?)\s*:\s*[^;}]+/gm) || [];
  for (const d of decls) {
    assert.ok(d.includes('var('), 'couleur en dur sans var( : ' + d.trim());
  }
});

test('aucun emoji dans les fichiers livrés', () => {
  const files = [
    'scripts/chapter-template.js',
    'scripts/render-test-chapter.js',
    'assets/css/chapter-template.css',
    'tests/fixtures/template-chapter.js',
    'tests/chapter-template.test.js'
  ];
  const emoji = /\p{Extended_Pictographic}/u;
  for (const f of files) {
    assert.ok(!emoji.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), 'emoji dans ' + f);
  }
});

test('render-test-chapter : écrit la page hors dépôt, sans script issu des données', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rd-w08-render-'));
  const res = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'render-test-chapter.js'), dir], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
  const file = res.stdout.trim();
  assert.equal(file, path.join(dir, 'index.html'));
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(html.includes('href="chapter-template.css"'));
  assert.ok(fs.existsSync(path.join(dir, 'cours.css')));
  assert.ok(!/<script/i.test(html));
  fs.rmSync(dir, { recursive: true, force: true });
});

test('render-test-chapter : refuse une cible située dans le dépôt', () => {
  const res = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'render-test-chapter.js'), path.join(ROOT, 'tmp-w08-refus')], { encoding: 'utf8' });
  assert.equal(res.status, 2);
  assert.ok(!fs.existsSync(path.join(ROOT, 'tmp-w08-refus')));
});

test('ch.complement : encadré visible, QCM étiqueté hors évaluation et aucune case data-mark-done', () => {
  const ch = clone(F.chapter);
  ch.complement = { label: 'Complément hors programme', detail: 'Chapitre hors support enseignant.' };
  const html = T.renderChapterV2(F.course, ch, { registry: F.registry, exercises: F.exercises });
  assert.ok(html.includes('class="box box--warning tpl-complement"'), 'encadré visible présent');
  assert.ok(html.includes('Complément hors programme'), 'titre complément');
  assert.ok(html.includes('data-complement="1"'), 'QCM marqué hors évaluation');
  assert.ok(!html.includes('data-mark-done'), 'aucune case de maîtrise data-mark-done');
});

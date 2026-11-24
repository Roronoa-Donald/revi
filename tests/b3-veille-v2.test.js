'use strict';

/**
 * tests/b3-veille-v2.test.js
 *
 * Vérification du cours « Veille Technologique B3 » (Vague 2) :
 * - alignement strict sur VEILLE TECHNOLOGIQUE.pdf (3 chapitres, 18 grilles d'analyse),
 * - archivage sans report des 18 anciens exercices non sourcés (vt3-c1-e1..vt3-c6-e3),
 * - absence totale des anciens thèmes hors support (AFNOR, TF-IDF, TRL, Gartner, Tech Radar, Kanban, etc.),
 * - fonctionnement réel de la notation `analyse` et rejet prouvé d'une réponse qui empile des mots-clés.
 */

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const catalogue = require('../server/exercises');
const aliases = require('../server/exercises/aliases');
const courseConfig = require('../server/exercises/course-config');
const { runTests } = require('../server/exercises/runner');
const execution = require('../server/services/execution');

test('b3-veille V2 : 3 chapitres, 18 exercices analyse actifs et 18 anciens identifiants retirés sans report', () => {
  assert.equal(courseConfig['b3-veille'].chapters, 3);
  assert.equal(courseConfig['b3-veille'].idPrefix, 'vt3');

  const active = catalogue.listExercises().filter(e => e.course === 'b3-veille');
  assert.equal(active.length, 18, `attendu 18 exercices actifs, trouvé ${active.length}`);
  for (const ex of active) {
    assert.equal(ex.language, 'analyse', `${ex.id} doit être au format analyse`);
    assert.ok([1, 2, 3].includes(ex.chapter), `${ex.id} chapitre hors 1..3`);
  }

  for (let ch = 1; ch <= 6; ch++) {
    for (let e = 1; e <= 3; e++) {
      const oldId = `vt3-c${ch}-e${e}`;
      assert.equal(catalogue.getExercise(oldId), null, `${oldId} doit être retiré du catalogue actif`);
      assert.ok(aliases.RETIRED_EXERCISES[oldId], `${oldId} doit figurer dans aliases.RETIRED_EXERCISES`);
      assert.equal(aliases.RETIRED_EXERCISES[oldId].replacedBy, null);
      assert.equal(aliases.RETIRED_EXERCISES[oldId].carriesProgress, false);
    }
  }

  // Les anciens chapitres 4, 5, 6 sont archivés et non publiés en HTML
  for (const n of [4, 5, 6]) {
    assert.equal(fs.existsSync(path.join(ROOT, 'b3-veille', 'chapitres', `chapitre${n}.html`)), false);
    assert.equal(fs.existsSync(path.join(ROOT, 'server', 'content', 'b3-veille', 'archive-non-sources', `chapitre${n}.js`)), true);
  }
});

test('b3-veille V2 : aucune notion hors support (AFNOR, TF-IDF, Jaccard, TRL, Gartner, Tech Radar, Kanban…) dans les pages publiées', () => {
  const dir = path.join(ROOT, 'b3-veille');
  const htmlFiles = [
    path.join(dir, 'index.html'),
    path.join(dir, 'sommaire.html'),
    path.join(dir, 'atelier.html'),
    ...fs.readdirSync(path.join(dir, 'chapitres'))
      .filter(f => f.endsWith('.html'))
      .map(f => path.join(dir, 'chapitres', f))
  ];
  assert.equal(htmlFiles.length, 10, '3 pages racine + 3 chapitres + 4 transverses = 10 pages HTML');

  const forbidden = /\b(AFNOR|XP\s*X50-053|XP\s*Z74-501|TF-IDF|Jaccard|Gartner|Hype\s+Cycle|TRL|Tech\s+Radar|ThoughtWorks|Kanban|Google\s+Dorks?|dorking|CRAAP|PESTEL|SWOT|OSINT)\b/i;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const m = html.match(forbidden);
    assert.equal(m, null, `Terme hors support « ${m && m[0]} » détecté dans ${path.relative(ROOT, file)}`);
  }
});

test('b3-veille V2 : les 18 solutions officielles passent 100 % des tests cachés via runner.js', async () => {
  const active = catalogue.listExercises().filter(e => e.course === 'b3-veille');
  for (const ex of active) {
    const report = await runTests(ex, ex.solution, { execute: execution.execute });
    assert.equal(report.ok, true, `${ex.id} exécution échouée`);
    assert.equal(report.passed, ex.tests.length, `${ex.id} : ${report.passed}/${ex.tests.length}`);
    assert.equal(report.stop, null, `${ex.id} arrêté sur ${report.stop && report.stop.reason}`);
  }
});

test('notation analyse : une réponse qui empile des mots-clés ou tous les choix est strictement refusée', async () => {
  const keywordDump =
    'veille technologique passive active ponctuelle périodique permanente ' +
    'concurrentielle juridique réglementaire commerciale sociétale proactive réactive ' +
    'signaux faibles Espacenet brevets trier stocker organiser analyser synthétiser ' +
    'restituer knowledge management Pull Push flux RSS Really Simple Syndication ' +
    'agrégateur newsletter alertes Google réseaux sociaux dispositif équipe';

  const targets = ['vt3-c1-e5', 'vt3-c1-e8', 'vt3-c2-e4', 'vt3-c3-e9'];
  for (const id of targets) {
    const ex = catalogue.getExercise(id);
    assert.ok(ex, `exercice ${id} introuvable`);

    // 1) Empilement pur de mots-clés du cours dans chaque [Cas k]
    const stuffed = [1, 2, 3].map(k => `[Cas ${k}]\n${keywordDump}`).join('\n\n');
    const repStuffed = await runTests(ex, stuffed, { execute: execution.execute });
    assert.equal(repStuffed.ok, true);
    assert.equal(repStuffed.passed, 0, `${id} : un empilement de mots-clés doit obtenir 0/${ex.tests.length}`);
    assert.equal(repStuffed.stop && repStuffed.stop.reason, 'wrong_output');

    // 2) Tentative d'empiler tous les indices / réponses possibles à la fois
    const allChoices = [
      '[Cas 1]\n1 2 3 4 1=1 1=2 1=3 1=4 2=1 2=2 2=3 2=4 3,5,1,4,2 2,4,1,3',
      '[Cas 2]\n1 2 3 ' + keywordDump,
      '[Cas 3]\n1 2 3 ' + keywordDump
    ].join('\n\n');
    const repAll = await runTests(ex, allChoices, { execute: execution.execute });
    assert.equal(repAll.ok, true);
    assert.equal(repAll.passed, 0, `${id} : empiler toutes les réponses possibles doit obtenir 0/${ex.tests.length}`);
    assert.equal(repAll.stop && repAll.stop.reason, 'wrong_output');
  }
});

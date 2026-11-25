'use strict';

/**
 * tests/b3-windows-server-v2.test.js
 *
 * Vérification du cours « Windows Server B3 » (Vague 2) :
 * - alignement strict sur Support de cours Module 1 .pdf (16 p.), Module 2.pdf (20 p.), Module 3.pdf (15 p.)
 *   (3 chapitres, 18 grilles d'analyse),
 * - archivage sans report des 18 anciens exercices non sourcés (ws3-c1-e1..ws3-c6-e3),
 * - absence totale des anciens thèmes hors support (FSMO, gMSA, ReFS, ADMX/ADML, SYSVOL, WQL, wbadmin, VSS,
 *   WinRM, VMBus, Hyper-V Replica, EFS, AD FS, etc.),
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

test('b3-windows-server V2 : 3 chapitres, 18 exercices analyse actifs et 18 anciens identifiants retirés sans report', () => {
  assert.equal(courseConfig['b3-windows-server'].chapters, 3);
  assert.equal(courseConfig['b3-windows-server'].idPrefix, 'ws3');

  const active = catalogue.listExercises().filter(e => e.course === 'b3-windows-server');
  assert.equal(active.length, 18, `attendu 18 exercices actifs, trouvé ${active.length}`);
  for (const ex of active) {
    assert.equal(ex.language, 'analyse', `${ex.id} doit être au format analyse`);
    assert.ok([1, 2, 3].includes(ex.chapter), `${ex.id} chapitre hors 1..3`);
  }

  for (let ch = 1; ch <= 6; ch++) {
    for (let e = 1; e <= 3; e++) {
      const oldId = `ws3-c${ch}-e${e}`;
      assert.equal(catalogue.getExercise(oldId), null, `${oldId} doit être retiré du catalogue actif`);
      assert.ok(aliases.RETIRED_EXERCISES[oldId], `${oldId} doit figurer dans aliases.RETIRED_EXERCISES`);
      assert.equal(aliases.RETIRED_EXERCISES[oldId].replacedBy, null);
      assert.equal(aliases.RETIRED_EXERCISES[oldId].carriesProgress, false);
    }
  }

  // Les anciens chapitres 4, 5, 6 sont archivés et non publiés en HTML
  for (const n of [4, 5, 6]) {
    assert.equal(fs.existsSync(path.join(ROOT, 'b3-windows-server', 'chapitres', `chapitre${n}.html`)), false);
    assert.equal(fs.existsSync(path.join(ROOT, 'server', 'content', 'b3-windows-server', 'archive-non-sources', `chapitre${n}.js`)), true);
  }
});

test('b3-windows-server V2 : 10 pages HTML propres, aucune notion hors support, aucun undefined/émoji/balise échappée', () => {
  const dir = path.join(ROOT, 'b3-windows-server');
  const htmlFiles = [
    path.join(dir, 'index.html'),
    path.join(dir, 'sommaire.html'),
    path.join(dir, 'atelier.html'),
    ...fs.readdirSync(path.join(dir, 'chapitres'))
      .filter(f => f.endsWith('.html'))
      .map(f => path.join(dir, 'chapitres', f))
  ];
  assert.equal(htmlFiles.length, 10, '3 pages racine + 3 chapitres + 4 transverses = 10 pages HTML');

  const forbidden = /\b(FSMO|gMSA|ReFS|ADMX|ADML|Central\s+Store|SYSVOL|WQL|wbadmin|VSS|Split-Brain|Cloud\s+Witness|WinRM|Invoke-Command|VMBus|VSP|VSC|Root\s+Partition|Child\s+Partition|Ring\s+0|Ring\s+3|HAL|4720|4726|4728|SMB\s+3\.1\.1|Data\s+Deduplication|Memory\s+Buffer|Hyper-V\s+Replica|EFS|ADS|AD\s+FS|RFC\s+2131|RFC\s+2782|FQDN|S2D)\b/i;
  const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    const m = html.match(forbidden);
    assert.equal(m, null, `Terme hors support « ${m && m[0]} » détecté dans ${rel}`);
    assert.equal(html.includes('undefined'), false, `Chaîne « undefined » détectée dans ${rel}`);
    assert.equal(/<li>\s*<\/li>/.test(html), false, `Liste <li></li> vide détectée dans ${rel}`);
    assert.equal(/&lt;(?:code|em|strong)&gt;/.test(html), false, `Balise HTML échappée dans ${rel}`);
    assert.equal(emojiRe.test(html), false, `Émoji détecté dans ${rel}`);
  }
});

test('b3-windows-server V2 : les 18 solutions officielles passent 100 % des tests cachés via runner.js', async () => {
  const active = catalogue.listExercises().filter(e => e.course === 'b3-windows-server');
  for (const ex of active) {
    const report = await runTests(ex, ex.solution, { execute: execution.execute });
    assert.equal(report.ok, true, `${ex.id} exécution échouée`);
    assert.equal(report.passed, ex.tests.length, `${ex.id} : ${report.passed}/${ex.tests.length}`);
    assert.equal(report.stop, null, `${ex.id} arrêté sur ${report.stop && report.stop.reason}`);
  }
});

test('notation analyse b3-windows-server : une réponse qui empile des mots-clés ou tous les choix est strictement refusée', async () => {
  const keywordDump =
    'Windows Server Client ADDS Kerberos NTLM RBAC AGDLP AGUDLP Global Domain Local Universal Security Distribution ' +
    'Built-in Users Delegate Control Wizard DACL SACL Full Control Modify Read Write L-S-D-O No Override Block Inheritance ' +
    'Enforced WMI Logon Scripts Roaming Profile Folder Redirection Security Log Hyper-V External Internal Private Switch ' +
    'Gen 1 Gen 2 VHDX Fixed Dynamically expanding Differencing Dynamic Memory Checkpoint Export Register ' +
    'Live Migration Storage Migration Shared Nothing Migration Windows Server Backup';

  const targets = ['ws3-c1-e4', 'ws3-c2-e6', 'ws3-c2-e8', 'ws3-c3-e8'];
  for (const id of targets) {
    const ex = catalogue.getExercise(id);
    assert.ok(ex, `exercice ${id} introuvable`);

    // 1) Empilement pur de mots-clés du cours dans chaque [Cas k]
    const stuffed = ex.tests.map((_, i) => `[Cas ${i + 1}]\n${keywordDump}`).join('\n\n');
    const repStuffed = await runTests(ex, stuffed, { execute: execution.execute });
    assert.equal(repStuffed.ok, true);
    assert.equal(repStuffed.passed, 0, `${id} : un empilement de mots-clés doit obtenir 0/${ex.tests.length}`);
    assert.equal(repStuffed.stop && repStuffed.stop.reason, 'wrong_output');

    // 2) Tentative d'empiler tous les indices / réponses possibles à la fois
    const allChoices = ex.tests
      .map((_, i) => `[Cas ${i + 1}]\n1 2 3 4 1=1 1=2 1=3 1=4 2=1 2=2 2=3 2=4 3 4 2 1 ${keywordDump}`)
      .join('\n\n');
    const repAll = await runTests(ex, allChoices, { execute: execution.execute });
    assert.equal(repAll.ok, true);
    assert.equal(repAll.passed, 0, `${id} : empiler toutes les réponses possibles doit obtenir 0/${ex.tests.length}`);
    assert.equal(repAll.stop && repAll.stop.reason, 'wrong_output');
  }
});

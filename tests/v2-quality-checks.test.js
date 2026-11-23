'use strict';

/**
 * Tests ciblés des 3 contrôles qualité V2 automatisés (section 4) :
 *   1. Exemple résolu distinct des exercices (noms propres et nombres)
 *   2. Amorces de QCM distinctes (pas deux options commençant par les mêmes mots)
 *   3. Fuites anti-triche (`check-test-leaks.js` = 0 HIGH)
 * Plus l'intégration dans `check-qcm-quality.js --check-openings` et `lint-course-dictates-exercise.js --v2-checks`.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const {
  checkWorkedDistinctFromExercises,
  checkQcmOptionOpenings,
  checkNoHighLeaks,
  checkV2ChapterQuality
} = require('../scripts/lib/v2-quality-checks');
const { checkQcm } = require('../scripts/check-qcm-quality');
const { lintV2Quality } = require('../scripts/lint-course-dictates-exercise');

test('Contrôle 1 : détecte un nom propre partagé entre exemple résolu et exercice du même chapitre', () => {
  const chapter = {
    blocks: [
      {
        title: 'Bloc 1',
        worked: {
          title: 'Diagnostic chez M. Kodjo à Kpalimé',
          steps: [{ label: 'Étape 1', before: 'Dossier ouvert à Kpalimé.', after: 'Validé pour M. Kodjo.' }]
        }
      }
    ]
  };
  const exSameName = [{
    id: 'fx-c1-e1',
    title: 'Litige de M. Kodjo',
    contract: { context: 'M. Kodjo conteste une facture à Sokodé.', given: 'Montant 75 000 FCFA.', expected: 'Qualifier.' }
  }];
  const exSameCity = [{
    id: 'fx-c1-e2',
    title: 'Dossier à Kpalimé',
    contract: { context: 'Une habitante de Kpalimé dépose un recours.', given: 'Montant 85 000 FCFA.', expected: 'Qualifier.' }
  }];
  const exDistinct = [{
    id: 'fx-c1-e3',
    title: 'Dossier de Mme Akossiwa à Dapaong',
    contract: { context: 'Mme Akossiwa dépose un recours à Dapaong.', given: 'Montant 95 000 FCFA.', expected: 'Qualifier.' }
  }];

  const r1 = checkWorkedDistinctFromExercises(chapter, exSameName);
  assert.equal(r1.ok, false);
  assert.ok(r1.violations.some((v) => v.kind === 'proper-noun' && v.token === 'Kodjo'), JSON.stringify(r1.violations));

  const r2 = checkWorkedDistinctFromExercises(chapter, exSameCity);
  assert.equal(r2.ok, false);
  assert.ok(r2.violations.some((v) => v.kind === 'proper-noun' && v.token === 'Kpalimé'), JSON.stringify(r2.violations));

  const r3 = checkWorkedDistinctFromExercises(chapter, exDistinct);
  assert.equal(r3.ok, true, JSON.stringify(r3.violations));
});

test('Contrôle 1 : détecte un nombre ou une date partagé entre exemple résolu et exercice (ignore Étape/Question/Cas)', () => {
  const chapter = {
    blocks: [
      {
        title: 'Bloc 1',
        worked: {
          title: 'Calcul de capacité LVM',
          steps: [
            { label: 'Étape 1', before: 'Volume créé le 14/03/2025 de taille 256 Go avec 150 000 inodes.', after: '4096 octets par bloc.' }
          ]
        }
      }
    ]
  };
  const exSameNum = [{
    id: 'fx-c1-e1',
    title: 'Audit de partition',
    contract: { context: 'Serveur de préproduction.', given: 'Partition de 256 Go créée le 19/08/2026.', expected: 'Calculer.' }
  }];
  const exSameThousands = [{
    id: 'fx-c1-e2',
    title: 'Saturation inodes',
    contract: { context: 'Serveur mail.', given: 'Table contenant 150 000 inodes.', expected: 'Diagnostiquer.' }
  }];
  const exSameDate = [{
    id: 'fx-c1-e3',
    title: 'Journal système',
    contract: { context: 'Relevé du 14/03/2025.', given: 'Volume de 512 Go.', expected: 'Analyser.' }
  }];
  const exClean = [{
    id: 'fx-c1-e4',
    title: 'Audit indépendant',
    contract: { context: 'Cas 1 — Question 1 du 22/07/2026.', given: 'Disque de 512 Go et 320 000 inodes (Étape 1).', expected: 'Calculer.' }
  }];

  assert.equal(checkWorkedDistinctFromExercises(chapter, exSameNum).ok, false);
  assert.equal(checkWorkedDistinctFromExercises(chapter, exSameThousands).ok, false);
  assert.equal(checkWorkedDistinctFromExercises(chapter, exSameDate).ok, false);
  const rClean = checkWorkedDistinctFromExercises(chapter, exClean);
  assert.equal(rClean.ok, true, JSON.stringify(rClean.violations));
});

test('Contrôle 2 : détecte les amorces de QCM identiques (API + check-qcm-quality --check-openings)', () => {
  const badQcm = [
    {
      id: 'q1',
      stem: 'Pourquoi la commande échoue-t-elle ?',
      opts: [
        'Parce que le fichier n’existe pas dans le répertoire.',
        'Parce que l’utilisateur ne possède pas le droit d’exécution.',
        'Le noyau a redémarré avant la fin du script.',
        'Un verrou réseau bloque l’interface locale.'
      ],
      answer: 1,
      refutations: {
        '0': 'Le fichier est bien présent dans la sortie fournie.',
        '2': 'Aucun redémarrage n’apparaît dans le journal.',
        '3': 'La commande est purement locale sans accès réseau.'
      }
    }
  ];
  const goodQcm = [
    {
      id: 'q1',
      stem: 'Pourquoi la commande échoue-t-elle ?',
      opts: [
        'Aucun fichier de ce nom ne figure dans le dossier.',
        'Sans droit d’exécution, le noyau refuse de lancer le binaire.',
        'Un redémarrage brutal a interrompu le processus parent.',
        'Le pare-feu local bloque la connexion vers le serveur.'
      ],
      answer: 1,
      refutations: {
        '0': 'Le fichier est bien présent dans la sortie fournie.',
        '2': 'Aucun redémarrage n’apparaît dans le journal.',
        '3': 'La commande est purement locale sans accès réseau.'
      }
    }
  ];

  const badCheck = checkQcmOptionOpenings(badQcm);
  assert.equal(badCheck.ok, false);
  assert.equal(badCheck.violations[0].prefix, 'parce que');

  const goodCheck = checkQcmOptionOpenings(goodQcm);
  assert.equal(goodCheck.ok, true);

  // Via checkQcm(..., { checkOpenings: true }) et CLI --check-openings
  const rBad = checkQcm({ questions: badQcm }, null, null, { checkOpenings: true });
  assert.equal(rBad.ok, false);
  assert.ok(rBad.errors.some((e) => e.includes('amorce identique')));

  const tmpFile = path.join(os.tmpdir(), `v2-qcm-openings-${process.pid}.json`);
  try {
    fs.writeFileSync(tmpFile, JSON.stringify({ questions: badQcm }));
    const cli = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'check-qcm-quality.js'), tmpFile, '--check-openings'], { encoding: 'utf8' });
    assert.equal(cli.status, 1);
    assert.match(cli.stdout, /amorce identique/);
  } finally {
    fs.rmSync(tmpFile, { force: true });
  }
});

test('Contrôle 2 : les 60 QCM livrés de b1-droit Ch.1-6 ont tous des amorces distinctes', () => {
  for (let n = 1; n <= 6; n++) {
    const ch = require(path.join(ROOT, 'server', 'content', 'b1-droit', `chapitre${n}.js`));
    const r = checkQcmOptionOpenings(ch.qcm);
    assert.equal(r.ok, true, `b1-droit Ch.${n} : ${JSON.stringify(r.violations)}`);
  }
});

test('Contrôle 3 : détecte une fuite HIGH (solution/réponse dans un indice ou exemple) et valide 0 HIGH sur les exercices propres', () => {
  const leakyShell = {
    id: 'fx-c1-e1',
    language: 'shell-sim',
    brief: 'Affichez le fichier de configuration.',
    hints: ['Tapez directement : cat /etc/hostname'],
    starter: '# Terminal\n',
    solution: 'cat /etc/hostname\n',
    examples: [],
    tests: [{ label: 'sortie', expected: 'srv-prod-01' }]
  };
  const cleanShell = {
    id: 'fx-c1-e2',
    language: 'shell-sim',
    brief: 'Affichez le contenu du fichier indiqué.',
    hints: ['Utilisez la commande de lecture de fichier vue au bloc 1.'],
    starter: '# Terminal\n',
    solution: 'cat /etc/hostname\n',
    examples: [{ stdin: '', expected: 'tom@debian:~$ cat /etc/motd\nbienvenue' }],
    tests: [{ label: 'sortie', expected: 'srv-prod-01' }]
  };

  const rLeaky = checkNoHighLeaks([leakyShell]);
  assert.equal(rLeaky.ok, false);
  assert.ok(rLeaky.high.length >= 1, 'La commande solution dans un indice doit être classée HIGH');

  const rClean = checkNoHighLeaks([cleanShell]);
  assert.equal(rClean.ok, true, JSON.stringify(rClean.high));
});

test('Intégration : checkV2ChapterQuality + lintV2Quality + CLI --v2-checks sur une fixture complète', () => {
  const cleanChapter = {
    n: 1,
    template: 2,
    blocks: [
      {
        title: 'Bloc 1',
        worked: {
          title: 'Analyse sur hôte alpha-19',
          steps: [{ label: 'Étape 1', before: 'Serveur de Sokodé (PID 4120).', after: 'État R confirmé.' }]
        }
      }
    ],
    qcm: [
      {
        id: 'fx-c1-q1',
        stem: 'Quel état correspond à un processus bloqué sur une I/O disque ?',
        opts: [
          'Un état R signifie exécution active sur le CPU.',
          'L’état D désigne une attente ininterruptible sur I/O.',
          'Z marque un processus zombie déjà terminé.',
          'T correspond à un processus stoppé par signal.'
        ],
        answer: 1,
        refutations: {
          '0': 'R indique que le processus tourne ou attend le CPU.',
          '2': 'Un zombie n’exécute plus rien et attend son parent.',
          '3': 'T indique un arrêt par signal SIGSTOP ou débogueur.'
        }
      }
    ]
  };
  const cleanExs = [{
    id: 'fx-c1-e1',
    course: 'fx',
    chapter: 1,
    language: 'analyse',
    title: 'Audit de processus sur hôte beta-88',
    contract: {
      context: 'Incident observé à Kara sur un service web.',
      given: 'Processus PID 7392 en état D.',
      expected: 'Indiquez l’état du processus.'
    },
    hints: ['Relisez la table des états de processus dans le cours.'],
    starter: '[Cas 1 — État]\nA_COMPLETER\n',
    examples: [{ stdin: 'PID 5500 en état S', expected: 'sommeil interruptible' }],
    tests: [{ label: 'Cas 1', stdin: 'cas:1', expected: 'uninterruptible sleep' }],
    solution: '[Cas 1 — État]\nuninterruptible sleep'
  }];

  const okRes = checkV2ChapterQuality(cleanChapter, cleanExs);
  assert.equal(okRes.ok, true, JSON.stringify(okRes.errors));

  // Vérification sur une vraie fixture disque avec lint-course-dictates-exercise.js --v2-checks
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'v2-lint-fx-'));
  try {
    const contentDir = path.join(tmpDir, 'server', 'content', 'fx');
    fs.mkdirSync(contentDir, { recursive: true });
    fs.writeFileSync(path.join(contentDir, 'notions.json'), JSON.stringify({
      course: 'fx',
      lang: 'analyse',
      version: 1,
      review: { status: 'verified' },
      migrated: { '1': true },
      exceptions: [],
      notions: [{ id: 'concept.etat', kind: 'concept', match: ['état'], chapter: 1 }]
    }));
    fs.writeFileSync(path.join(contentDir, 'chapitre1.js'), 'module.exports = ' + JSON.stringify(cleanChapter) + ';\n');
    fs.writeFileSync(path.join(tmpDir, 'exercises.json'), JSON.stringify(cleanExs));

    const rPass = lintV2Quality('fx', { root: tmpDir, exercises: cleanExs });
    assert.equal(rPass.ok, true, JSON.stringify(rPass.errors));

    const cliPass = spawnSync(
      process.execPath,
      [path.join(ROOT, 'scripts', 'lint-course-dictates-exercise.js'), '--fixture', tmpDir, '--course', 'fx', '--v2-checks', '--strict'],
      { encoding: 'utf8' }
    );
    assert.equal(cliPass.status, 0, cliPass.stdout + cliPass.stderr);

    // Injection d'un nombre partagé (4120) -> la CLI doit échouer avec code 1
    const badExs = [Object.assign({}, cleanExs[0], {
      contract: Object.assign({}, cleanExs[0].contract, { given: 'Processus PID 4120 en état D.' })
    })];
    fs.writeFileSync(path.join(tmpDir, 'exercises.json'), JSON.stringify(badExs));
    const cliFail = spawnSync(
      process.execPath,
      [path.join(ROOT, 'scripts', 'lint-course-dictates-exercise.js'), '--fixture', tmpDir, '--course', 'fx', '--v2-checks', '--strict'],
      { encoding: 'utf8' }
    );
    assert.equal(cliFail.status, 1, cliFail.stdout + cliFail.stderr);
    assert.match(cliFail.stdout, /\[exemple-distinct\].*4120/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

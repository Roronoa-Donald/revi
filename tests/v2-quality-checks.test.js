'use strict';

/**
 * Tests ciblés des 4 contrôles qualité V2 automatisés (section 4) :
 *   1. Exemple résolu distinct des exercices (noms propres et nombres)
 *   2. Amorces de QCM distinctes (pas deux options commençant par les mêmes mots)
 *   3. Fuites anti-triche (`check-test-leaks.js` = 0 HIGH)
 *   4. Exercices analyse conformes (fermés/numériques ou saisie courte <= 3 mots avec variantes)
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
  DEFAULT_IGNORE_PROPER,
  extractProperNouns,
  parseAnalyseCasesFromStarter,
  checkWorkedDistinctFromExercises,
  checkQcmOptionOpenings,
  checkNoHighLeaks,
  checkAnalyseCases,
  checkV2ChapterQuality
} = require('../scripts/lib/v2-quality-checks');
const { checkQcm } = require('../scripts/check-qcm-quality');
const { lintV2Quality } = require('../scripts/lint-course-dictates-exercise');
const catalogue = require('../server/exercises');
const { runTests } = require('../server/exercises/runner');
const execution = require('../server/services/execution');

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
  const exOverlapExample = [{
    id: 'fx-c1-e5',
    title: 'Cas annexe',
    contract: { context: 'Serveur isolé.', given: 'Disque de 512 Go.', expected: 'Calculer.', example: 'Sur un bloc de 4096 octets.' }
  }];
  assert.equal(checkWorkedDistinctFromExercises(chapter, exOverlapExample).ok, false);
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
    // Motif écrit (A_FAIRE 2026-11-24) : la fixture valide en saisie texte non exacte doit déclarer des variantes || (contrôle 4).
    tests: [{ label: 'Cas 1', stdin: 'cas:1', expected: 'uninterruptible sleep||sommeil ininterruptible' }],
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

    // Injection d'un attendu analyse multi-axes -> la CLI --v2-checks doit échouer avec code 1
    const multiAxesExs = [Object.assign({}, cleanExs[0], {
      tests: [{ label: 'Cas 1', stdin: 'cas:1', expected: 'technologique | permanente | proactive' }]
    })];
    fs.writeFileSync(path.join(tmpDir, 'exercises.json'), JSON.stringify(multiAxesExs));
    const cliAnalyseFail = spawnSync(
      process.execPath,
      [path.join(ROOT, 'scripts', 'lint-course-dictates-exercise.js'), '--fixture', tmpDir, '--course', 'fx', '--v2-checks', '--strict'],
      { encoding: 'utf8' }
    );
    assert.equal(cliAnalyseFail.status, 1, cliAnalyseFail.stdout + cliAnalyseFail.stderr);
    assert.match(cliAnalyseFail.stdout, /\[analyse-multi-axes\]/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Contrôle 4 : checkAnalyseCases accepte fermés, numériques et saisies courtes à variantes (positifs)', () => {
  const validExercises = [
    {
      id: 'fx-c1-ok1',
      language: 'analyse',
      starter: [
        '[Cas 1 — Menu]',
        '# @widget:select {"value":"index","options":["A","B"]}',
        'A_COMPLETER',
        '[Cas 2 — Ordre [2, 1]]',
        '# @widget:order {"items":["Un","Deux"]}',
        'A_COMPLETER',
        '[Cas 3 — Assoc]',
        '# @widget:assoc {"left":["x1","x2"],"right":["y1","y2"]}',
        'A_COMPLETER',
        '[Cas 4 — Nombre]',
        '# @widget:number',
        'A_COMPLETER'
      ].join('\n'),
      tests: [
        { stdin: 'cas:1', expected: '1' },
        { stdin: 'cas:2', expected: '2 1' },
        { stdin: 'cas:3', expected: '1=1 2=2' },
        { stdin: 'cas:4', expected: '-3.5' }
      ]
    },
    {
      id: 'fx-c1-ok2',
      language: 'analyse',
      starter: [
        '[Question 1 — Terme court à variantes]',
        'A_COMPLETER',
        '[Question 2 — Jeton technique exact]',
        'A_COMPLETER'
      ].join('\n'),
      tests: [
        { stdin: 'q:1', expected: 'visudo||commande visudo||la commande visudo' },
        { stdin: 'q:2', expected: '/usr/lib', mode: 'exact' }
      ]
    }
  ];

  const parsed = parseAnalyseCasesFromStarter(validExercises[0].starter);
  assert.deepEqual(parsed.map((c) => [c.index, c.widget]), [
    [1, 'select'],
    [2, 'order'],
    [3, 'assoc'],
    [4, 'number']
  ]);

  const res = checkAnalyseCases(validExercises);
  assert.equal(res.ok, true, JSON.stringify(res.violations));
});

test('Contrôle 4 : checkAnalyseCases rejette multi-axes, > 3 mots, sans variantes et number non numérique (négatifs)', () => {
  const casesToReject = [
    {
      name: 'multi-axes avec pipe',
      ex: { id: 'bad-pipe', language: 'analyse', starter: '[Cas 1]\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'a | b||x | y' }] },
      kind: 'multi-axes'
    },
    {
      name: 'multi-axes avec tiret séparateur',
      ex: { id: 'bad-dash', language: 'analyse', starter: '[Cas 1]\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'passive - périodique||passive - periodique' }] },
      kind: 'multi-axes'
    },
    {
      name: 'multi-axes avec virgule',
      ex: { id: 'bad-comma', language: 'analyse', starter: '[Cas 1]\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'loi, coutume||la loi, la coutume' }] },
      kind: 'multi-axes'
    },
    {
      name: 'multi-axes multiligne',
      ex: { id: 'bad-nl', language: 'analyse', starter: '[Cas 1]\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'ligne 1\nligne 2||a\nb' }] },
      kind: 'multi-axes'
    },
    {
      name: 'attendu > 3 mots',
      ex: { id: 'bad-long', language: 'analyse', starter: '[Cas 1]\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'une veille technologique proactive||la veille technologique proactive' }] },
      kind: 'too-long'
    },
    {
      name: 'saisie texte sans variantes ||',
      ex: { id: 'bad-novar', language: 'analyse', starter: '[Cas 1]\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'veille commerciale' }] },
      kind: 'no-variants'
    },
    {
      name: 'widget number avec valeur non numérique',
      ex: { id: 'bad-num', language: 'analyse', starter: '[Cas 1]\n# @widget:number\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: 'deux' }] },
      kind: 'number-invalid'
    },
    {
      name: 'widget number en mode exact avec virgule décimale',
      ex: { id: 'bad-num-comma', language: 'analyse', starter: '[Cas 1]\n# @widget:number\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: '3,5', mode: 'exact' }] },
      kind: 'number-invalid'
    },
    {
      name: 'widget fermé avec spécification JSON invalide (1 seul élément)',
      ex: { id: 'bad-spec', language: 'analyse', starter: '[Cas 1]\n# @widget:assoc {"left":["x"],"right":["y"]}\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: '1=1' }] },
      kind: 'widget-invalid'
    },
    {
      name: 'widget order avec attendu séparé par virgules',
      ex: { id: 'bad-order-exp', language: 'analyse', starter: '[Cas 1]\n# @widget:order {"items":["A","B","C"]}\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: '2,3,1' }] },
      kind: 'widget-expected-mismatch'
    },
    {
      name: 'widget assoc avec attendu sans format 1=k',
      ex: { id: 'bad-assoc-exp', language: 'analyse', starter: '[Cas 1]\n# @widget:assoc {"left":["L1","L2"],"right":["R1","R2"]}\nA_COMPLETER\n', tests: [{ stdin: 'cas:1', expected: '2 1' }] },
      kind: 'widget-expected-mismatch'
    }
  ];

  for (const item of casesToReject) {
    const res = checkAnalyseCases([item.ex]);
    assert.equal(res.ok, false, `${item.name} doit échouer`);
    assert.ok(res.violations.some((v) => v.kind === item.kind), `${item.name} : attendu ${item.kind}, reçu ${JSON.stringify(res.violations)}`);
  }
});

test('Contrôle 4 : les 7 cours livrés ont 0 violation analyse et chaque saisie à variantes accepte 3 paraphrases et rejette un empilement', async () => {
  const courses = ['b3-veille', 'b1-droit', 'b1-linux', 'b1-algo', 'b1-python', 'b3-linux', 'b3-windows-server'];

  for (const c of courses) {
    const exs = catalogue.listExercises().filter((e) => e.course === c);
    const res = checkAnalyseCases(exs);
    assert.equal(res.ok, true, `${c} : ${JSON.stringify(res.violations)}`);
  }

  // Paraphrases explicites représentatives (casse, accents, ponctuation, espaces, articles)
  const explicitParaphrases = [
    ['dr-c2-e5', 2, ['12/4/2025', '12 / 04 / 2025', '12 AVRIL 2025.']],
    ['dr-c1-e3', 0, ['Pénale', 'sanction pénale', 'La sanction pénale.']],
    ['dr-c3-e3', 1, ['État', "l'état", 'L etat.']],
    ['dr-c6-e2', 3, ['nullité relative', 'La nullité relative.', 'UNE NULLITE RELATIVE']],
    ['lx-c2-e14', 0, ['/HOME/', 'Dossier /home', 'répertoire /home.']],
    ['lx-c4-e8', 2, ['36 g', '36 Go.', '36go']],
    ['lx3-c1-e4', 1, ['WWW-DATA', 'Compte www-data.', 'utilisateur www-data']],
    ['lx3-c1-e9', 2, ['-Ga', '-a -G', '-G -a']],
    ['lx3-c2-e6', 2, ['PROJWEB', 'Groupe projweb.', 'le groupe projweb']],
    ['lx3-c3-e4', 1, ['sudo visudo', 'Commande visudo.', 'la commande visudo']],
    ['lx3-c3-e5', 0, ['Symbole %', 'caractère %', 'Le caractère %.']]
  ];

  const extractCaseMap = (solution) => {
    const map = new Map();
    const lines = String(solution || '').split(/\r?\n/);
    let key = null;
    for (const line of lines) {
      const m = line.match(/^\[(?:Cas|Question)\s+(\d+)[^\r\n]*\]\s*$/i);
      if (m) { key = Number(m[1]); map.set(key, []); continue; }
      if (key !== null && line.trim()) map.get(key).push(line.trim());
    }
    return map;
  };
  const buildSubmission = (ex, overrideIdx, value) => {
    const map = extractCaseMap(ex.solution);
    return ex.tests.map((_, i) => {
      const ans = i === overrideIdx ? value : (map.get(i + 1) || ['']).join('\n');
      return `[Cas ${i + 1}]\n${ans}`;
    }).join('\n\n');
  };

  for (const [id, idx, paraphrases] of explicitParaphrases) {
    const ex = catalogue.getExercise(id);
    assert.ok(ex, `${id} introuvable`);
    for (const p of paraphrases) {
      const rep = await runTests(ex, buildSubmission(ex, idx, p), { execute: execution.execute });
      assert.equal(rep.passed, rep.total, `${id} cas ${idx + 1} paraphrase « ${p} » doit réussir (${rep.passed}/${rep.total})`);
    }
    const dump = buildSubmission(ex, idx, 'mot1 mot2 /home 36G www-data visudo projweb % -aG 12/04/2025 penale etat');
    const repDump = await runTests(ex, dump, { execute: execution.execute });
    assert.ok(repDump.passed < repDump.total && repDump.results[idx].ok === false, `${id} cas ${idx + 1} empilement doit échouer`);
  }

  // Vérification exhaustive sur TOUTES les saisies texte à variantes || des 6 cours : >= 3 variantes passantes et rejet d'empilement
  for (const c of courses) {
    const exs = catalogue.listExercises().filter((e) => e.course === c && e.language === 'analyse');
    for (const ex of exs) {
      const cases = parseAnalyseCasesFromStarter(ex.starter);
      const byIdx = new Map(cases.map((x) => [x.index, x]));
      for (let ti = 0; ti < ex.tests.length; ti++) {
        const t = ex.tests[ti];
        const m = String(t.stdin || '').match(/^(?:cas|q|question):(\d+)$/i);
        const casNum = m ? Number(m[1]) : ti + 1;
        const cs = byIdx.get(casNum) || cases[ti] || { widget: null };
        if (['select', 'assoc', 'order', 'number'].includes(cs.widget)) continue;
        if (t.mode === 'exact' || t.comparator === 'exact') continue;
        const variants = String(t.expected || '').split('||').map((s) => s.trim()).filter(Boolean);
        assert.ok(variants.length >= 3, `${ex.id} cas ${casNum} doit déclarer au moins 3 variantes (${variants.length})`);
        const samples = [variants[0], variants[1].toUpperCase(), variants[2] + '.'];
        for (const s of samples) {
          const rep = await runTests(ex, buildSubmission(ex, ti, s), { execute: execution.execute });
          assert.equal(rep.results[ti] && rep.results[ti].ok, true, `${ex.id} cas ${casNum} variante « ${s} » doit réussir`);
        }
        const repDump = await runTests(ex, buildSubmission(ex, ti, variants.join(' ') + ' motCleSupplementaire'), { execute: execution.execute });
        assert.equal(repDump.results[ti] && repDump.results[ti].ok, false, `${ex.id} cas ${casNum} empilement doit échouer`);
      }
    }
  }
});

test('Contrôle 1 : DEFAULT_IGNORE_PROPER est limité aux produits/technologies et ne masque pas Read/Modify ni Torvalds', () => {
  for (const forbidden of [
    'Torvalds', 'Carbonnier', 'Montesquieu',
    'Read', 'Modify', 'Control', 'Nothing', 'Server', 'Client',
    'Le', 'Cas', 'Pour', 'Togo', 'Loi'
  ]) {
    assert.equal(DEFAULT_IGNORE_PROPER.has(forbidden), false, `${forbidden} ne doit pas figurer dans DEFAULT_IGNORE_PROPER`);
  }
  assert.equal(DEFAULT_IGNORE_PROPER.size, 19, 'DEFAULT_IGNORE_PROPER doit rester limité aux 19 produits/technologies');

  // Hyper-V doit être reconnu comme un jeton complet (et ignoré en tant que produit), sans scinder en « Hyper »
  const hyperProps = extractProperNouns('Déployer Hyper-V sur un serveur dédié', { useDefaultIgnore: false });
  assert.equal(hyperProps.has('Hyper-V'), true);
  assert.equal(hyperProps.has('Hyper'), false);
  assert.equal(extractProperNouns('Déployer Hyper-V sur un serveur dédié').has('Hyper-V'), false);

  // Un mot capitalisé après saut de ligne ne doit pas être capturé comme nom propre en milieu de phrase
  const newlineProps = extractProperNouns('Première ligne.\nCas 2 : suite du texte');
  assert.equal(newlineProps.has('Cas'), false);

  // Un chevauchement réel sur Read/Modify entre exemple résolu et exercice doit être détecté
  const ch = {
    blocks: [{
      title: 'Bloc ACL',
      worked: {
        title: 'Calcul NTFS',
        steps: [{ label: 'Étape 1', before: 'Un groupe dispose de Read sur le partage et de Modify en NTFS.', after: 'La permission reste Read.' }]
      }
    }]
  };
  const ex = [{
    id: 'fx-c1-e9',
    title: 'Cumul Partage + NTFS',
    contract: { context: 'Audit.', given: 'Un groupe dispose de Read et de Modify.', expected: 'Qualifier.' }
  }];
  const overlap = checkWorkedDistinctFromExercises(ch, ex);
  assert.equal(overlap.ok, false);
  assert.ok(overlap.violations.some((v) => v.token === 'Read'));
  assert.ok(overlap.violations.some((v) => v.token === 'Modify'));
});

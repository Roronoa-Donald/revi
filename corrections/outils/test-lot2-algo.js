'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const parse5 = require('parse5');
const catalogue = require('../../server/exercises/b1-algo');
const examQcm = require('../../server/exercises/handwritten-exam-qcm')['b1-algo'];
const { finalizeChapter } = require('../../scripts/generate-code-labs');
const PseudoCodeEngine = require('../../assets/js/engines/pseudo-code-engine');

const root = path.resolve(__dirname, '../..');
const python = process.env.PYTHON_BIN || 'python3';
const sandboxAvailable = process.env.REVI_ISOLE !== '1' && ['/usr/bin/bwrap', '/usr/bin/python3', '/etc/ld.so.cache']
  .every(file => fs.existsSync(file));

function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}

function document(relative) {
  return parse5.parse(read(relative), { sourceCodeLocationInfo: true });
}

function all(node, predicate, result = []) {
  if (predicate(node)) result.push(node);
  for (const child of node.childNodes || []) all(child, predicate, result);
  return result;
}

function attribute(node, name) {
  return (node.attrs || []).find(item => item.name === name)?.value;
}

function hasClass(node, name) {
  return (attribute(node, 'class') || '').split(/\s+/).includes(name);
}

function text(node) {
  if (node.nodeName === '#text') return node.value;
  return (node.childNodes || []).map(text).join('');
}

function normalized(node) {
  return text(node).replace(/\s+/g, ' ').trim();
}

function unique(nodes, description) {
  assert.equal(nodes.length, 1, `${description} : ${nodes.length} éléments trouvés`);
  return nodes[0];
}

function pseudoText(node) {
  if (node.nodeName === '#text') return node.value;
  if (node.tagName === 'br') return '\n';
  return (node.childNodes || []).map(pseudoText).join('');
}

function pseudoContaining(doc, marker) {
  const node = unique(
    all(doc, n => hasClass(n, 'pseudo') && pseudoText(n).includes(marker)),
    `pseudo ${marker}`
  );
  return pseudoText(node).replace(/\u00a0/g, ' ');
}

function countAstLoops(node) {
  if (!node || typeof node !== 'object') return 0;
  let total = (node.type === 'ForStatement' || node.type === 'WhileStatement' || node.type === 'RepeatStatement') ? 1 : 0;
  for (const val of Object.values(node)) {
    if (Array.isArray(val)) for (const item of val) total += countAstLoops(item);
    else if (val && typeof val === 'object') total += countAstLoops(val);
  }
  return total;
}

function codeContaining(doc, marker) {
  return text(unique(all(doc, node => node.tagName === 'code' && text(node).includes(marker)), `code ${marker}`));
}

function cardContaining(doc, marker) {
  return unique(all(doc, node => hasClass(node, 'fc') && normalized(node).includes(marker)), `carte ${marker}`);
}

function questionContaining(doc, marker) {
  return unique(all(doc, node => hasClass(node, 'q') && normalized(node).includes(marker)), `QCM ${marker}`);
}

function correctAnswer(question) {
  return normalized(unique(all(question, node => node.tagName === 'button' && attribute(node, 'data-correct') === '1'), 'réponse correcte'));
}

function correctExamAnswer(question, marker) {
  assert.equal(all(question, node => node.tagName === 'button' && attribute(node, 'data-correct') === '1').length, 0,
    'simulateur-examen.html ne doit pas exposer data-correct="1"');
  const entry = unique(examQcm.filter(item => item.stem.includes(marker)), `QCM examen serveur ${marker}`);
  return entry.opts[entry.correct].replace(/<[^>]+>/g, '');
}

function exercise(id) {
  return unique(catalogue.filter(item => item.id === id), `exercice ${id}`);
}

function execute(code, stdin = '') {
  const args = sandboxAvailable ? [
    '--die-with-parent', '--unshare-net', '--unshare-pid', '--clearenv',
    '--ro-bind', '/usr', '/usr', '--symlink', 'usr/bin', '/bin',
    '--symlink', 'usr/lib', '/lib', '--symlink', 'usr/lib', '/lib64',
    '--ro-bind', '/etc/ld.so.cache', '/etc/ld.so.cache', '--proc', '/proc',
    '--dev', '/dev', '--tmpfs', '/tmp', '--chdir', '/tmp', '--setenv', 'LANG', 'C.UTF-8',
    '/usr/bin/python3', '-I', '-B', '-c', code
  ] : ['-I', '-B', '-c', code];
  const result = spawnSync(sandboxAvailable ? '/usr/bin/bwrap' : python, args, {
    input: stdin,
    encoding: 'utf8',
    timeout: 1500,
    maxBuffer: 1024 * 1024
  });
  return { status: result.status, stdout: result.stdout || '', stderr: result.stderr || '', error: result.error };
}

function expectOutput(code, stdin, expected) {
  const result = execute(code, stdin);
  assert.equal(result.status, 0, `exécution Python échouée : ${result.error || result.stderr}`);
  assert.equal(result.stdout.trim(), expected.trim());
}

async function executeAlgo(code, stdin = '') {
  const res = await PseudoCodeEngine.execute(code, stdin);
  return {
    status: res && res.status === 'success' ? 0 : 1,
    stdout: (res && res.stdout) || '',
    stderr: (res && res.stderr) || (res && res.compileError) || '',
    error: null
  };
}

async function expectAlgoOutput(code, stdin, expected) {
  const result = await executeAlgo(code, stdin);
  assert.equal(result.status, 0, `exécution pseudo-code échouée : ${result.stderr}`);
  assert.equal(result.stdout.trim(), expected.trim());
}

async function checkExercise(item) {
  for (const sample of [...item.examples, ...item.tests]) {
    await expectAlgoOutput(item.solution, sample.stdin, sample.expected);
  }
}

async function wrongOnAtLeastOneTest(item, variant) {
  assert.notEqual(variant, item.solution, 'la variante doit modifier la solution');
  for (const sample of item.tests) {
    const result = await executeAlgo(variant, sample.stdin);
    if (result.status !== 0 || result.stdout.trim() !== sample.expected.trim()) return;
  }
  assert.fail('aucun test caché ne rejette la variante');
}

test('F107 : distinguer continuation TantQue et arrêt Répéter', async () => {
  // Pilote Vague 1 : le Ch.1 ne présente plus de tableau des structures avec TantQue/Répéter (mots-clés non enseignés à ce stade) ;
  // la distinction continuation / arrêt est portée par le Ch.5, où ces boucles sont enseignées, et le Ch.1 ne les cite plus.
  assert.doesNotMatch(normalized(document('b1-algo/chapitres/chapitre1.html')), /TantQue|Répéter/);
  // Exigence d'origine rétablie (avec « arrête ») : TantQue continue tant que vraie, Répéter s'arrête quand vraie.
  assert.match(normalized(document('b1-algo/chapitres/chapitre5.html')), /TantQue.*vraie.*Répéter.*arrête.*vraie/i);
  // Vague 2 (Décision 2) : b1-algo est en pseudo-code pur, l'exemple est vérifié sur le bloc pseudo-code MenuValide.
  const example = pseudoContaining(document('b1-algo/chapitres/chapitre5.html'), 'Algorithme MenuValide');
  await expectAlgoOutput(example, '3\n1\n', 'Entrez 1 pour continuer : \nEntrez 1 pour continuer :');
  await expectAlgoOutput(example, '1\n', 'Entrez 1 pour continuer :');
});

test('F108 : conventions des signes et cartes de division', async () => {
  const chapter = document('b1-algo/chapitres/chapitre2.html');
  const content = normalized(chapter);
  assert.match(content, /-7 div 3\s*=\s*-2/);
  assert.match(content, /-7 mod 3\s*=\s*-1/);
  assert.match(content, /vers zéro/i);
  assert.match(content, /moins l['’]infini/i);
  // Vague 2 (Décision 2) : vérification exécutée en pseudo-code du cours (quotient plancher) sur le bloc DivisionNegative.
  const example = pseudoContaining(chapter, 'Algorithme DivisionNegative');
  await expectAlgoOutput(example, '', '-3 2\n-2 1');
  const cards = document('b1-algo/chapitres/cartes.html');
  assert.match(normalized(cardContaining(cards, 'Différence entre div et mod')), /négatif/i);
  const equality = normalized(cardContaining(cards, 'Quelle égalité relie dividende'));
  assert.match(equality, /a ≥ 0/);
  assert.match(equality, /b > 0/);
  assert.match(normalized(document('b1-algo/chapitres/formules.html')), /-7 mod 3.*-1/);
});

test('F110 : zéro ou une branche selon la présence de Sinon', async () => {
  const chapter = document('b1-algo/chapitres/chapitre3.html');
  const question = questionContaining(chapter, 'Au maximum, combien de branches');
  assert.match(correctAnswer(question), /Une seule/i);
  assert.match(normalized(question), /aucune.*Sinon/i);
  // Vague 2 (Décision 2) : exécution du bloc pseudo-code Sinon Si du Ch.3.
  const code = pseudoContaining(chapter, 'Sinon Si note >= 8');
  for (const [score, output] of [[12, 'Admis'], [9, 'Rattrapage'], [4, 'Ajourné']]) {
    await expectAlgoOutput(code, `${score}\n`, output);
  }
  const simulation = questionContaining(document('b1-algo/chapitres/simulateur-examen.html'), 'si aucune condition');
  assert.match(correctExamAnswer(simulation, 'si aucune condition'), /Aucune branche/i);
  await expectAlgoOutput('Algorithme SansSinon\nVariable x : Entier\nDébut\n  x ← 0\n  Si x > 2 Alors\n    Écrire "première"\n  Sinon Si x > 1 Alors\n    Écrire "seconde"\n  FinSi\n  Écrire "fin"\nFin', '', 'fin');
});

test('F111 : Syracuse positive, entrées invalides et conjecture', async () => {
  const chapter = document('b1-algo/chapitres/chapitre5.html');
  const content = normalized(chapter);
  assert.match(content, /entier strictement positif/i);
  assert.match(content, /pas démontr[ée].*tous les entiers positifs/i);
  // Vague 2 (Décision 2) : exécution du bloc pseudo-code SyracuseComplet du Ch.5.
  const code = pseudoContaining(chapter, 'Algorithme SyracuseComplet');
  for (const [input, output] of [['1\n', '0'], ['6\n', '8'], ['0\n', 'La valeur doit être strictement positive.'], ['-3\n', 'La valeur doit être strictement positive.']]) {
    await expectAlgoOutput(code, input, output);
  }
  const card = normalized(cardContaining(document('b1-algo/chapitres/cartes.html'), 'Syracuse : que fait-on'));
  assert.match(card, /strictement positif/i);
  assert.match(card, /conjecture/i);
});

test('F113 : réaffectation locale et mutation de liste partagée', async () => {
  const chapter = document('b1-algo/chapitres/chapitre7.html');
  // Vague 2 (Décision 2) : exécution du bloc pseudo-code DemoPorteeTableau du Ch.7.
  const code = pseudoContaining(chapter, 'Procédure Remplacer(liste)');
  await expectAlgoOutput(code, '', '1 2\n42 2');
  assert.match(normalized(chapter), /réaffectation.*locale/i);
  assert.match(normalized(chapter), /liste partagée/i);
  const question = questionContaining(chapter, 'Une fonction reçoit une liste');
  assert.match(correctAnswer(question), /visible.*appelant/i);
  const cards = document('b1-algo/chapitres/cartes.html');
  assert.match(normalized(cardContaining(cards, 'Portée d’une variable locale')), /boucle.*ne crée pas/i);
  assert.match(normalized(cardContaining(cards, 'variables globales')), /effets de bord/i);
});

test('F114 : initialisation de la matrice dans le bloc autonome', async () => {
  // Vague 2 (Décision 2) : vérification exécutée sur le bloc pseudo-code LectureMatrice3x4 du Ch.8.
  const code = pseudoContaining(document('b1-algo/chapitres/chapitre8.html'), 'Algorithme LectureMatrice3x4');
  await expectAlgoOutput(code, '1 2 3 4\n5 6 7 8\n9 10 11 12\n', '7');
});

test('F115 : schéma classique à deux boucles et contre-exemple à une boucle', async () => {
  const chapter = document('b1-algo/chapitres/chapitre8.html');
  const question = questionContaining(chapter, 'méthode à deux boucles étudiée');
  assert.match(correctAnswer(question), /Deux.*imbriquées/i);
  assert.match(normalized(question), /seule boucle/i);
  // Vague 2 (Décision 2) : exécution du contre-exemple pseudo-code ParcoursUneBoucle et contrôle AST = 1 boucle.
  const code = pseudoContaining(chapter, 'Algorithme ParcoursUneBoucle');
  await expectAlgoOutput(code, '', '1\n2\n3\n4\n5\n6');
  const ast = new PseudoCodeEngine.Parser(new PseudoCodeEngine.Lexer(code).tokenize()).parse();
  assert.equal(countAstLoops(ast), 1, 'ParcoursUneBoucle doit contenir exactement 1 boucle');
  const card = normalized(cardContaining(document('b1-algo/chapitres/cartes.html'), 'Quelle est la méthode classique pour parcourir une matrice'));
  assert.match(card, /une seule boucle/i);
});

test('F116 : PGCD non négatif, zéro et entiers négatifs', async () => {
  const chapter = document('b1-algo/chapitres/chapitre9.html');
  // Vague 2 (Décision 2) : vérification du bloc pseudo-code DemoPgcd du Ch.9 + tous les 625 couples [-12..12]² en pseudo-code.
  const code = pseudoContaining(chapter, 'Algorithme DemoPgcd');
  await expectAlgoOutput(code, '', '6\n14\n0');
  const fnDef = code.slice(code.indexOf('Fonction pgcd'), code.indexOf('FinFonction') + 'FinFonction'.length);
  const gcdJs = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y !== 0) { const t = x % y; x = y; y = t; } return x; };
  const expectedLines = [];
  for (let a = -12; a <= 12; a++) {
    for (let b = -12; b <= 12; b++) expectedLines.push(String(gcdJs(a, b)));
  }
  const exhaustif = [
    'Algorithme TestPgcdExhaustif',
    fnDef,
    'Variables a, b : Entier',
    'Début',
    '  Pour a De -12 À 12 Faire',
    '    Pour b De -12 À 12 Faire',
    '      Écrire pgcd(a, b)',
    '    FinPour',
    '  FinPour',
    'Fin'
  ].join('\n');
  await expectAlgoOutput(exhaustif, '', expectedLines.join('\n'));
  const question = questionContaining(chapter, 'Que renvoie pgcd(a, 0)');
  assert.match(correctAnswer(question), /(?:Abs\(a\)|\|a\|)/i);
  assert.match(normalized(chapter), /pgcd\(0, 0\)\s*=\s*0/i);
  const item = exercise('algo-c9-e3');
  await checkExercise(item);
  for (const [input, output] of [['2\n3\n-8\n0\n', '8\n8'], ['2\n3\n0\n-8\n', '8\n8'], ['2\n3\n0\n0\n', '8\n0']]) {
    await expectAlgoOutput(item.solution, input, output);
  }
  await wrongOnAtLeastOneTest(item, item.solution.replace('Retourner Abs(a)', 'Retourner a'));
  await wrongOnAtLeastOneTest(item, item.solution.replace('Retourner Abs(a)', 'Retourner Abs(b)'));
});

test('F117 : trace à quatre passages et exercice borné', async () => {
  const chapter = document('b1-algo/chapitres/chapitre9.html');
  assert.match(normalized(chapter), /vérification.*pas obligatoire/i);
  const trace = unique(all(chapter, node => node.tagName === 'table' && normalized(node).includes('Tableau avant') && normalized(node).includes('Échanges')), 'table de trace');
  const rows = all(trace, node => node.tagName === 'tr').slice(1).map(row => all(row, node => node.tagName === 'td').map(normalized));
  assert.equal(rows.length, 4);
  const traceCode = `values = [5, 2, 8, 1]\nwhile True:\n    before = " ".join(map(str, values))\n    swaps = []\n    for index in range(len(values) - 1):\n        if values[index] > values[index + 1]:\n            swaps.append(f"({values[index]},{values[index + 1]})")\n            values[index], values[index + 1] = values[index + 1], values[index]\n    print(before + "|" + (", ".join(swaps) or "aucun") + "|" + " ".join(map(str, values)))\n    if not swaps:\n        break`;
  const observed = execute(traceCode);
  assert.equal(observed.status, 0, observed.stderr);
  const lines = observed.stdout.trim().split('\n').map(line => line.split('|'));
  for (let index = 0; index < rows.length; index++) {
    assert.equal(rows[index][1], lines[index][0]);
    assert.equal(rows[index][2], lines[index][1]);
    if (index < 3) assert.equal(rows[index][3], lines[index][2]);
  }
  const item = exercise('algo-c9-e1');
  assert.match(item.brief, /réduisez d’une case/i);
  await checkExercise(item);
  await expectAlgoOutput(item.solution, '4\n5\n2\n8\n1\n', '1 2 5 8\n3');
});

test('F118 : lecture autorisée dans le programme principal, calculs en fonctions', async () => {
  const item = exercise('algo-c10-e3');
  assert.match(item.brief, /lecture des durées peut se faire dans le programme principal/i);
  assert.match(item.brief, /boucles de calcul doivent se trouver dans les fonctions/i);
  const chapter = document('b1-algo/chapitres/chapitre10.html');
  const lab = unique(all(chapter, node => attribute(node, 'data-exercise') === item.id), 'bloc F118');
  assert.match(normalized(lab), /lecture des durées peut se faire dans le programme principal/i);
  for (const src of [item.starter, item.solution]) {
    const ast = new PseudoCodeEngine.Parser(new PseudoCodeEngine.Lexer(src).tokenize()).parse();
    const fnCount = Object.keys(ast.functions || {}).length;
    assert.equal(fnCount, 2);
  }
  await checkExercise(item);
});

test('F119 : progression entière bornée, contre-exemple et récursion', async () => {
  const chapter = document('b1-algo/chapitres/chapitre5.html');
  assert.match(normalized(chapter), /entier.*diminue.*strictement/i);
  assert.match(normalized(chapter), /divis.*par deux.*sans jamais atteindre zéro/i);
  // Vague 2 (Décision 2) : exécution du bloc pseudo-code Decompte du Ch.5.
  const code = pseudoContaining(chapter, 'Algorithme Decompte');
  await expectAlgoOutput(code, '', '0');
  const rational = 'from fractions import Fraction\nx = Fraction(1)\nfor step in range(100):\n    x /= 2\nassert x > 0\nprint("positif après 100 divisions exactes")';
  expectOutput(rational, '', 'positif après 100 divisions exactes');
  const question = questionContaining(chapter, 'garantit l’arrêt de la boucle');
  assert.match(correctAnswer(question), /diminuer.*1/i);
  // Vague 2 (2026-11-24) : les Ch.6-10 (dont la récursivité, Ch.9) sont étiquetés « complément hors programme »
  // et exclus du simulateur d'examen (qui reste borné aux Ch.1-5 sourcés B1). L'exigence F119 sur la terminaison
  // récursive reste vérifiée sur le QCM d'entraînement du Ch.9, et le simulateur vérifie la terminaison de boucle.
  const chapter9 = document('b1-algo/chapitres/chapitre9.html');
  const recursion = questionContaining(chapter9, 'garantissent qu’une fonction récursive se termine');
  assert.match(correctAnswer(recursion), /cas de base.*diminue/i);
  const simulator = document('b1-algo/chapitres/simulateur-examen.html');
  assert.doesNotMatch(normalized(simulator), /fonction récursive/i);
  const loopStop = questionContaining(simulator, 'provoque une boucle infinie');
  assert.match(correctExamAnswer(loopStop, 'provoque une boucle infinie'), /faire évoluer/i);
  assert.match(normalized(cardContaining(document('b1-algo/chapitres/cartes.html'), 'terminaison d’une boucle')), /progresser strictement/i);
});

test('F109 : format et première égalité préservés', async () => {
  const item = exercise('algo-c3-e2');
  assert.match(item.brief, /Max : 9 \(position 2\).*première position/s);
  await checkExercise(item);
  await expectAlgoOutput(item.solution, '-5\n-5\n-8\n', 'Max : -5 (position 1)');
  await wrongOnAtLeastOneTest(item, item.solution.replaceAll('> maximum', '>= maximum'));
});

test('F112 : tableau non vide et valeur négative préservés', async () => {
  const item = exercise('algo-c6-e1');
  assert.match(item.brief, /n ≥ 1.*au moins une valeur/s);
  await checkExercise(item);
  await expectAlgoOutput(item.solution, '1\n-9\n', '-9\n-9');
  // Vague 2 (base 1, notation ←) : la mutation vérifie toujours qu'initialiser maximum à 0 échoue sur un tableau tout négatif.
  await wrongOnAtLeastOneTest(item, item.solution.replace('maximum ← T[1]', 'maximum ← 0'));
});

test('F205 : tri par sélection et dernier échange préservés', async () => {
  const item = exercise('algo-c6-e3');
  await checkExercise(item);
  await expectAlgoOutput(item.solution, '2\n5\n1\n', '1 5');
  // Vague 2 (base 1) : s'arrêter à n - 2 au lieu de n - 1 oublie les deux dernières cases.
  await wrongOnAtLeastOneTest(item, item.solution.replace('Pour depart De 1 À n - 1', 'Pour depart De 1 À n - 2'));
});

test('F206 : frontières strictes de facturation préservées', async () => {
  const item = exercise('algo-c10-e1');
  await checkExercise(item);
  for (const [quantity, expected] of [[10, 1000], [11, 1045], [50, 4750], [51, 4590]]) {
    await expectAlgoOutput(item.solution, `100\n${quantity}\n`, String(expected));
  }
  await wrongOnAtLeastOneTest(item, item.solution.replace('quantite > 10', 'quantite >= 10'));
  await wrongOnAtLeastOneTest(item, item.solution.replace('quantite > 50', 'quantite >= 50'));
});

test('Blocs générés : les dix chapitres B1 algorithmique restent synchronisés', () => {
  for (let chapter = 1; chapter <= 10; chapter++) {
    const content = read(`b1-algo/chapitres/chapitre${chapter}.html`);
    assert.equal(finalizeChapter(content, 'b1-algo', chapter), content, `chapitre ${chapter} désynchronisé`);
  }
});

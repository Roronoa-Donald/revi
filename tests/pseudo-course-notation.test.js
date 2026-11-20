'use strict';

/**
 * Notation du cours de pseudo-code (Vague 0, lot W0.2 : décisions D-SI, D-ECRIRE, D-BASE).
 * - les 17 fixtures tirées mot pour mot des blocs `.pseudo` du cours (tests/fixtures/pseudo-course-notation.json) ;
 * - des cas limites : Si en ligne et Sinon pendant, FinSi toléré/orphelin, Écrire/Afficher, bornes, Selon, Échanger, Procédure.
 * La non-régression du dialecte historique (<-, Afficher, base 0) reste couverte par execution-engines.test.js et b1-algo-lot*.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('../assets/js/engines/pseudo-code-engine.js');
const data = require('./fixtures/pseudo-course-notation.json');

test('17 fixtures du cours : sources telles quelles, sortie exacte', async () => {
  assert.equal(data.fixtures.length, 17);
  for (const f of data.fixtures) {
    const r = await engine.execute(f.source, f.stdin);
    assert.equal(r.status, 'success', f.id + ' : ' + (r.compileError || r.stderr));
    assert.equal(r.stdout, f.expected, f.id);
  }
});

const cases = [
['afficher-espace','Afficher("a", 1)\n','', 'a 1\n'],
['ecrire-concat','Écrire "a", 1\n','', 'a1\n'],
['dangling-else','Lire a, b\nSi a > 0 Alors Si b > 0 Alors Écrire "AB"\nSinon Écrire "A seul"\n','1 0','A seul\n'],
['finsi-orphelin','Écrire 1\nFinSi\n','','ERR:FinSi sans Si ouvert'],
['finsi-toleré','Lire x\nSi x > 0 Alors Écrire "pos"\nFinSi\nÉcrire "fin"\n','1','pos\nfin\n'],
['nested-inline-in-block','Lire a, b\nSi a > 0 Alors\n  Si b > 0 Alors Écrire "ab"\nFinSi\nÉcrire "ok"\n','1 1','ab\nok\n'],
['proc-in-expr','Procédure P(x : Entier)\n  Écrire x\nFinProcédure\nDébut\n  y ← P(3)\nFin\n','','ERR:procédure'],
['bornes','Tableau T[1..3] : Entiers\nT[0] ← 1\n','','ERR:1 à 3'],
['bornes-base0','Tableau T[3] : Entiers\nT[3] ← 1\n','','ERR:0 à 2'],
['2d-brackets','Tableau M[2][2] : Entiers\nM[1][1] ← 5\nÉcrire M[1,1]\n','','5\n'],
['fin-var','fin ← 4\ndebut ← 1\nÉcrire fin - debut\n','','3\n'],
['fin-si-mot','Lire n\nSi n > 0 Alors Écrire "p" Sinon Écrire "n" Fin Si\n','-1','n\n'],
['selon-bloc','Lire x\nSelon x Faire\n 1 :\n   Écrire "un"\n   Écrire "!"\n 2 : Écrire "deux"\n Sinon :\n   Écrire "autre"\nFinSelon\n','1','un\n!\n'],
['selon-sinon','Lire x\nSelon x Faire\n 1 : Écrire "un"\n Sinon Écrire "autre"\nFin Selon\n','9','autre\n'],
['echanger-scalaire','a ← 1\nb ← 2\nÉchanger a et b\nÉcrire a, b\n','','21\n'],
['jusqu-typo','i ← 0\nRépéter\n i ← i + 1\nJusqu’à i = 3\nÉcrire i\n','','3\n'],
['unicode-mult','Écrire 6 × 7 − 2 ≠ 40\n','','VRAI?'],
['sans-saut','Écrire "a" (sans saut de ligne)\nÉcrire "b"\n','','ab\n'],
['debut-fin-prog','Algorithme T\nVariable x : Entier\nDébut\n x ← 2\n Écrire x\nFin\n','','2\n'],
['si-block-else-inline','Lire x\nSi x > 0 Alors\n Écrire "p"\nSinon Écrire "n"\nFinSi\n','-2','n\n'],
['sinon-si-inline-chain','Lire n\nSi n < 0 Alors Écrire "neg"\nSinon Si n = 0 Alors Écrire "zero"\nSinon Écrire "pos"\n','0','zero\n'],
['retourner-vide-fonction','Fonction f(x : Entier) : Entier\n Retourner\nFinFonction\nÉcrire f(1)\n','','ERR:doit renvoyer'],
];

for (const [id, src, stdin, exp] of cases) {
  test('cas limite : ' + id, async () => {
    const r = await engine.execute(src, stdin);
    const msg = r.compileError || r.stderr || '';
    if (exp.startsWith('ERR:')) {
      assert.notEqual(r.status, 'success', id + ' devait échouer');
      assert.ok(msg.includes(exp.slice(4)), id + ' : message « ' + msg + ' » sans « ' + exp.slice(4) + ' »');
    } else if (exp === 'VRAI?') {
      assert.equal(r.status, 'success');
      assert.equal(r.stdout, 'false\n'); // 6 × 7 − 2 ≠ 40 : 40 ≠ 40
    } else {
      assert.equal(r.status, 'success', id + ' : ' + msg);
      assert.equal(r.stdout, exp);
    }
  });
}

// Revue W0.2 (cycle 1) : régressions R-01, R-03, R-05 et règle documentée R-02.
const wrapProg = (body) => 'Algorithme t\nVariables a, b, c, x : Entier\nDébut\n' + body + '\nFin';

test('R-01 : Si en ligne dans un Sinon en bloc n\'avale pas le FinSi du Sinon', async () => {
  const r = await engine.execute(wrapProg('a ← 0\nb ← 1\nSi a = 1 Alors Écrire 1\nSinon\n  Si b = 1 Alors Écrire 2\nFinSi\nÉcrire "fin"'), '');
  assert.equal(r.status, 'success');
  assert.equal(r.stdout, '2\nfin\n');
});

test('R-01 : chaîne SinonSi en ligne suivie d\'un Sinon en bloc, un seul FinSi', async () => {
  const r = await engine.execute(wrapProg('a ← 2\nSi a = 1 Alors\n Écrire 1\nSinonSi a = 2 Alors Écrire 2\nSinon\n Écrire 3\nFinSi'), '');
  assert.equal(r.status, 'success');
  assert.equal(r.stdout, '2\n');
});

test('R-02 (règle documentée) : un Sinon se rattache au Si en ligne le plus proche, même dans un Selon', async () => {
  const r = await engine.execute(wrapProg('x ← 1\nc ← 0\nSelon x Faire\n 1 : Si c = 1 Alors Écrire "a"\n Sinon Écrire "autre"\nFinSelon'), '');
  assert.equal(r.status, 'success');
  assert.equal(r.stdout, 'autre\n');
});

test('R-03 : espaces insécables, BOM et guillemets typographiques (copier-coller) acceptés', async () => {
  let r = await engine.execute(wrapProg('Si 1 = 1 Alors\n  Écrire 1\nFinSi'), '');
  assert.equal(r.stdout, '1\n');
  r = await engine.execute('﻿' + wrapProg('Écrire 1'), '');
  assert.equal(r.stdout, '1\n');
  r = await engine.execute(wrapProg('Écrire «x»\nÉcrire “y”'), '');
  assert.equal(r.stdout, 'x\ny\n');
});

test('R-03 : un caractère réellement invalide est une erreur lexicale (compile_error)', async () => {
  const r = await engine.execute(wrapProg('Écrire 1 @ 2'), '');
  assert.equal(r.status, 'compile_error');
  assert.match(r.compileError, /Erreur lexicale/);
});

test('R-05 : SortirDeBoucle hors boucle (programme ou procédure) est une erreur claire', async () => {
  let r = await engine.execute(wrapProg('SortirDeBoucle'), '');
  assert.equal(r.status, 'runtime_error');
  assert.match(r.stderr, /SortirDeBoucle/);
  assert.doesNotMatch(r.stderr, /object Object/);
  r = await engine.execute('Algorithme t\nProcédure p()\nDébut\n SortirDeBoucle\nFinProcédure\nVariables i : Entier\nDébut\nPour i de 1 à 3 Faire\n p()\nFinPour\nÉcrire "x"\nFin', '');
  assert.equal(r.status, 'runtime_error', 'la boucle de l\'appelant n\'est plus interrompue silencieusement');
});

test('non-régression dialecte historique : « algo Début » sur une seule ligne d\'en-tête', async () => {
  const r = await engine.execute('algo Début\n  Afficher(42)\nFin', '');
  assert.equal(r.status, 'success');
  assert.equal(r.stdout, '42\n');
});

// Revue W0.2 R-01/R-02 : formes d'en-tête et « ; » du dialecte historique, acceptées par l'ancien moteur.
test('non-régression dialecte historique : en-têtes avec chaîne, commentaire, « ; », NBSP', async () => {
  const forms = [
    ['Algorithme "Mon test" Début\nÉcrire 1\nFin', '1'],
    ['Algo X Début /* c */\nÉcrire 2\nFin', '2'],
    ['Algo X Début ;\nÉcrire 3\nFin', '3'],
    ['Algorithme X; Début\nÉcrire 4\nFin', '4'],
    ['Algo X Début  \nÉcrire 5\nFin', '5'],
    ['Début\n Écrire 7; Fin', '7'],
    ['Variable début : Entier\nDébut\n début ← 10\n Écrire début\nFin', '10']
  ];
  for (const [code, out] of forms) {
    const r = await engine.execute(code, '');
    assert.equal(r.status, 'success', code + ' -> ' + (r.stderr || r.compileError));
    assert.equal(r.stdout.trim(), out, code);
  }
});

test('« Début » en milieu de ligne après une instruction reste une erreur (jamais un bloc silencieux)', async () => {
  for (const code of [
    'Algo X\nVariable x, y : Entier\nDébut\n x ← y Début\nFin',
    'Algo X\nDébut\n Écrire 1 Début\nFin'
  ]) {
    const r = await engine.execute(code, '');
    assert.notEqual(r.status, 'success', code);
  }
});

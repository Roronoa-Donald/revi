'use strict';

/** EVAL-002 (faux négatifs) et EVAL-003 (faux positifs) du comparateur « analyse ». */
const test = require('node:test');
const assert = require('node:assert/strict');
const { matchOutputs } = require('../server/exercises/runner');

const ex = { language: 'analyse' };
const ok = (actual, expected) => matchOutputs(actual, expected, {}, ex);

test('EVAL-002 : écarts typographiques acceptés (apostrophe, signe moins, point final, milliers)', () => {
  assert.equal(ok("l’arbre", "l'arbre"), true);
  assert.equal(ok('−3', '-3'), true);
  assert.equal(ok('42.', '42'), true);
  assert.equal(ok('Réponse : oui.', 'Réponse : oui'), true);
  assert.equal(ok('1 234 567', '1234567'), true);
  assert.equal(ok('1 234 567', '1234567'), true);
  assert.equal(ok('2 / 3', '2/3'), true);
});

test('EVAL-002 : un point décimal ou un point d\'adresse n\'est pas un point final', () => {
  assert.equal(ok('3.', '3.5'), false);
  assert.equal(ok('192.168.1.', '192.168.1.0'), false);
});

test('EVAL-003 : unités différentes refusées, y compris avec une variante sans unité', () => {
  assert.equal(ok('5 ms', '5 km'), false);
  assert.equal(ok('2,5 ms', '2,5 cm||2,5||2.5||2,5cm'), false);
  assert.equal(ok('2,5 cm', '2,5 cm||2,5||2.5||2,5cm'), true);
  assert.equal(ok('2,5', '2,5 cm||2,5'), true);
});

test('EVAL-003 : « 25 » n\'est pas « 25 % »', () => {
  assert.equal(ok('25', '25 %'), false);
  assert.equal(ok('25 %', '25'), false);
  assert.equal(ok('25%', '25 %'), true);
});

test('EVAL-003 : IPv4 et versions pointées ne perdent pas leur dernier « .0 »', () => {
  assert.equal(ok('192.168.1', '192.168.1.0'), false);
  assert.equal(ok('10.0.0', '10.0.0.0'), false);
  assert.equal(ok('192.168.1.0', '192.168.1.0'), true);
});

test('EVAL-003 : intervalles ouverts/fermés distincts, dates jamais lues comme fractions', () => {
  assert.equal(ok(']0;1[', '[0;1]'), false);
  assert.equal(ok('[0;1]', '[0;1]'), true);
  assert.equal(ok('1', '03/03'), false);
  assert.equal(ok('03/03', '03/03'), true);
});

test('non-régression : fractions et décimaux, virgule/point', () => {
  assert.equal(ok('0,25', '1/4'), true);
  assert.equal(ok('0.25', '0,25'), true);
  assert.equal(ok('0,3', '1/4'), false);
});

test('EVAL-003 (revue R-01) : le point final ne contourne pas la règle d\'unité sur variantes « || »', () => {
  assert.equal(ok('2,5 ms.', '2,5 cm||2,5'), false);
  assert.equal(ok('2,5 ms', '2,5 cm||2,5'), false);
  assert.equal(ok('2,5 cm.', '2,5 cm||2,5'), true);
  assert.equal(ok('2,5.', '2,5 cm||2,5'), true);
});

test('EVAL-003 (revue R-02) : une fraction ressemblant à une date reste comparée numériquement', () => {
  assert.equal(ok('10/12', '5/6'), true);
  assert.equal(ok('5/6', '10/12'), true);
  assert.equal(ok('20/10', '2'), true);
  assert.equal(ok('2,5', '25/10'), true);
  // Dates fortes (zéro de tête ou année) : toujours textuelles.
  assert.equal(ok('1', '03/03'), false);
  assert.equal(ok('03/03/2025', '03/03/2025'), true);
  assert.equal(ok('1', '05/06/2025'), false);
});

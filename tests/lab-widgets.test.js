'use strict';

/** W0.7a : composants d'exercice sans code (ordre, association, menu fermé). Node, sans DOM. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const JS_PATH = path.join(ROOT, 'assets', 'js', 'lab-widgets.js');
const CSS_PATH = path.join(ROOT, 'assets', 'css', 'lab-widgets.css');
const LabWidgets = require(JS_PATH);

/** Générateur déterministe (mulberry32) : aucun Math.random. */
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(n, rand) {
  const arr = [];
  for (let i = 1; i <= n; i++) arr.push(i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

const ORDER_5 = { items: ['on décroche', 'on compose', 'on parle', 'on raccroche', 'on sonne'] };
const ASSOC_3 = { left: ['Tension', 'Courant', 'Résistance'], right: ['Ohm', 'Volt', 'Ampère', 'Watt'], allowNone: true };
const SELECT_3 = { options: ['Oui', 'Non', 'Peut être'] };

test('parseDirective : valide pour les trois types', () => {
  const o = LabWidgets.parseDirective('# @widget:order {"items":["on décroche","on compose","on parle"]}');
  assert.deepEqual(o, { type: 'order', spec: { items: ['on décroche', 'on compose', 'on parle'] } });
  const a = LabWidgets.parseDirective('# @widget:assoc {"left":["a","b"],"right":["x","y"]}');
  assert.equal(a.type, 'assoc');
  assert.deepEqual(a.spec.right, ['x', 'y']);
  const s = LabWidgets.parseDirective('  # @widget:select {"options":["Oui","Non"],"value":"index"}');
  assert.deepEqual(s, { type: 'select', spec: { options: ['Oui', 'Non'], value: 'index' } });
});

test('parseDirective : null pour une ligne ordinaire', () => {
  assert.equal(LabWidgets.parseDirective('# Données : x'), null);
  assert.equal(LabWidgets.parseDirective('echo bonjour'), null);
  assert.equal(LabWidgets.parseDirective(42), null);
});

test('parseDirective : {error} pour JSON cassé, type inconnu, JSON absent', () => {
  const broken = LabWidgets.parseDirective('# @widget:order {"items":[');
  assert.equal(typeof broken.error, 'string');
  assert.equal(broken.type, undefined);
  const unknown = LabWidgets.parseDirective('# @widget:quiz {}');
  assert.equal(typeof unknown.error, 'string');
  const missing = LabWidgets.parseDirective('# @widget:order');
  assert.equal(typeof missing.error, 'string');
  const noType = LabWidgets.parseDirective('# @widget: {}');
  assert.equal(typeof noType.error, 'string');
});

test('validateSpec : cas limites acceptés (order 2 et 12 items)', () => {
  assert.deepEqual(LabWidgets.validateSpec('order', { items: ['a', 'b'] }), []);
  const twelve = [];
  for (let i = 0; i < 12; i++) twelve.push('élément ' + i);
  assert.deepEqual(LabWidgets.validateSpec('order', { items: twelve }), []);
});

test('validateSpec : rejets order, assoc, select', () => {
  assert.ok(LabWidgets.validateSpec('order', { items: ['seul'] }).length > 0, '1 item');
  const thirteen = [];
  for (let i = 0; i < 13; i++) thirteen.push('x' + i);
  assert.ok(LabWidgets.validateSpec('order', { items: thirteen }).length > 0, '13 items');
  assert.ok(LabWidgets.validateSpec('order', { items: ['a', '  '] }).length > 0, 'chaîne vide');
  assert.ok(LabWidgets.validateSpec('select', { options: ['Oui', 'Oui'] }).length > 0, 'doublons select');
  assert.ok(LabWidgets.validateSpec('select', { options: ['a', 'b'], value: 'nombre' }).length > 0, 'value inconnu');
  assert.deepEqual(LabWidgets.validateSpec('select', { options: ['a', 'b'] }), []);
  assert.ok(LabWidgets.validateSpec('assoc', { left: ['a', 'b'], right: ['x', 'y'], allowNone: 'oui' }).length > 0);
  const nine = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  assert.ok(LabWidgets.validateSpec('assoc', { left: nine, right: ['x', 'y'] }).length > 0, 'left 9');
  assert.deepEqual(LabWidgets.validateSpec('assoc', { left: ['a', 'b'], right: ['x', 'y'] }), []);
  assert.ok(LabWidgets.validateSpec('quiz', {}).length > 0, 'type inconnu');
  assert.ok(LabWidgets.validateSpec('order', null).length > 0, 'spec null');
});

test('serialize/deserialize : aller-retour sur 50 permutations (ordre)', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const n = 2 + (seed % 11);
    const spec = { items: Array.from({ length: n }, (_, i) => 'i' + i) };
    const state = shuffled(n, rng(seed));
    const text = LabWidgets.serialize('order', spec, state);
    assert.deepEqual(LabWidgets.deserialize('order', spec, text), state, 'seed ' + seed);
  }
});

test('serialize/deserialize : aller-retour sur 50 associations', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const nl = 2 + (seed % 7);
    const nr = 2 + (seed % 9);
    const allowNone = seed % 2 === 0;
    const spec = {
      left: Array.from({ length: nl }, (_, i) => 'g' + i),
      right: Array.from({ length: nr }, (_, j) => 'd' + j),
      allowNone: allowNone
    };
    const rand = rng(seed);
    const state = [];
    for (let i = 0; i < nl; i++) {
      if (allowNone && rand() < 0.3) state.push(null);
      else state.push(1 + Math.floor(rand() * nr));
    }
    const text = LabWidgets.serialize('assoc', spec, state);
    assert.deepEqual(LabWidgets.deserialize('assoc', spec, text), state, 'seed ' + seed);
  }
});

test('serialize/deserialize : aller-retour sur 50 choix de menu fermé (text et index)', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const n = 2 + (seed % 7);
    const options = Array.from({ length: n }, (_, j) => 'Option ' + seed + '-' + j + ' é');
    const spec = { options: options, value: seed % 2 === 0 ? 'index' : 'text' };
    const rand = rng(seed);
    const state = seed % 3 === 0 ? null : options[Math.floor(rand() * n)];
    const text = LabWidgets.serialize('select', spec, state);
    assert.deepEqual(LabWidgets.deserialize('select', spec, text), state, 'seed ' + seed);
  }
});

test('réponses pilotes : e1/e8 ordre "2 4 1 3 5"', () => {
  assert.equal(LabWidgets.serialize('order', ORDER_5, [2, 4, 1, 3, 5]), '2 4 1 3 5');
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, '2 4 1 3 5'), [2, 4, 1, 3, 5]);
  assert.deepEqual(LabWidgets.initialState('order', ORDER_5), [1, 2, 3, 4, 5]);
});

test('réponses pilotes : e2 association avec allowNone et distracteur non associé', () => {
  assert.equal(LabWidgets.serialize('assoc', ASSOC_3, [3, 1, 2]), '1=3 2=1 3=2');
  assert.deepEqual(LabWidgets.deserialize('assoc', ASSOC_3, '1=3 2=1 3=2'), [3, 1, 2]);
  assert.equal(LabWidgets.serialize('assoc', ASSOC_3, [3, null, 2]), '1=3 2=- 3=2');
  assert.deepEqual(LabWidgets.deserialize('assoc', ASSOC_3, '1=3 2=- 3=2'), [3, null, 2]);
  assert.deepEqual(LabWidgets.initialState('assoc', ASSOC_3), [null, null, null]);
});

test('réponses pilotes : e9 menu fermé en texte et en index', () => {
  assert.equal(LabWidgets.serialize('select', SELECT_3, 'Non'), 'Non');
  assert.equal(LabWidgets.deserialize('select', SELECT_3, 'Non'), 'Non');
  const byIndex = Object.assign({}, SELECT_3, { value: 'index' });
  assert.equal(LabWidgets.serialize('select', byIndex, 'Non'), '2');
  assert.equal(LabWidgets.deserialize('select', byIndex, '2'), 'Non');
  assert.equal(LabWidgets.serialize('select', SELECT_3, null), '');
  assert.equal(LabWidgets.deserialize('select', SELECT_3, ''), null);
  assert.equal(LabWidgets.initialState('select', SELECT_3), null);
});

test('deserialize : texte invalide renvoie l’état initial, sans exception', () => {
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, '1 1 2'), [1, 2, 3, 4, 5]);
  // Doublon à longueur correcte (le contrôle `seen` est seul à le refuser) et espaces autour (trim).
  assert.deepEqual(LabWidgets.deserialize('order', { items: ['a', 'b', 'c'] }, '1 1 2'), [1, 2, 3]);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, '1 1 3 4 5'), [1, 2, 3, 4, 5]);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, '  2 4 1 3 5  '), [2, 4, 1, 3, 5]);
  assert.ok(LabWidgets.validateSpec('order', { items: ['a', 'x'.repeat(301)] }).length > 0);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, '1 2'), [1, 2, 3, 4, 5]);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, '2 4 1 3 9'), [1, 2, 3, 4, 5]);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, 'abc'), [1, 2, 3, 4, 5]);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, ''), [1, 2, 3, 4, 5]);
  assert.deepEqual(LabWidgets.deserialize('order', ORDER_5, null), [1, 2, 3, 4, 5]);
  assert.deepEqual(LabWidgets.deserialize('assoc', ASSOC_3, '1=3 2=1 3=0'), [null, null, null]);
  assert.deepEqual(LabWidgets.deserialize('assoc', ASSOC_3, '1=3 2=1 9=2'), [null, null, null]);
  assert.deepEqual(LabWidgets.deserialize('assoc', { left: ['a', 'b'], right: ['x', 'y'], allowNone: false }, '1=1 2=-'), [null, null]);
  assert.equal(LabWidgets.deserialize('select', SELECT_3, 'Inconnu'), null);
  assert.equal(LabWidgets.deserialize('select', SELECT_3, undefined), null);
  assert.doesNotThrow(() => LabWidgets.deserialize('order', null, '1 2'));
  assert.doesNotThrow(() => LabWidgets.serialize('assoc', null, [1]));
});

test('mount : spécification invalide, rien d’inséré, avertissement console', () => {
  const warn = console.warn;
  const calls = [];
  console.warn = function () { calls.push(Array.from(arguments)); };
  try {
    const handle = LabWidgets.mount(null, null, 'order', { items: ['seul'] });
    assert.equal(typeof handle.destroy, 'function');
    handle.destroy();
  } finally {
    console.warn = warn;
  }
  assert.equal(calls.length, 1);
});

test('mount : sans DOM (Node), renvoie un handle sans lever d’exception', () => {
  const handle = LabWidgets.mount(null, null, 'select', SELECT_3);
  assert.equal(typeof handle.destroy, 'function');
  assert.doesNotThrow(() => handle.destroy());
});

test('statique : pas d’innerHTML, eval, Function(, fetch ni XMLHttpRequest', () => {
  const src = fs.readFileSync(JS_PATH, 'utf8');
  for (const forbidden of ['innerHTML', 'eval', 'Function(', 'fetch', 'XMLHttpRequest']) {
    assert.equal(src.includes(forbidden), false, 'interdit : ' + forbidden);
  }
});

test('statique : aucun global autre que LabWidgets dans le navigateur', () => {
  const src = fs.readFileSync(JS_PATH, 'utf8');
  const sandbox = {};
  vm.runInNewContext(src, sandbox, { filename: 'lab-widgets.js' });
  assert.deepEqual(Object.keys(sandbox), ['LabWidgets']);
  assert.equal(typeof sandbox.LabWidgets.mount, 'function');
});

test('statique : lab-widgets.css utilise var( pour toutes les couleurs et contient les classes', () => {
  const css = fs.readFileSync(CSS_PATH, 'utf8');
  assert.ok(css.includes('.lab-widget'), 'classe lab-widget');
  assert.ok(css.includes('.lab-widget--active'), 'classe lab-widget--active');
  const noVars = css.replace(/var\([^()]*\)/g, '');
  assert.equal(/#[0-9a-fA-F]{3,8}\b/.test(noVars), false, 'couleur hexadécimale hors var()');
  assert.equal(/rgba?\(|hsla?\(/.test(noVars), false, 'couleur fonctionnelle hors var()');
  const colorProps = /^\s*(color|background|background-color|border-color|box-shadow|outline-color)\s*:\s*([^;]+);/gm;
  let m;
  while ((m = colorProps.exec(css)) !== null) {
    const value = m[2].trim();
    const keyword = /^(none|transparent|inherit|currentcolor)$/i.test(value);
    assert.ok(keyword || value.includes('var('), 'couleur sans var( : ' + m[1] + ': ' + value);
  }
});

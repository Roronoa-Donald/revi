'use strict';

/**
 * b1-linux Ch.2 (Vague 2), revue indépendante R-02 : en mode « analyse », la comparaison libre remplace les « / » par des espaces
 * et accepterait « home/awa/... » pour « /home/awa/... » : un chemin relatif valait alors un chemin absolu, alors que tout l'enjeu
 * de l'exercice est la barre initiale. Les réponses qui SONT des chemins sont donc comparées à l'identique (`mode: 'exact'`).
 * Ce test rejoue la comparaison réelle du serveur (runner.matchOutputs) sur le catalogue réel.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { getExercise } = require('../server/exercises');
const { matchOutputs } = require('../server/exercises/runner');

// [exercice, étiquette du test, réponse attendue]
const PATH_ANSWERS = [
  ['lx-c2-e6', 'Descendre dans un sous-dossier', '/home/awa/cours/linux/tp1.txt'],
  ['lx-c2-e6', 'Remonter puis descendre', '/usr/lib'],
  ['lx-c2-e6', 'Remonter deux fois', '/home'],
  ['lx-c2-e11', 'Point de montage', '/mnt/donnees'],
  ['lx-c2-e12', 'Dossier le plus lourd', '/home/awa/archives']
];

for (const [id, label, expected] of PATH_ANSWERS) {
  test(`${id} « ${label} » : le chemin exact est accepté, ses variantes sans « / » initial ou avec « / » final sont refusées`, () => {
    const exercise = getExercise(id);
    const spec = exercise.tests.find((item) => item.label === label);
    assert.ok(spec, 'test introuvable : ' + label);
    assert.equal(spec.expected, expected);
    assert.equal(matchOutputs(expected, spec.expected, spec, exercise), true, 'la réponse exacte est acceptée');
    const withoutLeadingSlash = expected.replace(/^\//, '');
    assert.equal(matchOutputs(withoutLeadingSlash, spec.expected, spec, exercise), false, '« ' + withoutLeadingSlash + ' » (relatif) refusé');
    assert.equal(matchOutputs(expected + '/', spec.expected, spec, exercise), false, 'barre finale refusée');
    assert.equal(matchOutputs(expected.replace(/\//g, ' ').trim(), spec.expected, spec, exercise), false, 'noms séparés par des espaces refusés');
  });
}

test('le renvoi du test de maîtrise du chapitre 2 désigne le chapitre 3 tel qu\'il existe (commandes de base)', () => {
  const chapter2 = require('../server/content/b1-linux/chapitre2');
  const chapter3 = require('../server/content/b1-linux/chapitres-1-3').find((item) => item.n === 3);
  const top = chapter2.mastery.find((band) => band.cls === 'top');
  assert.match(top.text, /chapitre 3/);
  assert.match(chapter3.title, /Commandes de base/);
  assert.match(top.text, /commandes de base/i, 'le chapitre 3 n\'est pas l\'installation de Debian (chapitre 4)');
  assert.doesNotMatch(top.text, /Debian/);
});

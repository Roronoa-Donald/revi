'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const parse5 = require('parse5');
const { getExercise, listExercises } = require('../server/exercises');

// Raison de la mise à jour (2026-11-23) : l'ancien exercice non sourcé `lx3-c2-e3` (Journald)
// a été retiré lors de la reconstruction Vague 2 (option b) depuis `Gestion des utilisateurs - L3.pptx`.
// On conserve le contrôle d'équilibre HTML (parse5 + balises <code>) sur l'ensemble des exercices actifs de b3-linux.
test('les énoncés b3-linux conservent un HTML équilibré', () => {
  const b3Linux = listExercises().filter(e => e.course === 'b3-linux');
  assert.equal(b3Linux.length, 20);
  for (const exercise of b3Linux) {
    const brief = exercise.brief;
    const errors = [];
    parse5.parseFragment(brief, { onParseError: error => errors.push(error.code) });
    assert.deepEqual(errors, [], exercise.id);
    assert.equal((brief.match(/<code>/g) || []).length, (brief.match(/<\/code>/g) || []).length, exercise.id);
  }
});

test('les exemples et tests C# placent new() après les autres contraintes', () => {
  const exercise = getExercise('csb2-c4-e3');
  for (const sample of [...exercise.examples, ...exercise.tests]) {
    const declaration = sample.stdin.split('\n')[0];
    const constraints = declaration.split(':')[1].split(',').map(value => value.trim());
    const position = constraints.indexOf('new()');
    if (position !== -1) assert.equal(position, constraints.length - 1, declaration);
  }
});

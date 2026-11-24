'use strict';

if (require('./lot1-sandbox').runInsideIsolatedOrRegister(__filename)) {

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const test = require('node:test');
const github = require('../server/exercises/b3-github');
const { getRetired } = require('../server/exercises/aliases');
const witnesses = require('../corrections/outils/sondes/suspendus-oracles/temoins.json');

// Raison de la mise à jour (2026-11-23) : les 18 anciens ateliers non sourcés de `b3-linux`
// (`lx3-c1-e1..lx3-c6-e3`) ont été archivés et retirés dans `aliases.js` lors de la reconstruction
// Vague 2 (option b) depuis `Gestion des utilisateurs - L3.pptx`. Le banc d'oracles reste actif
// sur les 18 ateliers `b3-github`, et vérifie explicitement que les 18 anciens témoins `lx3-*`
// sont bien retirés dans `aliases.js`.
test('les témoins GitHub B3 concordent avec des oracles indépendants (et les anciens lx3-* sont retirés)', () => {
  const exercises = [...github];
  assert.equal(exercises.length, 18);
  const retiredKeys = Object.keys(witnesses).filter(id => id.startsWith('lx3-'));
  assert.equal(retiredKeys.length, 18);
  for (const id of retiredKeys) {
    assert.ok(getRetired(id), `${id} doit être retiré dans aliases.js`);
  }
  const activeWitnessKeys = Object.keys(witnesses).filter(id => !id.startsWith('lx3-'));
  assert.deepEqual(activeWitnessKeys.sort(), exercises.map(exercise => exercise.id).sort());
  const cases = exercises.flatMap(exercise => {
    const indexes = witnesses[exercise.id];
    assert.equal(indexes.length, 2, exercise.id);
    assert.notEqual(indexes[0], indexes[1], exercise.id);
    return indexes.map(index => {
      const sample = exercise.tests[index - 1];
      assert.ok(sample, `${exercise.id} : témoin absent`);
      return { id: exercise.id, index, origin: 'test_cache', test: sample };
    });
  });
  const script = path.resolve(__dirname, '../corrections/outils/sondes/suspendus-oracles/oracles.py');
  const result = spawnSync('/usr/bin/python3', ['-I', script], {
    input: JSON.stringify(cases), encoding: 'utf8', timeout: 30000, maxBuffer: 4 * 1024 * 1024,
    env: { PATH: '/usr/bin:/bin', LANG: 'C.UTF-8', REVI_AUDIT_NET_NS_HOTE: process.env.REVI_AUDIT_NET_NS_HOTE }
  });
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.schema, 'revi.oracles-independants.v1');
  assert.equal(report.resultats.length, 36);
  assert.ok(report.resultats.every(item => item.identique_apres_comparaison), 'un témoin diffère de son oracle');
});

}

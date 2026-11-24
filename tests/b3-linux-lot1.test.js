'use strict';

/**
 * Banc de vérification du cours `b3-linux` (reconstruit en Vague 2, option b).
 *
 * Raison de la mise à jour (2026-11-23) : les 18 anciens ateliers `lx3-c1-e1..lx3-c6-e3`
 * (noyau /proc, systemd, LVM/RAID, Cgroups v2, PBR, sysctl/auditd) ne reposaient sur aucun
 * support dans `proba_archives_raw/COURS_B3/`. Sur décision du propriétaire (option b), ils
 * ont été archivés comme « non sourcés » dans `server/content/b3-linux/archive-non-sources/`
 * et retirés sans report dans `server/exercises/aliases.js`. Ce banc vérifie désormais les
 * 20 exercices sourcés depuis `Gestion des utilisateurs - L3.pptx` (Ch. 1 à 3) ainsi que le
 * retrait propre des 18 anciens identifiants.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const exercises = require('../server/exercises/b3-linux');
const { getRetired } = require('../server/exercises/aliases');
const { runTests } = require('../server/exercises/runner');
const localRunner = require('../server/services/execution/local-runner');
const ShellSimEngine = require('../assets/js/engines/shell-sim-engine');

async function executeLocal(req) {
  if (req.language === 'analyse') {
    const res = await localRunner.runAnalyse(req.code, req.stdin || '');
    return {
      ok: Boolean(res && res.ok),
      stdout: (res && res.data && res.data.stdout) || '',
      stderr: (res && res.data && res.data.stderr) || '',
      exitCode: res && res.data && typeof res.data.exit_code === 'number' ? res.data.exit_code : 0
    };
  }
  if (req.language === 'shell-sim') {
    const r = await ShellSimEngine.execute(req.code, req.stdin || '', req.machine || {});
    return {
      ok: r.status === 'success',
      stdout: r.stdout || '',
      stderr: r.stderr || '',
      exitCode: r.status === 'success' ? 0 : 1,
      state: r
    };
  }
  throw new Error('Langage inattendu dans b3-linux : ' + req.language);
}

test('b3-linux expose 20 exercices sourcés sur 3 chapitres (10 analyse, 10 shell-sim)', () => {
  assert.equal(exercises.length, 20);
  const byChapter = { 1: 0, 2: 0, 3: 0 };
  let analyseCount = 0;
  let simCount = 0;
  for (const ex of exercises) {
    assert.ok(byChapter[ex.chapter] !== undefined, ex.id);
    byChapter[ex.chapter] += 1;
    if (ex.language === 'analyse') analyseCount += 1;
    else if (ex.language === 'shell-sim') simCount += 1;
    else assert.fail(`Langage inattendu pour ${ex.id} : ${ex.language}`);
  }
  assert.deepEqual(byChapter, { 1: 7, 2: 7, 3: 6 });
  assert.equal(analyseCount, 10);
  assert.equal(simCount, 10);
});

test('les 18 anciens identifiants non sourcés lx3-c1-e1..lx3-c6-e3 sont retirés dans aliases.js sans report', () => {
  const activeIds = new Set(exercises.map((e) => e.id));
  for (let ch = 1; ch <= 6; ch++) {
    for (let n = 1; n <= 3; n++) {
      const id = `lx3-c${ch}-e${n}`;
      assert.ok(!activeIds.has(id), `${id} ne doit plus être actif`);
      const retired = getRetired(id);
      assert.ok(retired, `${id} doit figurer dans RETIRED_EXERCISES`);
      assert.equal(retired.carriesProgress, false, id);
      assert.equal(retired.replacedBy, null, id);
    }
  }
});

test('chaque solution de b3-linux réussit tous ses tests et chaque starter échoue', async () => {
  for (const ex of exercises) {
    const sol = await runTests(ex, ex.solution, { execute: executeLocal });
    assert.equal(sol.ok, true, `${ex.id} solution erreur`);
    assert.equal(sol.passed, sol.total, `${ex.id} solution ${sol.passed}/${sol.total}`);
    assert.equal(sol.stop, null, `${ex.id} solution stop`);

    const starter = await runTests(ex, ex.starter, { execute: executeLocal });
    assert.ok(starter.passed < starter.total, `${ex.id} : le starter ne doit pas réussir`);
  }
});

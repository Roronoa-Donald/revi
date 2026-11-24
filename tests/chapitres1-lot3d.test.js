'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const parse5 = require('parse5');
const catalogue = require('../server/exercises');
const policy = require('../server/exercises/grading-policy');
const { runTests } = require('../server/exercises/runner');
const { runAnalyse } = require('../server/services/execution/local-runner');

const cases = exercise => [...exercise.starter.matchAll(/\[Cas (\d+)[^\]]*\]([\s\S]*?)(?=\n\[Cas |$)/gu)]
  .map(match => ({ number: Number(match[1]), data: [...match[2].matchAll(/^# Données : (.*)$/gmu)].map(item => item[1]) }));
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join(' ');
const normalize = value => value.replace(/\s+/gu, ' ').trim();
const execute = async ({ code, stdin }) => {
  const result = await runAnalyse(code, stdin);
  return { ok: result.ok, stdout: result.data.stdout };
};

function networkOracle(id, data) {
  const count = Number(data[0]);
  const rows = data.slice(1).map(row => row.split(' '));
  assert.equal(rows.length, count);
  const names = { p: 'PAN', l: 'LAN', w: 'WLAN', m: 'MAN', g: 'WAN' };
  const output = rows.map(([name, value]) => `${name} : ${id === 're-c1-e1'
    ? (value === 'local' ? 'LAN' : 'WAN')
    : id === 're-c1-e2' ? (value === 'pairapair' ? 'workgroup' : 'client-serveur') : names[value]}`);
  if (id === 're-c1-e1') {
    output.push(`lan : ${rows.filter(row => row[1] === 'local').length}`);
    output.push(`wan : ${rows.filter(row => row[1] === 'etendu').length}`);
  } else if (id === 're-c1-e2') output.push(`centralises : ${rows.some(row => row[1] === 'centralise') ? 'oui' : 'non'}`);
  else output.push(`wlan : ${rows.filter(row => row[1] === 'w').length}/${count}`);
  return output.join('\n');
}

test('les trois grilles réseaux correspondent aux données et ne publient pas leurs attendus complets', async () => {
  for (const id of ['re-c1-e1', 're-c1-e2', 're-c1-e3']) {
    const exercise = catalogue.getExercise(id);
    const visible = catalogue.toClient(exercise);
    const fields = [text(parse5.parseFragment(visible.brief)), visible.starter, ...visible.hints].map(normalize);
    assert.equal(Object.hasOwn(visible, 'tests'), false);
    assert.equal(Object.hasOwn(visible, 'solution'), false);
    for (const expected of [...exercise.tests, ...exercise.examples].map(item => normalize(item.expected))) {
      assert.ok(fields.every(field => !field.includes(expected)), id);
    }
    for (const item of cases(exercise)) {
      const selected = exercise.tests.find(candidate => candidate.stdin === `cas:${item.number}`);
      assert.equal(selected.expected, networkOracle(id, item.data), id);
      assert.equal((await runTests({ ...exercise, tests: [selected] }, exercise.solution, { execute })).passed, 1);
      const lines = selected.expected.split('\n');
      const wrongRows = [...lines];
      wrongRows[0] = wrongRows[0].replace(/: .+$/u, ': type incorrect');
      const wrongCount = [...lines];
      wrongCount[wrongCount.length - 1] = 'bilan incorrect';
      for (const wrong of [wrongRows, wrongCount]) {
        const answer = `[Cas ${item.number}]\n${wrong.join('\n')}`;
        assert.equal((await runTests({ ...exercise, tests: [selected] }, answer, { execute })).passed, 0, id);
      }
    }
  }
});

test('le cours distingue un WLAN des autres réseaux sans fil', () => {
  const chapter = require('../server/content/b1-reseaux/chapitres-1-3')[0];
  const lesson = chapter.sections.map(section => section.html).join(' ');
  assert.match(lesson, /un WLAN est aussi un LAN/i);
  assert.match(lesson, /un PAN peut être sans fil/i);
  assert.match(catalogue.getExercise('re-c1-e3').brief, /décompte concerne uniquement les WLAN/i);
});

test('les limites de l’URL, de l’idempotence et des familles HTTP sont explicites', () => {
  const chapter = require('../server/content/b1-prog-web/chapitres-1-3')[0];
  const lesson = chapter.sections.map(section => section.html).join(' ');
  assert.match(lesson, /une opération particulière peut être idempotente/i);
  assert.match(lesson, /ne prouve ni la cause exacte ni la validité/i);
  assert.match(lesson, /HEAD.*OPTIONS.*TRACE/s);
  const url = catalogue.getExercise('web-c1-e1');
  assert.match(url.brief, /autorité/);
  assert.match(url.brief, /sans fragment ni identifiants/);
  assert.match(catalogue.getExercise('web-c1-e3').brief, /ne garantit pas cette propriété/);
});

test('SQL annonce les requêtes dans les objectifs et Linux signale sa convention', () => {
  const sql = require('../server/content/b1-sql/chapitres-1-3')[0];
  // La convention simplifiée accompagne l'atelier sur les chemins (lx-c1-e1, déplacé au chapitre 2 par le pilote Vague 1, puis au chapitre 6
  // en Vague 2 : le chapitre 2 est au gabarit V2 et n'enseigne plus ce que cet atelier suppose ; la leçon l'a suivi).
  const linux = require('../server/content/b1-linux/chapitres-4-6').find(chapter => chapter.n === 6);
  assert.ok(sql.objectives.some(objective => /SELECT.*DISTINCT.*ORDER BY/.test(objective)));
  assert.match(sql.sections[0].html, /Un tableur peut aussi organiser, filtrer et partager/);
  assert.match(linux.sections.map(section => section.html).join(' '), /Ce n’est pas une normalisation/);
  // Décision propriétaire 2026-11-24 : les 18 ateliers Bash historiques (dont lx-c1-e1) sont archivés hors catalogue ;
  // on vérifie que lx-c1-e1 est retiré et que les exercices V2 actifs de b1-linux (ex. lx-c1-e6) ne sont pas suspendus.
  assert.equal(catalogue.getExercise('lx-c1-e1'), null);
  assert.equal(policy.isGradingSuspended('b1-linux', 'lx-c1-e6'), false);
});

test('le chapitre algorithmique enseigne Écrire, l’affectation et la trace dans la notation du cours', () => {
  // Remplace l'ancien contrôle du quotient plancher et de la remise (Python/Pascal, DIV/MOD) : le chapitre 1 est
  // reconstruit en pseudo-code de cours (pilote Vague 1) ; la division entière relève du chapitre 2.
  const lesson = fs.readFileSync(path.join(__dirname, '../b1-algo/chapitres/chapitre1.html'), 'utf8');
  assert.match(lesson, /Écrire "2 \+ 3"|Écrire "4 \+ 1"/);
  assert.match(lesson, /l’ancienne valeur est perdue|l'ancienne valeur est perdue/);
  assert.match(lesson, /Piège : une valeur écrasée est perdue/);
  assert.doesNotMatch(lesson, /Pascal|Python|readln|:=/);
  // Vague 2 : algo-c1-e11 reprend l'atelier de variables (ancien algo-c1-e2 déplacé en Ch.2 comme algo-c2-e8) ; algo-c1-e12 reprend la permutation.
  assert.equal(policy.isGradingSuspended('b1-algo', 'algo-c1-e11'), false);
});

test('le cours C distingue pointeur vers le tableau et adresse du scalaire', () => {
  const lesson = fs.readFileSync(path.join(__dirname, '../b1-c-cpp/chapitres/chapitre1.html'), 'utf8');
  assert.match(lesson, /converti en pointeur vers son premier caractère/);
  assert.match(lesson, /comportement indéfini/);
  assert.match(lesson, /combien de conversions ont réussi/);
  const exercise = catalogue.getExercise('c-c1-e1');
  assert.equal(policy.isGradingSuspended(exercise.course, exercise.id), false);
  assert.doesNotMatch(exercise.hints.join(' '), /seule variable/);
});

test('une mutation de la permutation est interceptée par les tests cachés (algo-c1-e12)', async () => {
  const localRunner = require('../server/services/execution/local-runner');
  const exercise = catalogue.getExercise('algo-c1-e12');
  assert.equal(policy.isGradingSuspended(exercise.course, exercise.id), false);
  const mutant = exercise.solution.replace('b ← tmp', 'b ← a');
  assert.notEqual(mutant, exercise.solution);
  const provider = async ({ code, stdin }) => {
    const res = await localRunner.runPseudoCode(code, stdin);
    return {
      ok: res.ok,
      status: res.ok ? 'success' : 'runtime_error',
      stdout: res.data?.stdout || '',
      stderr: res.data?.stderr || '',
      exitCode: res.data?.exit_code ?? 1
    };
  };
  const execution = await runTests(exercise, mutant, { execute: provider });
  assert.equal(execution.stop?.reason, 'wrong_output');
});

test('exigence reportée vérifiée sur Ch.2 algo : quotient plancher, remise arrondie vers le bas et bornes 59/60/3600', async () => {
  // Vague 2 : le Ch.2 algo est désormais reconstruit ; l'ancienne vérification sur 04_PLAN_PAR_VAGUES.md
  // est remplacée par la vérification directe sur la page b1-algo/chapitres/chapitre2.html et les exercices
  // repris du Ch.1 (algo-c2-e8 remise DIV 100 et algo-c2-e9 durée 59/60/3600).
  const fs = require('node:fs');
  const path = require('node:path');
  const ch2 = fs.readFileSync(path.join(__dirname, '../b1-algo/chapitres/chapitre2.html'), 'utf8');
  assert.match(ch2, /quotient plancher/i);
  assert.match(ch2, /-7\s*DIV\s*4\s*=\s*-2/);
  assert.match(ch2, /-7\s*MOD\s*4\s*=\s*1/);

  const remise = catalogue.getExercise('algo-c2-e8');
  assert.ok(remise, 'algo-c2-e8 (remise) présent au Ch.2');
  assert.match(remise.brief, /arrondie vers le bas/i);
  const duree = catalogue.getExercise('algo-c2-e9');
  assert.ok(duree, 'algo-c2-e9 (durée DIV/MOD) présent au Ch.2');
  const stdins = new Set(duree.tests.map(t => t.stdin.trim()));
  for (const b of ['59', '60', '3600']) {
    assert.ok(stdins.has(b), `algo-c2-e9 teste la borne ${b}`);
  }
});

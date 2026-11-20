'use strict';

/** W0.4 : le registre des notions est valide, et le validateur rejette les registres défectueux. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadRegistry, validateRegistry, missingIds, buildIndex, hasRegistry } = require('../scripts/lib/notions-registry');

const COURSES = ['b1-linux', 'b1-algo', 'b1-python'];
const base = () => ({
  course: 'x', lang: 'bash', version: 1, migrated: { 1: true },
  notions: [{ id: 'cmd.pwd', kind: 'command', match: ['pwd'], chapter: 1 }],
  exceptions: []
});

for (const course of COURSES) {
  test('registre ' + course + ' : valide, marqué « à relire par un humain », chaque notion a un chapitre', () => {
    assert.ok(hasRegistry(course));
    const reg = loadRegistry(course);
    assert.equal(reg.course, course);
    assert.deepEqual(validateRegistry(reg), []);
    assert.equal(reg.review && reg.review.status, 'a-relire-par-un-humain', 'registre pilote à faire relire');
    assert.ok(reg.notions.every((n) => Number.isInteger(n.chapter) && n.chapter >= 1));
  });
}

test('validateur : une notion sans chapitre échoue', () => {
  const reg = base(); delete reg.notions[0].chapter;
  assert.ok(validateRegistry(reg).some((e) => /chapter/.test(e)));
});

test('validateur : id en double, kind inconnu, match vide', () => {
  const reg = base();
  reg.notions.push({ id: 'cmd.pwd', kind: 'machin', match: [], chapter: 2 });
  const errors = validateRegistry(reg).join('\n');
  assert.match(errors, /id en double/);
  assert.match(errors, /kind/);
  assert.match(errors, /match/);
});

test('validateur : exceptions sans raison, expirées ou orphelines', () => {
  const reg = base();
  reg.exceptions = [
    { exercise: 'e1', item: 'printf', reason: '', approvedBy: 'relecteur', expires: '2099-01-01' },
    { exercise: 'e2', item: 'printf', reason: 'cas pédagogique', approvedBy: 'relecteur', expires: '2020-01-01' },
    { exercise: 'inconnu', item: 'printf', reason: 'ok', approvedBy: 'relecteur', expires: '2099-01-01' }
  ];
  const errors = validateRegistry(reg, { now: new Date('2026-11-20T00:00:00Z'), exerciseIds: new Set(['e1', 'e2']) }).join('\n');
  assert.match(errors, /reason/);
  assert.match(errors, /expirée/);
  assert.match(errors, /orpheline/);
});

test('missingIds : un id cité qui n\'existe pas est détecté', () => {
  const reg = base();
  assert.deepEqual(missingIds(reg, ['cmd.pwd', 'cmd.fantome', 'cmd.fantome']), ['cmd.fantome']);
});

test('buildIndex : retient le plus petit chapitre ; mode insensible à la casse et aux accents', () => {
  const reg = base();
  reg.notions.push({ id: 'kw.ecrire', kind: 'construct', match: ['Écrire'], chapter: 2 });
  reg.notions.push({ id: 'kw.ecrire2', kind: 'construct', match: ['Écrire'], chapter: 1 });
  assert.equal(buildIndex(reg).lookup('pwd').chapter, 1);
  assert.equal(buildIndex(reg).lookup('PWD'), null);
  assert.equal(buildIndex(reg, { ci: true }).lookup('ecrire').chapter, 1);
});

test('les registres ne contiennent aucun emoji', () => {
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  for (const course of COURSES) {
    const raw = fs.readFileSync(path.join(__dirname, '..', 'server', 'content', course, 'notions.json'), 'utf8');
    assert.equal(emoji.test(raw), false, course);
  }
});

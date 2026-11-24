'use strict';

/**
 * Vague 2 (b1-linux Ch.4) : garde-fous propres au chapitre reconstruit.
 *  - le renvoi du test de maîtrise désigne EXACTEMENT le chapitre 5 tel qu'il s'intitule ;
 *  - identifiants : lx-c4-e4 et suivants, jamais lx-c4-e1..e3 (anciens ateliers chmod reclassés au chapitre 6, progression conservée) ;
 *  - au moins deux terminaux simulés (le chapitre est surtout conceptuel : les autres exercices sont des grilles), avec machine, liste blanche
 *    et test par état ; commandes enseignées au plus tard au chapitre 4 ;
 *  - les cas évalués diffèrent de l'exemple « voisin » (autre machine, autre utilisateur) ;
 *  - registre : migrated.4, notions du chapitre 4, rien de ce qui est enseigné plus tard n'a été rapatrié.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const chapter4 = require('../server/content/b1-linux/chapitre4');
const exerciseSources = require('../server/content/b1-linux/chapitre4-exercices');
const chapters46 = require('../server/content/b1-linux/chapitres-4-6');
const catalogue = require('../server/exercises/b1-linux');
const registry = require('../server/content/b1-linux/notions.json');

test('le chapitre 4 de chapitres-4-6.js est le chapitre V2, et le test de maîtrise renvoie exactement au chapitre 5', () => {
  const chapter = chapters46.find((item) => item.n === 4);
  assert.equal(chapter, chapter4);
  assert.equal(chapter.template, 2);
  const chapter5 = chapters46.find((item) => item.n === 5);
  const top = chapter.mastery.find((band) => band.cls === 'top');
  assert.ok(top.text.includes('chapitre 5'), top.text);
  assert.ok(top.text.includes('« ' + chapter5.title + ' »'), 'le renvoi cite le titre exact du chapitre 5 : ' + top.text);
  assert.equal(chapter5.title, 'Utilisateurs, groupes et fichiers de comptes');
});

test('identifiants : lx-c4-e4 à e13 ; les anciens lx-c4-e1..e3 sont archivés sans report dans aliases.js', () => {
  // Décision propriétaire 2026-11-24 : les 18 ateliers Bash historiques (lx-c1-e1..lx-c6-e3) sont archivés hors catalogue.
  const aliases = require('../server/exercises/aliases');
  const ids = exerciseSources.map((exercise) => exercise.id).sort((a, b) => Number(a.split('-e')[1]) - Number(b.split('-e')[1]));
  assert.deepEqual(ids, Array.from({ length: 10 }, (_, i) => 'lx-c4-e' + (i + 4)));
  for (const id of ['lx-c4-e1', 'lx-c4-e2', 'lx-c4-e3']) {
    assert.equal(catalogue.find((exercise) => exercise.id === id), undefined, id + ' retiré du catalogue actif');
    const retired = aliases.getRetired(id);
    assert.ok(retired && retired.carriesProgress === false, id + ' déclaré retiré sans report dans aliases.js');
  }
  for (const exercise of catalogue.filter((item) => /^lx-c4-e(?:[4-9]|1[0-3])$/.test(item.id))) {
    assert.equal(exercise.chapter, 4, exercise.id);
    assert.equal(exercise.contract, undefined, exercise.id + ' : le contrat ne part pas au catalogue');
  }
});

test('niveaux guidé, semi-guidé puis autonome ; au moins huit exercices, deux terminaux simulés avec machine, liste blanche et test par état', () => {
  assert.ok(exerciseSources.length >= 8);
  const levels = exerciseSources.map((exercise) => exercise.contract.level);
  for (const level of ['guidé', 'semi-guidé', 'autonome']) assert.ok(levels.includes(level), level);
  const rank = { 'guidé': 0, 'semi-guidé': 1, autonome: 2 };
  const byId = [...exerciseSources].sort((a, b) => Number(a.id.split('-e')[1]) - Number(b.id.split('-e')[1]));
  byId.reduce((previous, exercise) => {
    assert.ok(rank[exercise.contract.level] >= previous, exercise.id + ' : niveau en retrait sur le précédent');
    return rank[exercise.contract.level];
  }, 0);
  const terminals = exerciseSources.filter((exercise) => exercise.language === 'shell-sim');
  assert.ok(terminals.length >= 2);
  const taught = new Set();
  for (const notion of registry.notions) if (notion.kind === 'command' && notion.chapter <= 4) notion.match.forEach((m) => taught.add(m.split(' ')[0]));
  for (const exercise of terminals) {
    assert.ok(exercise.machine && Array.isArray(exercise.machine.allow) && exercise.machine.allow.length > 0, exercise.id + ' : liste blanche');
    assert.ok(exercise.tests.some((item) => item.state && (item.state.expectFs || item.state.expectCmds)), exercise.id + ' : test par état');
    for (const name of exercise.machine.allow) assert.ok(taught.has(name), exercise.id + ' : « ' + name + ' » appartient à un chapitre ultérieur');
    assert.match(exercise.contract.expected, /La console est comparée en entier/, exercise.id);
  }
});

test('l\'exemple « voisin » montre une autre machine que les cas évalués, et ne reprend aucun nom de fichier évalué', () => {
  for (const exercise of exerciseSources.filter((item) => item.language === 'shell-sim')) {
    const example = exercise.examples[0];
    assert.equal(example.machine.user, 'tom', exercise.id);
    assert.equal(exercise.machine.user, 'awa', exercise.id);
    assert.notEqual(example.machine.host, exercise.machine.host, exercise.id);
    const evaluated = new Set(Object.keys(exercise.machine.fs).map((path) => path.split('/').pop())
      .filter((name) => name && !['etc', 'home', 'tmp', 'usr', 'var', 'bin', 'boot', 'dev', 'lib', 'proc', 'root', 'sbin', 'hostname', 'passwd', 'awa', 'apt'].includes(name)));
    const shown = String(example.expected);
    for (const name of evaluated) {
      assert.ok(!new RegExp('(^|[^\\w.-])' + name.replace(/\./g, '\\.') + '($|[^\\w.-])').test(shown), exercise.id + ' : l\'exemple cite « ' + name + ' », nom de la machine évaluée');
    }
  }
});

test('chaque source de piège est honnête : une hypothèse déclarée ; jamais « relevé en examen »', () => {
  for (const block of chapter4.blocks) {
    assert.match(block.pitfall.source, /hypothèse du rédacteur/i, block.title);
    assert.doesNotMatch(block.pitfall.source, /examen|copies corrigées|relev/i, block.title);
  }
});

test('le bloc « Partitionner pour Debian » existe (test F98) et le chapitre ne cite aucun chiffre de taille ou de mémoire', () => {
  assert.ok(chapter4.blocks.some((block) => /Partitionner pour Debian/.test(block.title)));
  const all = JSON.stringify(chapter4.blocks.map((block) => block.explanation));
  assert.doesNotMatch(all, /\b\d+\s*(?:Go|Mo|Gio)\b/);
});

test('registre : migrated.4, notions du chapitre 4 présentes, rien de ce qui est enseigné plus tard n\'a été rapatrié', () => {
  assert.equal(registry.migrated['4'], true);
  const at = (id) => registry.notions.find((notion) => notion.id === id);
  // Vague 2 (Ch.4) : vim n'est ni enseigné ni exercé (simple exemple de paquet) : chapitre sentinelle 7 du registre, pas le chapitre 4.
  assert.equal(at('cmd.vim').chapter, 7);
  for (const id of ['cmd.apt', 'cmd.sudo', 'cmd.su', 'cmd.lsblk', 'cmd.swapon', 'concept.iso', 'concept.netinst', 'concept.swap', 'concept.fstab', 'concept.sources-list', 'opt.apt-update', 'opt.apt-upgrade', 'opt.apt-install']) {
    assert.equal(at(id).chapter, 4, id);
  }
  for (const id of ['cmd.useradd', 'cmd.passwd', 'cmd.groupadd', 'cmd.chmod', 'cmd.chown', 'opt.ls-l', 'cmd.read']) assert.ok(at(id).chapter >= 5, id + ' reste au chapitre 5 ou après');
  assert.match(registry.review.note, /chapitre 4 reconstruit/);
});

'use strict';

/**
 * Vague 2 (b1-linux Ch.5) : garde-fous propres au chapitre reconstruit.
 *  - le renvoi du test de maîtrise désigne EXACTEMENT le chapitre 6 tel qu'il s'intitule ;
 *  - identifiants : lx-c5-e4 et suivants, jamais lx-c5-e1..e3 (anciens ateliers Bash reclassés au chapitre 6, progression conservée) ;
 *  - au moins trois terminaux simulés avec machine, liste blanche et test par état ; commandes enseignées au plus tard au chapitre 5 ;
 *  - les cas évalués diffèrent de l'exemple « voisin » (autre machine, autre utilisateur) ;
 *  - registre : migrated.5, notions du chapitre 5, who/w/users au chapitre sentinelle, rien du chapitre 6 rapatrié.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const chapter5 = require('../server/content/b1-linux/chapitre5');
const exerciseSources = require('../server/content/b1-linux/chapitre5-exercices');
const chapters46 = require('../server/content/b1-linux/chapitres-4-6');
const catalogue = require('../server/exercises/b1-linux');
const registry = require('../server/content/b1-linux/notions.json');

const num = (id) => Number(id.split('-e')[1]);

test('le chapitre 5 de chapitres-4-6.js est le chapitre V2, et le test de maîtrise renvoie exactement au chapitre 6', () => {
  const chapter = chapters46.find((item) => item.n === 5);
  assert.equal(chapter, chapter5);
  assert.equal(chapter.template, 2);
  assert.equal(chapter.title, 'Utilisateurs, groupes et fichiers de comptes');
  const chapter6 = chapters46.find((item) => item.n === 6);
  const top = chapter.mastery.find((band) => band.cls === 'top');
  assert.ok(top.text.includes('chapitre 6'), top.text);
  assert.ok(top.text.includes('« ' + chapter6.title + ' »'), 'le renvoi cite le titre exact du chapitre 6 : ' + top.text);
});

test('identifiants : lx-c5-e4 à e13 ; les anciens lx-c5-e1..e3 sont archivés sans report dans aliases.js', () => {
  // Décision propriétaire 2026-11-24 : les 18 ateliers Bash historiques (lx-c1-e1..lx-c6-e3) sont archivés hors catalogue.
  const aliases = require('../server/exercises/aliases');
  const ids = exerciseSources.map((exercise) => exercise.id).sort((a, b) => num(a) - num(b));
  assert.deepEqual(ids, Array.from({ length: 10 }, (_, i) => 'lx-c5-e' + (i + 4)));
  for (const id of ['lx-c5-e1', 'lx-c5-e2', 'lx-c5-e3']) {
    assert.equal(catalogue.find((exercise) => exercise.id === id), undefined, id + ' retiré du catalogue actif');
    const retired = aliases.getRetired(id);
    assert.ok(retired && retired.carriesProgress === false, id + ' déclaré retiré sans report dans aliases.js');
  }
  for (const exercise of catalogue.filter((item) => /^lx-c5-e(?:[4-9]|1[0-3])$/.test(item.id))) {
    assert.equal(exercise.chapter, 5, exercise.id);
    assert.equal(exercise.contract, undefined, exercise.id + ' : le contrat ne part pas au catalogue');
  }
});

test('niveaux guidé, semi-guidé puis autonome sans retrait ; au moins huit exercices, trois terminaux avec machine, liste blanche et test par état', () => {
  assert.ok(exerciseSources.length >= 8);
  const rank = { 'guidé': 0, 'semi-guidé': 1, autonome: 2 };
  for (const level of Object.keys(rank)) assert.ok(exerciseSources.some((exercise) => exercise.contract.level === level), level);
  [...exerciseSources].sort((a, b) => num(a.id) - num(b.id)).reduce((previous, exercise) => {
    assert.ok(rank[exercise.contract.level] >= previous, exercise.id + ' : niveau en retrait sur le précédent');
    return rank[exercise.contract.level];
  }, 0);
  const terminals = exerciseSources.filter((exercise) => exercise.language === 'shell-sim');
  assert.ok(terminals.length >= 3);
  const taught = new Set();
  for (const notion of registry.notions) if (notion.kind === 'command' && notion.chapter <= 5) notion.match.forEach((m) => taught.add(m.split(' ')[0]));
  for (const exercise of terminals) {
    assert.ok(exercise.machine && Array.isArray(exercise.machine.allow) && exercise.machine.allow.length > 0, exercise.id + ' : liste blanche');
    assert.ok(exercise.tests.some((item) => item.state && (item.state.expectFs || item.state.expectCmds)), exercise.id + ' : test par état');
    for (const name of exercise.machine.allow) assert.ok(taught.has(name), exercise.id + ' : « ' + name + ' » appartient à un chapitre ultérieur');
    assert.match(exercise.contract.expected, /La console est comparée en entier/, exercise.id);
    const signatures = exercise.tests.map((item) => JSON.stringify([item.stdin, item.state || null, item.machine || null]));
    assert.equal(new Set(signatures).size, signatures.length, exercise.id + ' : deux tests identiques');
  }
});

test('les réponses de grille qui sont des noms (groupes, comptes) sont en mode exact', () => {
  for (const exercise of exerciseSources.filter((item) => item.language === 'analyse')) {
    for (const t of exercise.tests) {
      if (/^[a-z][a-z0-9_-]*$/.test(t.expected)) assert.equal(t.mode, 'exact', exercise.id + ' : « ' + t.expected + ' »');
    }
  }
});

test('l\'exemple « voisin » des terminaux montre une autre machine et ne cite aucun nom de la machine évaluée', () => {
  for (const exercise of exerciseSources.filter((item) => item.language === 'shell-sim')) {
    const example = exercise.examples[0];
    assert.equal(example.machine.user, 'tom', exercise.id);
    assert.equal(exercise.machine.user, 'awa', exercise.id);
    assert.notEqual(example.machine.host, exercise.machine.host, exercise.id);
    const generic = ['etc', 'home', 'tmp', 'usr', 'var', 'bin', 'boot', 'dev', 'lib', 'proc', 'root', 'sbin', 'passwd', 'group', 'awa', 'sudo', 'adm'];
    const names = new Set(Object.keys(exercise.machine.fs).map((path) => path.split('/').pop()).filter((name) => name && !generic.includes(name)));
    const fileText = Object.values(exercise.machine.fs).filter((item) => item.type === 'file').map((item) => item.content).join('\n');
    for (const line of fileText.split('\n')) { const first = line.split(':')[0]; if (first && !generic.includes(first)) names.add(first); }
    const shown = String(example.expected);
    for (const name of names) {
      assert.ok(!new RegExp('(^|[^\\w.-])' + name.replace(/\./g, '\\.') + '($|[^\\w.-])').test(shown), exercise.id + ' : l\'exemple cite « ' + name + ' », nom de la machine évaluée');
    }
  }
});

test('chaque source de piège est honnête, les QCM ont toutes leurs réfutations et la bonne réponse n\'est pas systématiquement la plus longue', () => {
  for (const block of chapter5.blocks) {
    assert.match(block.pitfall.source, /hypothèse du rédacteur/i, block.title);
    assert.doesNotMatch(block.pitfall.source, /relevé en examen|copies corrigées/i, block.title);
  }
  assert.ok(chapter5.questions.length >= 10);
  let longest = 0;
  const positions = new Set();
  for (const q of chapter5.questions) {
    assert.equal(q.opts.length, 4);
    positions.add(q.answer);
    for (let i = 0; i < 4; i += 1) if (i !== q.answer) assert.ok(q.refutations[String(i)], q.stem + ' : réfutation ' + i);
    if (q.opts.every((o, i) => i === q.answer || q.opts[q.answer].length > o.length)) longest += 1;
  }
  assert.ok(positions.size === 4, 'les positions de la bonne réponse varient');
  assert.ok(longest <= Math.floor(chapter5.questions.length / 2), 'la bonne réponse est trop souvent la plus longue : ' + longest);
});

test('F99/F100/F106 : le bloc /etc/passwd, les plages UID configurables et les vérificateurs hachés sont dans le chapitre 5', () => {
  assert.ok(chapter5.blocks.some((block) => /fichier \/etc\/passwd/.test(block.title)));
  assert.match(chapter5.objectives.map((o) => o.text).join(' '), /plages UID.{0,30}configurables/i);
  assert.ok(chapter5.flashcards.some((card) => /(vérificateurs|empreintes)/i.test(card.q) && /hach/i.test(card.a)));
});

test('registre : migrated.5, notions du chapitre 5, who/w/users au chapitre sentinelle, rien du chapitre 6 rapatrié', () => {
  assert.equal(registry.migrated['5'], true);
  const at = (id) => registry.notions.find((notion) => notion.id === id);
  for (const id of ['cmd.who', 'cmd.w', 'cmd.users']) assert.equal(at(id).chapter, 7, id);
  for (const id of ['concept.compte', 'concept.passwd-fichier', 'concept.uid-gid', 'concept.shadow', 'concept.group-fichier', 'concept.groupe-principal', 'concept.groupe-secondaire',
    'cmd.id', 'cmd.groups', 'cmd.useradd', 'cmd.userdel', 'cmd.usermod', 'cmd.groupadd', 'cmd.groupdel', 'cmd.passwd', 'opt.useradd-m', 'opt.useradd-s', 'opt.useradd-g', 'opt.useradd-G',
    'opt.usermod-aG', 'opt.usermod-G', 'opt.usermod-d', 'opt.usermod-l', 'opt.usermod-m', 'opt.userdel-r']) assert.equal(at(id).chapter, 5, id);
  for (const id of ['cmd.chmod', 'cmd.chown', 'cmd.chgrp', 'opt.ls-l', 'cmd.read']) assert.ok(at(id).chapter >= 6, id + ' reste au chapitre 6 ou après');
  assert.match(registry.review.note, /chapitre 5/);
});

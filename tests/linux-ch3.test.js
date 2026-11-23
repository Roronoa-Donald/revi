'use strict';

/**
 * Vague 2 (b1-linux Ch.3) : garde-fous propres au chapitre reconstruit.
 *  - le renvoi du test de maîtrise désigne EXACTEMENT le chapitre 4 tel qu'il s'intitule ;
 *  - identifiants : lx-c3-e4 et suivants, jamais lx-c3-e1..e3 (anciens ateliers Bash reclassés au chapitre 6, progression conservée) ;
 *  - au moins trois exercices en terminal simulé, avec machine propre, liste blanche et test par état ;
 *  - les cas évalués diffèrent de l'exemple « voisin » (autre machine, autre utilisateur) ;
 *  - les leçons historiques que les ateliers supposent sont au chapitre 6 ; les distracteurs du QCM sont tous réfutés.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const chapter3 = require('../server/content/b1-linux/chapitre3');
const exerciseSources = require('../server/content/b1-linux/chapitre3-exercices');
const chapters13 = require('../server/content/b1-linux/chapitres-1-3');
const chapters46 = require('../server/content/b1-linux/chapitres-4-6');
const catalogue = require('../server/exercises/b1-linux');
const registry = require('../server/content/b1-linux/notions.json');

test('le chapitre 3 de chapitres-1-3.js est le chapitre V2, et le test de maîtrise renvoie exactement au chapitre 4', () => {
  const chapter = chapters13.find((item) => item.n === 3);
  assert.equal(chapter, chapter3);
  assert.equal(chapter.template, 2);
  const chapter4 = chapters46.find((item) => item.n === 4);
  const top = chapter.mastery.find((band) => band.cls === 'top');
  assert.ok(top.text.includes('chapitre 4'), top.text);
  assert.ok(top.text.includes('« ' + chapter4.title + ' »'), 'le renvoi cite le titre exact du chapitre 4 : ' + top.text);
  assert.equal(chapter4.title, 'Installer Debian 12');
});

test('identifiants : lx-c3-e4 à e15 ; les anciens lx-c3-e1..e3 restent au catalogue, classés au chapitre 6 avec idChapter 3', () => {
  const ids = exerciseSources.map((exercise) => exercise.id).sort((a, b) => Number(a.split('-e')[1]) - Number(b.split('-e')[1]));
  assert.deepEqual(ids, Array.from({ length: 12 }, (_, i) => 'lx-c3-e' + (i + 4)));
  for (const id of ['lx-c3-e1', 'lx-c3-e2', 'lx-c3-e3']) {
    const legacy = catalogue.find((exercise) => exercise.id === id);
    assert.ok(legacy, id + ' conservé');
    assert.equal(legacy.chapter, 6);
    assert.equal(legacy.idChapter, 3);
    assert.equal(legacy.language, 'shell');
  }
  for (const exercise of catalogue.filter((item) => /^lx-c3-e(?:[4-9]|1[0-5])$/.test(item.id))) {
    assert.equal(exercise.chapter, 3, exercise.id);
    assert.equal(exercise.contract, undefined, exercise.id + ' : le contrat ne part pas au catalogue');
    assert.ok(Number.isInteger(exercise.position), exercise.id + ' : affiché avant l\'atelier historique lx-c2-e3');
  }
  const c2e3 = catalogue.find((exercise) => exercise.id === 'lx-c2-e3');
  assert.ok(c2e3, 'lx-c2-e3 conservé');
  assert.equal(c2e3.chapter, 3, 'lx-c2-e3 déplacé au chapitre 3 (décision propriétaire 2026-11-22)');
  assert.equal(c2e3.idChapter, 2, 'identifiant d\'origine conservé pour la progression');
  assert.equal(c2e3.position, undefined, 'lx-c2-e3 affiché après les exercices V2');
});

test('niveaux guidé, semi-guidé puis autonome ; au moins huit exercices, trois terminaux simulés avec machine, liste blanche et état', () => {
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
  assert.ok(terminals.length >= 3);
  for (const exercise of terminals) {
    assert.ok(exercise.machine && Array.isArray(exercise.machine.allow) && exercise.machine.allow.length > 0, exercise.id + ' : liste blanche');
    assert.ok(exercise.tests.some((test) => test.state && test.state.expectFs), exercise.id + ' : test par état de l\'arbre');
    // Chaque commande autorisée est enseignée au plus tard à ce chapitre.
    const taught = new Set();
    for (const notion of registry.notions) if (notion.kind === 'command' && notion.chapter <= 3) notion.match.forEach((m) => taught.add(m.split(' ')[0]));
    for (const name of exercise.machine.allow) assert.ok(taught.has(name), exercise.id + ' : « ' + name + ' » appartient à un chapitre ultérieur');
  }
});

test('l\'exemple « voisin » montre une autre machine que les cas évalués, et ne reprend aucun nom de fichier évalué', () => {
  for (const exercise of exerciseSources.filter((item) => item.language === 'shell-sim')) {
    const example = exercise.examples[0];
    assert.equal(example.machine.user, 'tom', exercise.id);
    assert.equal(exercise.machine.user, 'awa', exercise.id);
    const evaluated = new Set(Object.keys(exercise.machine.fs).map((path) => path.split('/').pop()).filter((name) => name && !['etc', 'home', 'tmp', 'usr', 'var', 'bin', 'boot', 'dev', 'lib', 'proc', 'root', 'sbin', 'hostname', 'passwd'].includes(name)));
    const shown = String(example.expected);
    for (const name of evaluated) {
      assert.ok(!new RegExp('(^|[^\\w.-])' + name.replace(/\./g, '\\.') + '($|[^\\w.-])').test(shown), exercise.id + ' : l\'exemple cite « ' + name + ' », nom de la machine évaluée');
    }
  }
});

test('QCM : au moins dix questions, chaque distracteur réfuté, positions variées', () => {
  assert.ok(chapter3.questions.length >= 10);
  const positions = new Set(chapter3.questions.map((question) => question.answer));
  assert.equal(positions.size, 4, 'les quatre positions sont utilisées');
  for (const [index, question] of chapter3.questions.entries()) {
    assert.equal(question.opts.length, 4, 'q' + (index + 1));
    const refuted = Object.keys(question.refutations).map(Number).sort();
    assert.deepEqual(refuted, [0, 1, 2, 3].filter((i) => i !== question.answer), 'q' + (index + 1));
  }
  // « Systématiquement la plus longue » : strictement plus longue que les trois autres options.
  const longest = chapter3.questions.filter((question) => question.opts[question.answer].length > Math.max(...question.opts.filter((_, i) => i !== question.answer).map((o) => o.length)));
  assert.ok(longest.length <= Math.ceil(chapter3.questions.length * 0.4), 'la bonne réponse ne doit pas être systématiquement la plus longue');
});

test('chaque source de piège est honnête : une hypothèse déclarée, ou un comportement standard nommé ; jamais « relevé en examen »', () => {
  for (const block of chapter3.blocks) {
    assert.match(block.pitfall.source, /hypothèse du rédacteur|comportement standard/i, block.title);
    assert.doesNotMatch(block.pitfall.source, /examen|copies corrigées|relev/i, block.title);
  }
});

test('les leçons historiques que les ateliers supposent sont au chapitre 6 (liens, find et critères, motifs Bash)', () => {
  const titles = chapters46.find((item) => item.n === 6).sections.map((section) => section.title);
  for (const title of ['Les liens symboliques', 'find : chercher selon tous les critères', 'Motifs Bash, unités binaires et /etc/passwd pour l’atelier']) {
    assert.ok(titles.includes(title), title);
  }
});

test('registre : migrated.3, notions du chapitre 3 présentes, rien de ce qui est enseigné plus tard n\'a été rapatrié', () => {
  assert.equal(registry.migrated['3'], true);
  const at = (id) => registry.notions.find((notion) => notion.id === id);
  for (const id of ['cmd.ln', 'opt.ln-s', 'opt.find-name', 'opt.find-type', 'opt.ls-a', 'construct.redirect', 'cmd.cp', 'cmd.mv', 'cmd.rm', 'cmd.mkdir', 'cmd.touch', 'cmd.cat', 'opt.cp-r', 'opt.rm-r', 'opt.rm-f']) {
    assert.equal(at(id).chapter, 3, id);
  }
  for (const id of ['cmd.chmod', 'opt.ls-l', 'cmd.read', 'construct.for-in', 'cmd.basename']) assert.ok(at(id).chapter >= 6, id + ' reste au chapitre 6 ou après');
  assert.match(registry.review.note, /chapitre 3 reconstruit/);
});

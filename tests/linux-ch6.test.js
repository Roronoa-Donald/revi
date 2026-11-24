'use strict';

/**
 * Vague 2 (b1-linux Ch.6, dernier chapitre) : garde-fous propres au chapitre reconstruit.
 *  - le renvoi du test de maîtrise est « fin du cours » : examens blancs et projet, deux pages qui existent réellement ;
 *  - identifiants : lx-c6-e4 et suivants, jamais lx-c6-e1..e3 (anciens ateliers) ; les 18 ateliers historiques restent au catalogue, après les dix V2 ;
 *  - au moins trois terminaux simulés avec machine, liste blanche et test par état ; commandes enseignées au plus tard au chapitre 6 ;
 *  - les tests par état contrôlent l'EFFET (mode, propriétaire, groupe), jamais la forme de la commande (octal ou symbolique, chemin absolu ou relatif) ;
 *  - les cas évalués diffèrent de l'exemple « voisin » ; sources de pièges honnêtes ; QCM complets, bonne réponse rarement la plus longue ;
 *  - annexe `sections` : leçons des ateliers historiques conservées, anciennes leçons de droits retirées (remplacées par les blocs) ;
 *  - registre : migrated.6, notions du chapitre 6, notions jamais enseignées au chapitre sentinelle 7, mécanisme `legacy`.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const chapter6 = require('../server/content/b1-linux/chapitre6');
const exerciseSources = require('../server/content/b1-linux/chapitre6-exercices');
const chapters46 = require('../server/content/b1-linux/chapitres-4-6');
const catalogue = require('../server/exercises/b1-linux');
const registry = require('../server/content/b1-linux/notions.json');
const ShellSim = require('../assets/js/engines/shell-sim-engine');
const { checkState } = require('../server/exercises/state-check');

const ROOT = path.resolve(__dirname, '..');
const num = (id) => Number(id.split('-e')[1]);
const byId = (id) => exerciseSources.find((exercise) => exercise.id === id);

test('le chapitre 6 de chapitres-4-6.js est le chapitre V2 (plus son annexe), et le test de maîtrise désigne la fin du cours', () => {
  const chapter = chapters46.find((item) => item.n === 6);
  assert.equal(chapter.template, 2);
  assert.equal(chapter.title, 'Droits d’accès et scripts shell (TP)');
  assert.deepEqual(chapter.blocks, chapter6.blocks);
  const top = chapter.mastery.find((band) => band.cls === 'top');
  assert.match(top.text, /le cours est terminé/);
  assert.match(top.text, /examens blancs/);
  // Le « prochain pas » existe réellement : pages du cours.
  for (const page of ['b1-linux/chapitres/simulateur-examen.html', 'b1-linux/exercices/exercices.html']) {
    assert.ok(fs.existsSync(path.join(ROOT, page)), page + ' existe');
  }
  assert.equal(chapter.n, Math.max(...chapters46.map((item) => item.n)), 'dernier chapitre du cours');
});

test('identifiants : lx-c6-e4 à e13 actifs ; les 18 ateliers Bash historiques lx-c1..c6-e1..e3 sont archivés hors catalogue', () => {
  // Décision propriétaire 2026-11-24 : les 18 ateliers Bash historiques (lx-c1-e1..lx-c6-e3) sont archivés dans
  // server/content/b1-linux/archive-non-sources/ et inscrits sans report dans server/exercises/aliases.js.
  const aliases = require('../server/exercises/aliases');
  const archived = require('../server/content/b1-linux/archive-non-sources/ateliers-bash-historiques');
  assert.equal(archived.length, 18);
  const ids = exerciseSources.map((exercise) => exercise.id).sort((a, b) => num(a) - num(b));
  assert.deepEqual(ids, Array.from({ length: 10 }, (_, i) => 'lx-c6-e' + (i + 4)));
  for (let c = 1; c <= 6; c += 1) {
    for (let e = 1; e <= 3; e += 1) {
      const id = `lx-c${c}-e${e}`;
      assert.equal(catalogue.find((exercise) => exercise.id === id), undefined, `${id} retiré du catalogue actif`);
      const retired = aliases.getRetired(id);
      assert.ok(retired && retired.carriesProgress === false, `${id} inscrit sans report dans aliases.js`);
    }
  }
  for (const exercise of catalogue.filter((item) => /^lx-c6-e(?:[4-9]|1[0-3])$/.test(item.id))) {
    assert.equal(exercise.chapter, 6, exercise.id);
    assert.equal(exercise.contract, undefined, exercise.id + ' : le contrat ne part pas au catalogue');
    assert.ok(Number.isInteger(exercise.position), exercise.id);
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
  for (const notion of registry.notions) if (notion.kind === 'command' && notion.chapter <= 6) notion.match.forEach((m) => taught.add(m.split(' ')[0]));
  for (const exercise of terminals) {
    assert.ok(exercise.machine && exercise.machine.permissions === true, exercise.id + ' : machine avec droits');
    assert.ok(Array.isArray(exercise.machine.allow) && exercise.machine.allow.length > 0, exercise.id + ' : liste blanche');
    assert.ok(exercise.tests.some((item) => item.state && item.state.expectFs), exercise.id + ' : test par état');
    for (const name of exercise.machine.allow) assert.ok(taught.has(name), exercise.id + ' : « ' + name + ' » appartient à un chapitre ultérieur');
    assert.match(exercise.contract.expected, /La console est comparée en entier/, exercise.id);
    const signatures = exercise.tests.map((item) => JSON.stringify([item.stdin, item.state || null, item.machine || null]));
    assert.equal(new Set(signatures).size, signatures.length, exercise.id + ' : deux tests identiques');
  }
});

test('les réponses de grille qui sont des modes ou des noms sont en mode exact', () => {
  for (const exercise of exerciseSources.filter((item) => item.language === 'analyse')) {
    for (const t of exercise.tests) {
      if (/^[a-z0-9][a-z0-9_.-]*$/i.test(t.expected) && !/^\d$/.test(t.expected)) assert.equal(t.mode, 'exact', exercise.id + ' : « ' + t.expected + ' »');
    }
  }
  assert.equal(byId('lx-c6-e6').tests[1].mode, 'exact');
  assert.equal(byId('lx-c6-e13').tests[0].mode, 'exact');
});

test('tests par état : l\'EFFET est contrôlé, pas la forme de la commande (octal ou symbolique, chemin absolu ou relatif)', async () => {
  const check = async (id, script, testIndex) => {
    const exercise = byId(id);
    const t = exercise.tests[testIndex];
    const result = await ShellSim.execute(script, '', t.machine || exercise.machine);
    return { result, verdict: checkState(result, t.state) };
  };
  // e7 : 640 octal, symbolique avec =, symbolique avec - ; chemin absolu ou relatif (la sortie de ls -l diffère, pas l'état).
  for (const script of ['chmod 640 rapport.txt', 'chmod u=rw,g=r,o= rapport.txt', 'chmod go-w rapport.txt\nchmod o-rw rapport.txt', 'chmod 640 /home/awa/rapport.txt']) {
    assert.deepEqual((await check('lx-c6-e7', script, 1)).verdict, { ok: true, failures: [] }, script);
  }
  assert.equal((await check('lx-c6-e7', 'chmod 600 rapport.txt', 1)).verdict.ok, false, 'mauvais mode : refusé');
  // e9 : chown -R utilisateur:groupe, ou chown -R puis chgrp -R ; chemin absolu.
  for (const script of ['sudo chown -R awa:compta archives', 'sudo chown -R awa archives\nsudo chgrp -R compta archives', 'sudo chown -R awa:compta /home/awa/archives']) {
    assert.deepEqual((await check('lx-c6-e9', script, 1)).verdict, { ok: true, failures: [] }, script);
  }
  assert.equal((await check('lx-c6-e9', 'sudo chown awa:compta archives', 1)).verdict.ok, false, 'sans -R : le contenu reste à root');
  // e11 : u+x ou 744 ou a+x … (le test demande 744 exact ici : exécutable pour le seul propriétaire).
  for (const script of ['bash releve.sh\nchmod u+x releve.sh\n./releve.sh', 'bash releve.sh\nchmod 744 releve.sh\n./releve.sh']) {
    assert.deepEqual((await check('lx-c6-e11', script, 1)).verdict, { ok: true, failures: [] }, script);
  }
  assert.equal((await check('lx-c6-e11', 'bash releve.sh\nchmod a+x releve.sh\n./releve.sh', 1)).verdict.ok, false, 'a+x donne 755 : plus que demandé');
  // e12 : récursif en deux commandes, ou chown puis chmod ; chemin simple ou absolu.
  for (const script of ['sudo chgrp -R compta partage\nsudo chmod -R 770 partage\nls -ld partage\ncat partage/notes.txt',
    'sudo chown -R root:compta partage\nsudo chmod -R u=rwx,g=rwx,o= partage\nls -ld partage\ncat partage/notes.txt']) {
    assert.deepEqual((await check('lx-c6-e12', script, 1)).verdict, { ok: true, failures: [] }, script);
  }
  assert.equal((await check('lx-c6-e12', 'sudo chgrp compta partage\nsudo chmod 770 partage', 1)).verdict.ok, false, 'sans -R : les fichiers restent à root');
});

test('l\'exemple « voisin » des terminaux montre une autre machine et ne cite aucun nom de la machine évaluée', () => {
  for (const exercise of exerciseSources.filter((item) => item.language === 'shell-sim')) {
    const example = exercise.examples[0];
    assert.equal(example.machine.user, 'tom', exercise.id);
    assert.equal(exercise.machine.user, 'awa', exercise.id);
    assert.notEqual(example.machine.host, exercise.machine.host, exercise.id);
    const generic = ['etc', 'home', 'tmp', 'usr', 'var', 'bin', 'boot', 'dev', 'lib', 'proc', 'root', 'sbin', 'passwd', 'group', 'awa', 'sudo', 'adm'];
    const names = new Set(Object.keys(exercise.machine.fs).map((p) => p.split('/').pop()).filter((name) => name && !generic.includes(name)));
    const fileText = Object.values(exercise.machine.fs).filter((item) => item.type === 'file').map((item) => item.content).join('\n');
    for (const line of fileText.split('\n')) { const first = line.split(':')[0]; if (first && !generic.includes(first)) names.add(first); }
    for (const t of exercise.tests) {
      const other = (t.machine || exercise.machine);
      for (const p of Object.keys(other.fs)) { const n = p.split('/').pop(); if (n && !generic.includes(n)) names.add(n); }
    }
    const shown = String(example.expected);
    for (const name of names) {
      assert.ok(!new RegExp('(^|[^\\w.-])' + name.replace(/\./g, '\\.') + '($|[^\\w.-])').test(shown), exercise.id + ' : l\'exemple cite « ' + name + ' », nom de la machine évaluée');
    }
  }
});

test('chaque source de piège est honnête, les QCM ont toutes leurs réfutations et la bonne réponse n\'est pas systématiquement la plus longue', () => {
  assert.equal(chapter6.blocks.length, 5);
  for (const block of chapter6.blocks) {
    assert.match(block.pitfall.source, /hypothèse du rédacteur/i, block.title);
    assert.doesNotMatch(block.pitfall.source, /relevé en examen|copies corrigées/i, block.title);
    assert.ok(block.analogy && block.mnemonic && block.worked.steps.length >= 2, block.title);
  }
  assert.ok(chapter6.questions.length >= 10);
  let longest = 0;
  const positions = new Set();
  for (const q of chapter6.questions) {
    assert.equal(q.opts.length, 4);
    positions.add(q.answer);
    for (let i = 0; i < 4; i += 1) if (i !== q.answer) assert.ok(q.refutations[String(i)], q.stem + ' : réfutation ' + i);
    if (q.opts.every((o, i) => i === q.answer || q.opts[q.answer].length > o.length)) longest += 1;
  }
  assert.equal(positions.size, 4, 'les positions de la bonne réponse varient');
  assert.ok(longest / chapter6.questions.length <= 4 / 14, 'la bonne réponse est trop souvent la plus longue : ' + longest + '/' + chapter6.questions.length);
});

test('F102 : la différence entre = et + dépend des droits initiaux, dans le bloc chmod du chapitre 6', () => {
  const block = chapter6.blocks.find((item) => /chmod : symbolique/.test(item.title));
  assert.ok(block);
  assert.match(block.explanation, /440.{0,160}770.{0,160}770/is);
  assert.match(block.explanation, /400.{0,160}770.{0,160}730/is);
});

test('annexe : les leçons des ateliers historiques restent, les trois anciennes leçons de droits sont retirées (les blocs les remplacent)', () => {
  const chapter = chapters46.find((item) => item.n === 6);
  const titles = chapter.sections.map((section) => section.title);
  for (const expected of [/passwd/, /shadow/, /Créer, modifier, supprimer/, /groupes/, /premiers scripts/, /arborescence/, /Convention simplifiée/, /structure minimale/, /liens symboliques/, /find :/, /Motifs Bash/]) {
    assert.ok(titles.some((title) => expected.test(title)), String(expected));
  }
  for (const removed of [/Lire les droits/, /chmod : symbolique/, /chown et chgrp/]) assert.ok(!titles.some((title) => removed.test(title)), 'retirée : ' + removed);
  const html = chapter.sections.map((section) => section.html).join('\n');
  assert.doesNotMatch(html, /ls -Rl/, 'ls -R n\'est ni simulé ni enseigné');
});

test('registre : migrated.6, notions du chapitre 6, notions jamais enseignées au chapitre sentinelle 7, aucune exemption legacy', () => {
  assert.equal(registry.migrated['6'], true);
  const at = (id) => registry.notions.find((notion) => notion.id === id);
  for (const id of ['cmd.chmod', 'cmd.chown', 'cmd.chgrp', 'opt.chmod-R', 'opt.chown-R', 'opt.chgrp-R', 'opt.ls-l', 'opt.ls-d', 'cmd.bash', 'concept.droits-rwx', 'concept.classes-ugo', 'concept.droits-octal',
    'concept.chmod-symbolique', 'concept.droits-repertoire', 'concept.script-shell', 'concept.shebang', 'concept.droit-execution', 'concept.exec-script']) assert.equal(at(id).chapter, 6, id);
  for (const id of ['opt.ls-Rl', 'cmd.read', 'cmd.basename']) assert.equal(at(id).chapter, 7, id);
  const explained = new Set(chapter6.blocks.flatMap((block) => block.notions));
  for (const notion of registry.notions.filter((item) => item.chapter === 6)) assert.ok(explained.has(notion.id), notion.id + ' expliquée dans un bloc');
  assert.match(registry.review.note, /chapitre 6/);
  // Décision propriétaire 2026-11-24 : l'exemption legacy est retirée après archivage des 18 ateliers Bash.
  assert.equal(registry.legacy, undefined);
});

test('page générée : annexe rendue après la matrice, avant le test de maîtrise ; le terminal simulé annonce ses limites', () => {
  const html = fs.readFileSync(path.join(ROOT, 'b1-linux', 'chapitres', 'chapitre6.html'), 'utf8');
  const order = ['id="matrice"', 'id="annexe-ateliers"', 'id="maitrise"'].map((marker) => html.indexOf(marker));
  assert.ok(order.every((index) => index > 0) && order[0] < order[1] && order[1] < order[2], JSON.stringify(order));
  assert.match(html, /date est une valeur fixe/);
  assert.match(html, /aucune notion|ne font pas partie du parcours/);
});

'use strict';

/**
 * Vague 2 (b1-linux Ch.2) : la commande `cd` du terminal simulé et la comparaison des commandes tapées.
 * Comportements couverts : chemins absolus et relatifs, « .. » (y compris à la racine), `cd` seul = dossier personnel, fichier ou chemin
 * inexistant (message au format bash, dossier inchangé), trop d'arguments, option refusée ; et une barre oblique finale ne rend pas
 * une commande « différente » pour le test par état (`cd /var/log/` = `cd /var/log`).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const ShellSim = require('../assets/js/engines/shell-sim-engine');
const { checkState, normalizeCmd } = require('../server/exercises/state-check');

const OPTIONS = { allow: ['pwd', 'ls', 'cd'] };
const run = (code) => ShellSim.execute(code, '', OPTIONS);

test('cd : chemin relatif, absolu, « .. » et retour au dossier personnel', async () => {
  assert.equal((await run('cd cours\npwd')).stdout, '/home/awa/cours\n');
  assert.equal((await run('cd /home/awa/cours\ncd ..\npwd')).stdout, '/home/awa\n');
  assert.equal((await run('cd cours\ncd ../photos\npwd')).stdout, '/home/awa/photos\n');
  assert.equal((await run('cd /\ncd cours\ncd\npwd')).stdout, '/home/awa\n', 'cd seul ramène au dossier personnel');
});

test('cd : « .. » à la racine reste à la racine', async () => {
  const result = await run('cd /\ncd ..\npwd');
  assert.equal(result.stdout, '/\n');
  assert.equal(result.cwd, '/');
});

test('cd : fichier, chemin inexistant, trop d\'arguments : message de bash, dossier inchangé, code non nul', async () => {
  const file = await run('cd notes.txt');
  assert.match(file.stderr, /bash: cd: notes\.txt: N'est pas un dossier/);
  assert.equal(file.exitCode, 1);
  assert.equal(file.cwd, '/home/awa');
  const missing = await run('cd nulle');
  assert.match(missing.stderr, /bash: cd: nulle: Aucun fichier ou dossier de ce type/);
  assert.equal(missing.cwd, '/home/awa');
  const many = await run('cd a b');
  assert.match(many.stderr, /trop d'arguments/);
  assert.equal(many.exitCode, 1);
});

test('cd : une option (cd -) est refusée explicitement, sans changer de dossier', async () => {
  const result = await run('cd -');
  assert.match(result.stderr, /option non prise en charge/);
  assert.equal(result.exitCode, 2);
  assert.equal(result.cwd, '/home/awa');
});

test('cd : le dossier courant reste visible par le test par état (expectCwd)', async () => {
  const result = await run('cd /home/awa/cours\ncd ../photos');
  assert.equal(checkState(result, { expectCwd: '/home/awa/photos' }).ok, true);
  assert.equal(checkState(result, { expectCwd: '/home/awa/cours' }).ok, false);
});

test('normalizeCmd : la barre oblique finale est ignorée, « / » seul est conservé', () => {
  assert.equal(normalizeCmd('cd /var/log/'), 'cd /var/log');
  assert.equal(normalizeCmd('cd /var/log'), 'cd /var/log');
  assert.equal(normalizeCmd('ls -l /etc/'), 'ls -l /etc');
  assert.equal(normalizeCmd('cd /'), 'cd /');
  assert.equal(normalizeCmd('cd //'), 'cd /');
});

test('expectCmds : « cd /var/log/ » valide l\'attente « cd /var/log », « cd /var/lib » non', () => {
  const log = (cmd) => ({ cmdLog: [cmd, 'pwd'] });
  assert.equal(checkState(log('cd /var/log/'), { expectCmds: ['cd /var/log', 'pwd'] }).ok, true);
  assert.equal(checkState(log('cd /var/lib'), { expectCmds: ['cd /var/log', 'pwd'] }).ok, false);
});

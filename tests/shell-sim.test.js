'use strict';

/** W0.6a : moteur shell-sim (terminal simulé à liste blanche, version 1). */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ENGINE_PATH = path.join(__dirname, '..', 'assets', 'js', 'engines', 'shell-sim-engine.js');
const ShellSim = require(ENGINE_PATH);

const run = (script, options) => ShellSim.execute(script, '', options || {});

const DEFAULT_FS_KEYS = ['/', '/home', '/home/awa', '/home/awa/cours', '/home/awa/notes.txt', '/home/awa/photos'];

test('lx-c1-e3 : whoami puis pwd', async () => {
  const r = await run('whoami\npwd');
  assert.equal(r.stdout, 'awa\n/home/awa\n');
  assert.equal(r.exitCode, 0);
  assert.equal(r.status, 'success');
  assert.deepStrictEqual(r.cmdLog, ['whoami', 'pwd']);
});

test('lx-c1-e4 : echo avec plusieurs arguments', async () => {
  const r = await run('echo Bonjour Linux');
  assert.equal(r.stdout, 'Bonjour Linux\n');
  assert.equal(r.exitCode, 0);
});

test('lx-c1-e7 : whoami, pwd, uname -r, ls', async () => {
  const r = await run('whoami\npwd\nuname -r\nls');
  assert.equal(r.stdout, 'awa\n/home/awa\n6.1.0-18-amd64\ncours notes.txt photos\n');
  assert.equal(r.exitCode, 0);
  assert.deepStrictEqual(r.cmdLog, ['whoami', 'pwd', 'uname -r', 'ls']);
});

test('commandes hors liste blanche : 127, aide, fsState inchangé, pas de correction', async () => {
  const cmds = ['rm -rf /', 'sudo ls', 'cat notes.txt', 'lss'];
  for (const cmd of cmds) {
    const r = await run(cmd);
    const name = cmd.split(' ')[0];
    // Une commande qui EXISTE sous Linux (rm, sudo, cat) n'est jamais déclarée « introuvable » : elle n'est pas disponible ici.
    // Un nom qui n'existe pas (faute de frappe « lss ») reste « commande introuvable », comme dans un vrai bash.
    const expected = name === 'lss'
      ? `bash: ${name} : commande introuvable\nAide : cette commande n'a pas été vue dans ce cours.\n`
      : `Terminal simulé : « ${name} » est une vraie commande Linux, mais elle n'est pas disponible dans ce simulateur ou pas encore étudiée dans ce cours.\n`;
    assert.equal(r.stderr, expected, cmd);
    assert.ok(name === 'lss' || !/introuvable/.test(r.stderr), `${cmd} : une commande qui existe ne doit pas être « introuvable »`);
    assert.equal(r.exitCode, 127, cmd);
    assert.equal(r.stdout, '', cmd);
    assert.deepStrictEqual(Object.keys(r.fsState).sort(), DEFAULT_FS_KEYS, cmd);
    assert.deepStrictEqual(r.fsState['/home/awa/notes.txt'], { type: 'file', mode: '644', content: 'notes du stage\n' }, cmd);
  }
  const typo = await run('lss');
  assert.ok(!typo.stdout.includes('cours'), 'lss ne doit pas être corrigé en ls');
});

test('déterminisme : deux exécutions identiques donnent des résultats strictement égaux', async () => {
  const script = 'whoami\nls\nuname -r\necho "a  b" c\nrm -rf /\nls /home/awa/cours';
  const a = await run(script);
  const b = await run(script);
  assert.deepStrictEqual(a, b);
});

test('allow est strictement respecté', async () => {
  const r = await run('whoami\npwd', { allow: ['whoami'] });
  assert.equal(r.stdout, 'awa\n');
  assert.equal(r.stderr, "Terminal simulé : « pwd » est une vraie commande Linux, mais elle n'est pas disponible dans ce simulateur ou pas encore étudiée dans ce cours.\n");
  assert.equal(r.exitCode, 127);
});

test('ls sur chemin inexistant : message et exit 2', async () => {
  const r = await run('ls dossier_absent');
  assert.equal(r.stderr, "ls: impossible d'accéder à 'dossier_absent': Aucun fichier ou dossier de ce type\n");
  assert.equal(r.exitCode, 2);
});

test('ls avec chemin absolu et relatif existants', async () => {
  const abs = await run('ls /home/awa/cours');
  assert.equal(abs.stdout, '');
  assert.equal(abs.exitCode, 0);
  const rel = await run('ls photos');
  assert.equal(rel.exitCode, 0);
  const file = await run('ls notes.txt');
  assert.equal(file.stdout, 'notes.txt\n');
});

test('uname -a refusé comme option invalide', async () => {
  const r = await run('uname -a');
  assert.equal(r.stderr, 'uname: option invalide\n');
  assert.equal(r.exitCode, 1);
  assert.equal(r.stdout, '');
});

test('echo avec guillemets : retirés, espaces internes conservés', async () => {
  const r = await run('echo "a  b" \'c d\' e');
  assert.equal(r.stdout, 'a  b c d e\n');
  assert.equal(r.exitCode, 0);
});

test('syntaxe non prise en charge : refusée sans exécution', async () => {
  const cases = [
    ['echo a | cat', '|'],
    ['echo $HOME', '$'],
    ['ls > f', '>']
  ];
  for (const [line, token] of cases) {
    const r = await run(line);
    assert.equal(r.stderr, `bash: syntaxe non prise en charge dans ce cours : ${token}\n`, line);
    assert.equal(r.exitCode, 2, line);
    assert.equal(r.stdout, '', line);
    assert.deepStrictEqual(r.cmdLog, [], line);
    assert.deepStrictEqual(Object.keys(r.fsState).sort(), DEFAULT_FS_KEYS, line);
  }
});

test('séparateurs ; && || à un niveau', async () => {
  const seq = await run('whoami; pwd');
  assert.equal(seq.stdout, 'awa\n/home/awa\n');
  const and = await run('ls absent && whoami');
  assert.equal(and.stdout, '');
  assert.equal(and.exitCode, 2);
  assert.deepStrictEqual(and.cmdLog, ['ls absent']);
  const or = await run('ls absent || whoami');
  assert.equal(or.stdout, 'awa\n');
  assert.equal(or.exitCode, 0);
});

test('limite maxSteps : erreur d\'exécution explicite', async () => {
  const script = Array(10).fill('whoami').join('\n');
  const r = await run(script, { maxSteps: 3 });
  assert.equal(r.stdout, 'awa\nawa\nawa\n');
  assert.notEqual(r.status, 'success');
  assert.ok(r.stderr.includes("limite d'étapes dépassée"));
  assert.equal(r.exitCode, 1);
});

test('script de plus de 200 lignes refusé sans exécution', async () => {
  const script = Array(201).fill('whoami').join('\n');
  const r = await run(script);
  assert.equal(r.status, 'unsupported');
  assert.equal(r.exitCode, 2);
  assert.equal(r.stdout, '');
  assert.deepStrictEqual(r.cmdLog, []);
});

test('ligne de plus de 2000 caractères refusée', async () => {
  const r = await run('echo ' + 'x'.repeat(2000));
  assert.equal(r.status, 'unsupported');
  assert.equal(r.stdout, '');
});

test('noms __proto__, constructor, toString : commande introuvable, sans exception', async () => {
  for (const name of ['__proto__', 'constructor', 'toString']) {
    const r = await run(name);
    assert.equal(r.stderr, `bash: ${name} : commande introuvable\nAide : cette commande n'a pas été vue dans ce cours.\n`);
    assert.equal(r.exitCode, 127);
  }
});

test('createSession : prompt et cmdLog cumulés entre appels', () => {
  const session = ShellSim.createSession({});
  const first = session.exec('whoami');
  assert.equal(first.stdout, 'awa\n');
  assert.equal(first.exitCode, 0);
  assert.equal(first.prompt, 'awa@debian:~$ ');
  const second = session.exec('pwd');
  assert.equal(second.stdout, '/home/awa\n');
  assert.deepStrictEqual(session.state().cmdLog, ['whoami', 'pwd']);
});

test('le moteur n\'importe rien d\'interdit et n\'évalue pas de code', () => {
  const src = fs.readFileSync(ENGINE_PATH, 'utf8');
  const requires = [...src.matchAll(/require\(\s*'([^']*)'\s*\)/g)].map((m) => m[1]);
  assert.deepStrictEqual(requires, ['./engine-interface']);
  assert.ok(!/\beval\s*\(|new\s+Function\b/.test(src), 'aucune évaluation de code');
});

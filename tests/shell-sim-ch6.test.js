'use strict';

/**
 * Vague 2 (b1-linux Ch.6) : droits d'accès du terminal simulé (option de machine `permissions: true`).
 * ls -l (format et « total »), chmod (octal, symbolique, = contre +, -R, modes invalides), chown et chgrp (règles, -R, comptes inconnus),
 * contrôle des droits r, w, x par cat, ls, cd, mkdir, touch, cp, mv, rm et les redirections, ./script (jeton `exec` de la liste blanche) et
 * `bash fichier`, options refusées, champs `owner` et `group` du test par état, validation de la machine. Aucune E/S réelle.
 * Une machine SANS `permissions` garde le comportement des chapitres précédents (aucun contrôle de droits, pas de chmod).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const ShellSim = require('../assets/js/engines/shell-sim-engine');
const { checkState } = require('../server/exercises/state-check');
const catalogue = require('../server/exercises');

const d = (mode, owner, group) => ({ type: 'dir', mode, owner, group });
const f = (content, mode, owner, group) => ({ type: 'file', content, mode, owner, group });

const FS = {
  '/': { type: 'dir' }, '/etc': { type: 'dir' }, '/home': { type: 'dir' }, '/root': { type: 'dir' }, '/tmp': { type: 'dir' },
  '/etc/passwd': f('root:x:0:0:root:/root:/bin/bash\nawa:x:1000:1000::/home/awa:/bin/bash\nzoe:x:1001:1001::/home/zoe:/bin/bash\n', '644', 'root', 'root'),
  '/etc/group': f('root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nzoe:x:1001:\nlabo:x:1002:awa,zoe\n', '644', 'root', 'root'),
  '/home/awa': d('755', 'awa', 'awa'),
  '/home/zoe': d('700', 'zoe', 'zoe'),
  '/home/zoe/secret.txt': f('s\n', '600', 'zoe', 'zoe'),
  '/home/awa/a.txt': f('abc\n', '644', 'awa', 'awa'),
  '/home/awa/ro.txt': f('r\n', '444', 'awa', 'awa'),
  '/home/awa/s.sh': f('#!/bin/bash\necho hi\n', '644', 'awa', 'awa'),
  '/home/awa/priv': d('700', 'awa', 'awa'),
  '/home/awa/priv/x.txt': f('x\n', '600', 'awa', 'awa'),
  '/home/awa/ronly': d('555', 'awa', 'awa')
};
const ALL = ['pwd', 'ls', 'cd', 'cat', 'sudo', 'chmod', 'chown', 'chgrp', 'mkdir', 'touch', 'rm', 'cp', 'mv', 'bash', 'echo', 'exec', 'whoami'];
const run = (script, extra) => ShellSim.execute(script, '', { user: 'awa', host: 'd', cwd: '/home/awa', fs: FS, allow: ALL, permissions: true, tilde: true, redirect: true, ...(extra || {}) });
const mode = (r, path) => r.fsState[path].mode;

test('ls -l : dix caractères, liens, propriétaire, groupe, taille, date fixe, « total » en blocs, colonnes alignées', async () => {
  const r = await run('ls -l');
  assert.equal(r.status, 'success');
  assert.equal(r.stdout,
    'total 20\n' +
    '-rw-r--r-- 1 awa awa    4 12 nov. 09:30 a.txt\n' +
    'drwx------ 2 awa awa 4096 12 nov. 09:30 priv\n' +
    '-r--r--r-- 1 awa awa    2 12 nov. 09:30 ro.txt\n' +
    'dr-xr-xr-x 2 awa awa 4096 12 nov. 09:30 ronly\n' +
    '-rw-r--r-- 1 awa awa   20 12 nov. 09:30 s.sh\n');
  const one = await run('ls -l /etc/passwd');
  assert.match(one.stdout, /^-rw-r--r-- 1 root root +\d+ 12 nov\. 09:30 \/etc\/passwd\n$/);
});

test('ls -ld : la ligne du dossier lui-même ; ls -R, -h, -t et plusieurs chemins : refus clairs', async () => {
  const r = await run('ls -ld priv');
  assert.equal(r.stdout, 'drwx------ 2 awa awa 4096 12 nov. 09:30 priv\n');
  for (const cmd of ['ls -R', 'ls -lh', 'ls -lt']) {
    const bad = await run(cmd);
    assert.equal(bad.status, 'runtime_error', cmd);
    assert.match(bad.stderr, /option non prise en charge dans ce cours/, cmd);
  }
  const several = await run('ls -ld priv ronly');
  assert.equal(several.status, 'runtime_error');
  assert.match(several.stderr, /plusieurs chemins non pris en charge/);
});

test('chmod octal : un chiffre par classe ; modes invalides refusés au format de coreutils', async () => {
  const r = await run('chmod 640 a.txt');
  assert.equal(mode(r, '/home/awa/a.txt'), '640');
  assert.equal(r.status, 'success');
  for (const bad of ['999', 'g+z']) {
    const e = await run('chmod ' + bad + ' a.txt');
    assert.equal(e.status, 'runtime_error', bad);
    assert.match(e.stderr, /^chmod: mode incorrect : « .+ »\nSaisissez « chmod --help » pour plus d'informations\.\n$/, bad);
    assert.equal(mode(e, '/home/awa/a.txt'), '644', bad + ' : le mode ne change pas');
  }
  assert.match((await run('chmod 7777 a.txt')).stderr, /bits spéciaux .* ne sont pas pris en charge/, 'setuid, setgid, sticky : refus annoncé');
  assert.match((await run('chmod')).stderr, /chmod: opérande manquant/);
  assert.match((await run('chmod 640 nofile')).stderr, /chmod: impossible d'accéder à 'nofile': Aucun fichier ou dossier de ce type/);
});

test('chmod symbolique : + ajoute, - retire, = remplace la classe ; classes cumulées ; a pour toutes', async () => {
  assert.equal(mode(await run('chmod g+w a.txt'), '/home/awa/a.txt'), '664');
  assert.equal(mode(await run('chmod go-r a.txt'), '/home/awa/a.txt'), '600');
  assert.equal(mode(await run('chmod u=rw,g=r,o= a.txt'), '/home/awa/a.txt'), '640');
  assert.equal(mode(await run('chmod a+x a.txt'), '/home/awa/a.txt'), '755');
  assert.equal(mode(await run('chmod ug=rwx a.txt'), '/home/awa/a.txt'), '774');
  // Piège de la leçon : = remplace la classe (440 : 770 dans les deux cas ; 400 : 770 contre 730).
  for (const [start, expected] of [['440', ['770', '770']], ['400', ['770', '730']]]) {
    const machine = { fs: { ...FS, '/home/awa/m.txt': f('m\n', start, 'awa', 'awa') } };
    assert.equal(mode(await run('chmod ug=rwx m.txt', machine), '/home/awa/m.txt'), expected[0], start + ' ug=rwx');
    assert.equal(mode(await run('chmod ug+wx m.txt', machine), '/home/awa/m.txt'), expected[1], start + ' ug+wx');
  }
  // Sans classe : umask 022 (annoncé dans la leçon, qui recommande d'écrire toujours la classe).
  assert.equal(mode(await run('chmod +x a.txt'), '/home/awa/a.txt'), '755');
});

test('chmod -R : le dossier et tout son contenu ; un utilisateur ne modifie que ses propres fichiers (root, tous)', async () => {
  const r = await run('chmod -R 750 priv');
  assert.equal(mode(r, '/home/awa/priv'), '750');
  assert.equal(mode(r, '/home/awa/priv/x.txt'), '750');
  const other = await run('chmod 777 /etc/passwd');
  assert.equal(other.status, 'runtime_error');
  assert.match(other.stderr, /chmod: modification des permissions de '\/etc\/passwd': Opération non permise/);
  assert.equal(mode(await run('sudo chmod 777 /etc/passwd'), '/etc/passwd'), '777');
});

test('chown : réservé à root ; utilisateur:groupe change les deux ; comptes et groupes inconnus refusés ; -R récursif', async () => {
  const refused = await run('chown zoe a.txt');
  assert.equal(refused.status, 'runtime_error');
  assert.match(refused.stderr, /^chown: modification du propriétaire de 'a\.txt': Opération non permise\n$/);
  assert.equal(refused.fsState['/home/awa/a.txt'].owner, 'awa', 'refus : rien ne change');
  const ok = await run('sudo chown zoe a.txt');
  assert.equal(ok.fsState['/home/awa/a.txt'].owner, 'zoe');
  assert.equal(ok.fsState['/home/awa/a.txt'].group, 'awa', 'chown sans :groupe ne touche pas au groupe');
  const both = await run('sudo chown zoe:labo a.txt');
  assert.deepEqual([both.fsState['/home/awa/a.txt'].owner, both.fsState['/home/awa/a.txt'].group], ['zoe', 'labo']);
  assert.match((await run('sudo chown nobody a.txt')).stderr, /chown: utilisateur incorrect : « nobody »/);
  assert.match((await run('sudo chown zoe:nope a.txt')).stderr, /chown: groupe incorrect : « zoe:nope »/);
  const rec = await run('sudo chown -R zoe:labo priv');
  for (const p of ['/home/awa/priv', '/home/awa/priv/x.txt']) assert.deepEqual([rec.fsState[p].owner, rec.fsState[p].group], ['zoe', 'labo'], p);
  assert.match((await run('sudo chown 1001 a.txt')).stderr, /identifiants numériques ne sont pas pris en charge/, 'numéros refusés : annoncé dans la leçon');
});

test('chgrp : le propriétaire ne choisit qu\'un groupe dont il est membre ; root, tout groupe ; -R récursif', async () => {
  const ok = await run('chgrp labo a.txt');
  assert.equal(ok.fsState['/home/awa/a.txt'].group, 'labo');
  assert.equal(ok.fsState['/home/awa/a.txt'].owner, 'awa');
  const notMember = await run('chgrp zoe a.txt');
  assert.equal(notMember.status, 'runtime_error');
  assert.match(notMember.stderr, /^chgrp: modification du groupe de 'a\.txt': Opération non permise\n$/);
  assert.equal((await run('sudo chgrp zoe a.txt')).fsState['/home/awa/a.txt'].group, 'zoe');
  assert.match((await run('sudo chgrp nope a.txt')).stderr, /^chgrp: groupe incorrect : « nope »\n$/);
  const rec = await run('sudo chgrp -R labo priv');
  assert.equal(rec.fsState['/home/awa/priv/x.txt'].group, 'labo');
});

test('droits de lecture, d\'écriture et de traversée : cat, ls, cd, mkdir, touch, cp, mv, rm, redirections', async () => {
  const cases = [
    ['cat /home/zoe/secret.txt', /^cat: \/home\/zoe\/secret\.txt: Permission non accordée\n$/],
    ['cd /home/zoe', /^bash: cd: \/home\/zoe: Permission non accordée\n$/],
    ['ls /home/zoe', /Permission non accordée/],
    ['touch ronly/n', /^touch: impossible de faire un touch sur 'ronly\/n': Permission non accordée\n$/],
    ['mkdir ronly/n', /Permission non accordée/],
    ['cp a.txt /home/zoe/', /Permission non accordée/],
    ['cp /home/zoe/secret.txt .', /Permission non accordée/],
    ['mv a.txt /home/zoe/', /Permission non accordée/],
    ['echo hi > ronly/t', /^bash: ronly\/t: Permission non accordée\n$/],
    ['chmod 000 a.txt\ncat a.txt', /^cat: a\.txt: Permission non accordée\n$/]
  ];
  for (const [script, expected] of cases) {
    const r = await run(script);
    assert.equal(r.status, 'runtime_error', script);
    assert.match(r.stderr, expected, script);
    assert.equal(r.exitCode, script.startsWith('ls') ? 2 : 1, script);
  }
  // root n'est pas arrêté par les droits de lecture et d'écriture.
  assert.equal((await run('sudo cat /home/zoe/secret.txt')).stdout, 's\n');
  // x sur un dossier permet de le traverser ; r seul permet de lister mais pas d'atteindre ce qu'il contient.
  const traverse = { fs: { ...FS, '/home/awa/pass': d('711', 'awa', 'awa'), '/home/awa/pass/n.txt': f('note\n', '644', 'awa', 'awa') } };
  assert.equal((await run('chmod 711 pass\ncat pass/n.txt', traverse)).stdout, 'note\n');
  const noX = await run('chmod 644 pass\ncat pass/n.txt', traverse);
  assert.equal(noX.status, 'runtime_error');
});

test('./script : jeton exec requis, droit x requis, refus au format de bash (code 126) ; bash fichier : droit r suffit', async () => {
  const noExec = await run('chmod u+x s.sh\n./s.sh', { allow: ALL.filter((c) => c !== 'exec') });
  assert.equal(noExec.status, 'runtime_error');
  assert.match(noExec.stderr, /l'exécution d'un script/);
  assert.equal(noExec.exitCode, 127);
  const refused = await run('./s.sh');
  assert.equal(refused.exitCode, 126);
  assert.equal(refused.stderr, 'bash: ./s.sh: Permission non accordée\n');
  assert.equal((await run('bash s.sh')).stdout, 'hi\n');
  assert.equal((await run('chmod u+x s.sh\n./s.sh')).stdout, 'hi\n');
  assert.equal((await run('sudo ./s.sh')).exitCode, 126, 'même root a besoin d\'un bit x');
  const unreadable = await run('chmod 000 s.sh\nbash s.sh');
  assert.equal(unreadable.status, 'runtime_error');
  assert.match(unreadable.stderr, /Permission non accordée/);
});

test('rm : refuse sans w sur le dossier ; sans permissions : aucun contrôle de droits ni chmod (chapitres précédents inchangés)', async () => {
  const r = await run('rm ronly/none\ntouch priv/q\nrm priv/x.txt\nls priv');
  assert.match(r.stderr, /rm: impossible de supprimer 'ronly\/none'/);
  const legacy = await ShellSim.execute('cat /home/zoe/secret.txt\nls /home/zoe', '', { user: 'awa', host: 'd', cwd: '/home/awa', fs: FS, allow: ALL });
  assert.equal(legacy.status, 'success', 'machine sans permissions : pas de contrôle');
  const noChmod = await ShellSim.execute('chmod 600 a.txt', '', { user: 'awa', host: 'd', cwd: '/home/awa', fs: FS, allow: ALL });
  assert.equal(noChmod.status, 'runtime_error');
});

test('test par état : owner et group ne sont contrôlés que s\'ils sont demandés', async () => {
  const r = await run('chmod 640 a.txt\nsudo chown zoe:labo a.txt');
  const state = (expectFs) => checkState(r, { expectFs });
  assert.deepEqual(state([{ path: '/home/awa/a.txt', type: 'file', mode: '640', owner: 'zoe', group: 'labo' }]), { ok: true, failures: [] });
  assert.deepEqual(state([{ path: '/home/awa/a.txt', mode: '640' }]), { ok: true, failures: [] }, 'owner non demandé : non contrôlé');
  assert.deepEqual(state([{ path: '/home/awa/a.txt', owner: 'awa' }]), { ok: false, failures: ['fs:/home/awa/a.txt:owner'] });
  assert.deepEqual(state([{ path: '/home/awa/a.txt', group: 'awa' }]), { ok: false, failures: ['fs:/home/awa/a.txt:group'] });
  assert.deepEqual(state([{ path: '/home/awa/a.txt', mode: '644' }]), { ok: false, failures: ['fs:/home/awa/a.txt:mode'] });
});

test('catalogue : la machine accepte `permissions` (booléen) et des owner/group bien formés, refuse le reste', () => {
  const base = { user: 'awa', cwd: '/', fs: { '/': { type: 'dir' }, '/f': { type: 'file', content: 'a', mode: '644', owner: 'awa', group: 'awa' } } };
  assert.deepEqual(catalogue.machineProblems({ ...base, permissions: true }, 'x'), []);
  assert.ok(catalogue.machineProblems({ ...base, permissions: 'oui' }, 'x').length >= 1, 'permissions doit être un booléen');
  const badOwner = { ...base, fs: { '/': { type: 'dir' }, '/f': { type: 'file', content: 'a', owner: 'Awa X' } } };
  assert.ok(catalogue.machineProblems(badOwner, 'x').length >= 1, 'propriétaire mal formé');
});

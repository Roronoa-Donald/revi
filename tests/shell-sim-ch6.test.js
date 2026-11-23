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
  '/home/awa/ronly': d('555', 'awa', 'awa'),
  '/home/awa/ronly/fixe.txt': f('fixe\n', '644', 'awa', 'awa')
};
const ALL = ['pwd', 'ls', 'cd', 'cat', 'sudo', 'chmod', 'chown', 'chgrp', 'mkdir', 'touch', 'rm', 'cp', 'mv', 'ln', 'find', 'bash', 'echo', 'exec', 'whoami'];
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

test('rm : refuse sans w sur le dossier (fichier existant) ; sans permissions : aucun contrôle de droits ni chmod (chapitres précédents inchangés)', async () => {
  const r = await run('rm ronly/fixe.txt\ntouch priv/q\nrm priv/x.txt\nls priv');
  assert.match(r.stderr, /rm: impossible de supprimer 'ronly\/fixe\.txt': Permission non accordée/);
  assert.ok(r.fsState['/home/awa/ronly/fixe.txt'], 'le fichier dans ronly reste présent');
  const legacy = await ShellSim.execute('cat /home/zoe/secret.txt\nls /home/zoe\nfind /home/zoe', '', { user: 'awa', host: 'd', cwd: '/home/awa', fs: FS, allow: ALL });
  assert.equal(legacy.status, 'success', 'machine sans permissions : pas de contrôle (y compris find)');
  const noChmod = await ShellSim.execute('chmod 600 a.txt', '', { user: 'awa', host: 'd', cwd: '/home/awa', fs: FS, allow: ALL });
  assert.equal(noChmod.status, 'runtime_error');
});

test('relecture Ch.6 & conformité shell : droits cp/mv/rm/touch/ls -l lien/chmod/chown/redirections/scripts/state-check', async () => {
  // P0 #2 : cp -r sur dossier cible existant protégé
  const cpProt = { fs: { ...FS, '/home/awa/src': d('755', 'awa', 'awa'), '/home/awa/src/f': f('x\n', '644', 'awa', 'awa'),
    '/home/awa/dst': d('755', 'awa', 'awa'), '/home/awa/dst/src': d('555', 'zoe', 'zoe') } };
  const rCpDir = await run('cp -r src dst', cpProt);
  assert.equal(rCpDir.status, 'runtime_error');
  assert.equal(rCpDir.fsState['/home/awa/dst/src'].owner, 'zoe');

  // P0 #3 : cp écrasant un fichier accessible en écriture dans un dossier 555
  const rCpOverwrite = await run('cp a.txt ronly/fixe.txt');
  assert.equal(rCpOverwrite.status, 'success');
  assert.equal(rCpOverwrite.fsState['/home/awa/ronly/fixe.txt'].content, 'abc\n');

  // P0 #4 : redirection vers un fichier supprimé pendant la commande (sans crash)
  const rRedirRm = await run('rm a.txt > a.txt');
  assert.equal(rRedirRm.status, 'success');
  assert.equal(rRedirRm.fsState['/home/awa/a.txt'], undefined);

  // P0 #5 : contournement x via .. ou lien symbolique dans dossier 700
  const linkBypass = { fs: { ...FS, '/home/zoe/vers_awa': { type: 'link', linkTo: '/home/awa/a.txt', owner: 'zoe', group: 'zoe' } } };
  assert.equal((await run('cat /home/zoe/vers_awa', linkBypass)).status, 'runtime_error');
  assert.equal((await run('cat /home/zoe/../awa/a.txt')).status, 'runtime_error');

  // P0 #6 : chmod -R ne descend pas dans un sous-dossier 700 d'un autre utilisateur
  const nested = { fs: { ...FS, '/home/awa/priv/z': d('700', 'zoe', 'zoe'), '/home/awa/priv/z/owned_by_awa': f('a\n', '644', 'awa', 'awa') } };
  const rChmodR = await run('chmod -R 600 priv', nested);
  assert.equal(rChmodR.status, 'runtime_error');
  assert.equal(rChmodR.fsState['/home/awa/priv/z/owned_by_awa'].mode, '644');

  // P0 #7 + P1 #20 : state-check traite owner/group omis comme 'root', normalise mode 4 chiffres et rejette clés inconnues dans expectFs
  const rRoot = await run('pwd');
  assert.deepEqual(checkState(rRoot, { expectFs: [{ path: '/etc', owner: 'root', group: 'root', mode: '0755' }] }), { ok: true, failures: [] });
  assert.equal(checkState(rRoot, { expectFs: [{ path: '/etc', perm: '755' }] }).ok, false);

  // P1 #8 : ls -l sur lien symbolique (valide et cassé)
  const linkFs = { fs: { ...FS, '/home/awa/l': { type: 'link', linkTo: 'a.txt', owner: 'awa', group: 'awa' },
    '/home/awa/casse': { type: 'link', linkTo: 'absent.txt', owner: 'awa', group: 'awa' } } };
  const rLsLink = await run('ls -l l', linkFs);
  assert.equal(rLsLink.status, 'success');
  assert.match(rLsLink.stdout, /^lrwxrwxrwx 1 awa awa +5 12 nov\. 09:30 l -> a\.txt\n$/);
  const rLsBroken = await run('ls -l casse', linkFs);
  assert.equal(rLsBroken.status, 'success');
  assert.match(rLsBroken.stdout, /^lrwxrwxrwx 1 awa awa +10 12 nov\. 09:30 casse -> absent\.txt\n$/);

  // P1 #9 : mv vers un lien symbolique remplace le lien (ne touche pas sa cible)
  const rMvLink = await run('mv ro.txt l', linkFs);
  assert.equal(rMvLink.status, 'success');
  assert.equal(rMvLink.fsState['/home/awa/l'].type, 'file');
  assert.equal(rMvLink.fsState['/home/awa/a.txt'].content, 'abc\n');

  // P1 #12 + #13 : chmod sans classe respecte umask 022 sur - et = ; mode composé commençant par -
  const all666 = { fs: { ...FS, '/home/awa/m': f('m\n', '666', 'awa', 'awa') } };
  assert.equal(mode(await run('chmod -w m', all666), '/home/awa/m'), '466');
  assert.equal(mode(await run('chmod =r m', all666), '/home/awa/m'), '466');
  assert.equal(mode(await run('chmod -w,u+x a.txt'), '/home/awa/a.txt'), '544');
  assert.equal((await run('chmod -a a.txt')).exitCode, 2);

  // P1 #14 : chown no-op par non-root sur fichier dont le groupe est root
  const grpRoot = { fs: { ...FS, '/home/awa/g': f('g\n', '644', 'awa', 'root') } };
  assert.equal((await run('chown awa g', grpRoot)).status, 'success');

  // P1 #15 : touch sur fichier 444 possédé par l'utilisateur réussit
  assert.equal((await run('touch ro.txt')).status, 'success');

  // P1 #16 + #17 : rm -r sur dossier vide 555 réussit ; rm -f dans dossier 700 d'autrui échoue (EACCES)
  const emptyRo = { fs: { ...FS, '/home/awa/vide555': d('555', 'awa', 'awa') } };
  assert.equal((await run('rm -r vide555', emptyRo)).status, 'success');
  assert.equal((await run('rm -f /home/zoe/inexistant')).status, 'runtime_error');

  // P1 #19 : script se terminant par un commentaire/ligne vide conserve le code d'erreur
  const failScript = { fs: { ...FS, '/home/awa/bad.sh': f('#!/bin/bash\ncat inexistant\n# fin\n\n', '755', 'awa', 'awa') } };
  assert.equal((await run('./bad.sh', failScript)).exitCode, 1);
});

test('runner : mode stateOnly (état seul) tolère un affichage supplémentaire mais exige l\'état final', async () => {
  const { runTests } = require('../server/exercises/runner');
  const { runShellSim } = require('../server/services/execution/local-runner');
  const execAdapter = async (req) => {
    const r = await runShellSim(req.code, req.stdin, { machine: req.machine });
    return {
      ok: r.ok && r.data.exit_code === 0,
      status: r.data.exit_code === 0 ? 'success' : 'runtime_error',
      stdout: r.data.stdout,
      stderr: r.data.stderr,
      exitCode: r.data.exit_code,
      state: r.data.state
    };
  };
  const baseExercise = {
    id: 'test-state-only',
    language: 'shell-sim',
    machine: { user: 'awa', host: 'd', cwd: '/home/awa', fs: FS, allow: ALL, permissions: true },
    tests: [
      { label: 'Droits posés', stdin: '', expected: '', state: { expectFs: [{ path: '/home/awa/a.txt', mode: '640' }] } }
    ]
  };
  // Mode par défaut (console complète) : un ls en trop fait échouer.
  const fullMode = await runTests(baseExercise, 'ls\nchmod 640 a.txt', { execute: execAdapter });
  assert.equal(fullMode.passed, 0);
  // Mode état seul : le ls en trop est toléré tant que le mode est 640.
  const stateOnlyOk = await runTests({ ...baseExercise, stateOnly: true }, 'ls\nchmod 640 a.txt', { execute: execAdapter });
  assert.equal(stateOnlyOk.passed, 1);
  // Mode état seul : un mauvais état échoue toujours.
  const stateOnlyBad = await runTests({ ...baseExercise, stateOnly: true }, 'chmod 600 a.txt', { execute: execAdapter });
  assert.equal(stateOnlyBad.passed, 0);
  assert.match(stateOnlyBad.stop.userMessage, /état final attendu/);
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

'use strict';

/**
 * Vague 2 (b1-linux Ch.5) : comptes et groupes du terminal simulé (sudo, useradd, usermod, userdel, groupadd, groupdel, passwd, id, groups).
 * Les comptes sont les fichiers /etc/passwd et /etc/group de la machine, réécrits en mémoire : aucune E/S réelle, aucun mot de passe.
 * Pour chaque commande : cas nominal, messages d'erreur au format de bash et de shadow-utils (français), codes de sortie, absence de droits,
 * états limites (utilisateur déjà existant, groupe inexistant, option inconnue ou non prise en charge, groupe principal d'un compte).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const ShellSim = require('../assets/js/engines/shell-sim-engine');
const { checkState } = require('../server/exercises/state-check');

const dir = { type: 'dir' };
const text = (content) => ({ type: 'file', content });

const PASSWD = 'root:x:0:0:root:/root:/bin/bash\nawa:x:1000:1000:Awa Diop:/home/awa:/bin/bash\nzoe:x:1001:1001::/home/zoe:/bin/sh\n';
const GROUP = 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nzoe:x:1001:\nlabo:x:1002:zoe\n';
const FS = {
  '/': dir, '/etc': dir, '/home': dir, '/root': dir, '/tmp': dir,
  '/home/awa': dir, '/home/zoe': dir, '/home/zoe/notes.txt': text('a\n'),
  '/etc/passwd': text(PASSWD), '/etc/group': text(GROUP)
};
const ALL = ['pwd', 'ls', 'cd', 'cat', 'whoami', 'sudo', 'useradd', 'usermod', 'userdel', 'groupadd', 'groupdel', 'passwd', 'id', 'groups'];
const run = (script, extra) => ShellSim.execute(script, '', { fs: FS, allow: ALL, ...(extra || {}) });
const passwdOf = (r) => r.fsState['/etc/passwd'].content;
const groupOf = (r) => r.fsState['/etc/group'].content;

test('sudo : exécute UNE commande avec les droits d\'administrateur, sans mot de passe ; l\'utilisateur redevient ordinaire ensuite', async () => {
  const r = await run('whoami\nsudo whoami\nwhoami');
  assert.equal(r.stdout, 'awa\nroot\nawa\n');
  assert.equal(r.exitCode, 0);
  const none = await run('sudo');
  assert.match(none.stderr, /^sudo: aucune commande indiquée\nSaisissez « sudo --help »/);
  assert.equal(none.exitCode, 1);
  const opt = await run('sudo -i');
  assert.equal(opt.stderr, 'sudo: option non prise en charge dans ce cours : -i\n');
  assert.equal(opt.exitCode, 2);
  // L'inner commande reste soumise à la liste blanche, et son code de sortie est celui de sudo.
  const blocked = await run('sudo rm x', { allow: ['sudo'] });
  assert.match(blocked.stderr, /« rm » est une vraie commande Linux/);
  assert.equal(blocked.exitCode, 127);
  const failing = await run('sudo cat absent');
  assert.equal(failing.stderr, 'cat: absent: Aucun fichier ou dossier de ce type\n');
  assert.equal(failing.exitCode, 1);
});

test('sudo : option de machine « sudoers » ; un utilisateur absent de la liste est refusé', async () => {
  const refused = await run('sudo useradd bob', { sudoers: ['zoe'] });
  assert.equal(refused.stderr, 'sudo: awa n\'est pas dans le fichier sudoers. Cet incident sera signalé.\n');
  assert.equal(refused.exitCode, 1);
  assert.equal(passwdOf(refused), PASSWD);
  const accepted = await run('sudo useradd bob', { sudoers: ['awa'] });
  assert.equal(accepted.exitCode, 0);
  assert.match(passwdOf(accepted), /^bob:x:/m);
});

test('useradd : sans droits, refus propre et aucune modification ; avec sudo, ajoute la ligne de passwd et le groupe de même nom', async () => {
  const denied = await run('useradd bob');
  assert.equal(denied.stderr, 'useradd: Permission non accordée.\n');
  assert.equal(denied.exitCode, 1);
  assert.equal(passwdOf(denied), PASSWD);
  assert.equal(groupOf(denied), GROUP);
  const ok = await run('sudo useradd bob');
  assert.equal(ok.exitCode, 0);
  assert.equal(ok.stderr, '');
  assert.equal(passwdOf(ok), PASSWD + 'bob:x:1002:1003::/home/bob:/bin/sh\n');
  // UID = plus petit nombre >= 1000 supérieur à tous les autres (1001) ; le GID 1002 est pris par labo : le groupe de bob prend le suivant.
  assert.equal(groupOf(ok), GROUP + 'bob:x:1003:\n');
  assert.equal(ok.fsState['/home/bob'], undefined, 'sans -m, le dossier personnel n\'est pas créé');
});

test('useradd -m : crée le dossier personnel ; -s, -c, -d, -g, -G, -u ; options groupées et valeur collée', async () => {
  const r = await run('sudo useradd -m -s /bin/bash -c "Lea Roy" -G sudo,labo lea\nls /home\ncat /etc/passwd');
  assert.equal(r.exitCode, 0);
  assert.equal(r.fsState['/home/lea'].type, 'dir');
  assert.match(r.stdout, /^awa lea zoe\n/);
  assert.match(passwdOf(r), /\nlea:x:1002:1003:Lea Roy:\/home\/lea:\/bin\/bash\n$/);
  assert.match(groupOf(r), /^sudo:x:27:awa,lea$/m);
  assert.match(groupOf(r), /^labo:x:1002:zoe,lea$/m);
  const grouped = await run('sudo useradd -mG labo -s/bin/bash max');
  assert.equal(grouped.exitCode, 0);
  assert.equal(grouped.fsState['/home/max'].type, 'dir');
  assert.match(groupOf(grouped), /^labo:x:1002:zoe,max$/m);
  assert.match(passwdOf(grouped), /^max:x:1002:1003::\/home\/max:\/bin\/bash$/m);
  const primary = await run('sudo useradd -g labo -d /srv/ana -m ana');
  assert.equal(primary.exitCode, 0);
  assert.match(passwdOf(primary), /^ana:x:1002:1002::\/srv\/ana:\/bin\/sh$/m);
  assert.equal(primary.fsState['/srv/ana'].type, 'dir');
  assert.equal(groupOf(primary), GROUP, 'avec -g, aucun groupe n\'est créé');
  const numeric = await run('sudo useradd -u 1500 -g 1002 pierre');
  assert.match(passwdOf(numeric), /^pierre:x:1500:1002::\/home\/pierre:\/bin\/sh$/m);
});

test('useradd -m : dossier personnel déjà présent (avertissement, code 0) ; un fichier à sa place (code 12, rien n\'est écrit)', async () => {
  const warn = await run('sudo useradd -m -d /home/zoe2 ben\nsudo useradd -m -d /home/zoe sam');
  assert.equal(warn.exitCode, 0);
  assert.equal(warn.stderr, 'useradd: attention : le répertoire personnel « /home/zoe » existe déjà.\nuseradd: aucun fichier du répertoire skel n\'est copié.\n');
  assert.equal(warn.fsState['/home/zoe/notes.txt'].content, 'a\n', 'le contenu existant est préservé');
  const fileInTheWay = await run('sudo useradd -m -d /home/zoe/notes.txt tim');
  assert.equal(fileInTheWay.stderr, 'useradd: impossible de créer le répertoire « /home/zoe/notes.txt »\n');
  assert.equal(fileInTheWay.exitCode, 12);
  assert.equal(passwdOf(fileInTheWay), PASSWD);
});

test('useradd : utilisateur déjà existant, groupe inexistant, nom invalide, UID pris, option inconnue ou non prise en charge, opérandes', async () => {
  const exists = await run('sudo useradd zoe');
  assert.equal(exists.stderr, 'useradd: l\'utilisateur « zoe » existe déjà\n');
  assert.equal(exists.exitCode, 9);
  const noGroup = await run('sudo useradd -g fantome bob');
  assert.equal(noGroup.stderr, 'useradd: le groupe « fantome » n\'existe pas\n');
  assert.equal(noGroup.exitCode, 6);
  assert.equal(passwdOf(noGroup), PASSWD);
  const noSecondary = await run('sudo useradd -G labo,fantome bob');
  assert.equal(noSecondary.exitCode, 6);
  assert.equal(groupOf(noSecondary), GROUP, 'rien n\'est écrit quand un groupe secondaire manque');
  const badName = await run('sudo useradd Bob');
  assert.equal(badName.stderr, 'useradd: nom d\'utilisateur « Bob » incorrect\n');
  assert.equal(badName.exitCode, 3);
  const badShell = await run('sudo useradd -s bash bob');
  assert.equal(badShell.stderr, 'useradd: shell invalide « bash »\n');
  assert.equal(badShell.exitCode, 3);
  const badHome = await run('sudo useradd -d relatif bob');
  assert.equal(badHome.exitCode, 3);
  const usedUid = await run('sudo useradd -u 1001 bob');
  assert.equal(usedUid.stderr, 'useradd: UID « 1001 » existe déjà\n');
  assert.equal(usedUid.exitCode, 4);
  const badUid = await run('sudo useradd -u abc bob');
  assert.equal(badUid.exitCode, 3);
  const groupTaken = await run('sudo useradd labo');
  assert.match(groupTaken.stderr, /^useradd: le groupe « labo » existe déjà - si vous voulez ajouter cet utilisateur à ce groupe, utilisez -g\.\n$/);
  assert.equal(groupTaken.exitCode, 9);
  const unknown = await run('sudo useradd -z bob');
  assert.equal(unknown.stderr, 'useradd: option non prise en charge dans ce cours : -z\n');
  assert.equal(unknown.exitCode, 2);
  const longOpt = await run('sudo useradd --system bob');
  assert.equal(longOpt.stderr, 'useradd: option non prise en charge dans ce cours : --system\n');
  const noArg = await run('sudo useradd -s');
  assert.match(noArg.stderr, /^useradd: l'option requiert un argument -- « s »/);
  assert.equal(noArg.exitCode, 2);
  const none = await run('sudo useradd');
  assert.match(none.stderr, /^useradd: opérande manquant\n/);
  assert.equal(none.exitCode, 2);
  const two = await run('sudo useradd a b');
  assert.match(two.stderr, /^useradd: opérande superflue : b\n/);
  assert.equal(two.exitCode, 2);
});

test('useradd : machine sans /etc/passwd ou /etc/group, identifiants consécutifs, GID égal à l\'UID quand il est libre', async () => {
  const noFiles = await ShellSim.execute('sudo useradd bob', '', { fs: { '/': dir, '/home': dir, '/home/awa': dir }, allow: ALL });
  assert.equal(noFiles.stderr, 'useradd: impossible de verrouiller /etc/passwd ; veuillez réessayer plus tard.\n');
  assert.equal(noFiles.exitCode, 1);
  const fresh = await ShellSim.execute('sudo useradd a\nsudo useradd b\nsudo groupadd g\ncat /etc/passwd\ncat /etc/group', '', {
    fs: { '/': dir, '/etc': dir, '/home': dir, '/home/awa': dir, '/etc/passwd': text('root:x:0:0:root:/root:/bin/bash\nnobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin\n'), '/etc/group': text('root:x:0:\nnogroup:x:65534:\n') },
    allow: ALL
  });
  assert.equal(fresh.stdout, 'root:x:0:0:root:/root:/bin/bash\nnobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin\na:x:1000:1000::/home/a:/bin/sh\nb:x:1001:1001::/home/b:/bin/sh\n' +
    'root:x:0:\nnogroup:x:65534:\na:x:1000:\nb:x:1001:\ng:x:1002:\n');
});

test('usermod : -aG ajoute un groupe secondaire sans retirer les autres ; -G remplace ; -g change le groupe principal', async () => {
  const add = await run('sudo usermod -aG sudo,labo zoe\nid zoe');
  assert.equal(add.exitCode, 0);
  assert.match(groupOf(add), /^sudo:x:27:awa,zoe$/m);
  assert.match(groupOf(add), /^labo:x:1002:zoe$/m, 'déjà membre : pas de doublon');
  assert.equal(add.stdout, 'uid=1001(zoe) gid=1001(zoe) groupes=1001(zoe),27(sudo),1002(labo)\n');
  const replace = await run('sudo usermod -G sudo zoe');
  assert.match(groupOf(replace), /^labo:x:1002:$/m, 'sans -a, -G retire zoe de labo');
  assert.match(groupOf(replace), /^sudo:x:27:awa,zoe$/m);
  const primary = await run('sudo usermod -g labo zoe');
  assert.match(passwdOf(primary), /^zoe:x:1001:1002::\/home\/zoe:\/bin\/sh$/m);
  const shell = await run('sudo usermod -s /bin/bash -c "Zoe Lin" zoe');
  assert.match(passwdOf(shell), /^zoe:x:1001:1001:Zoe Lin:\/home\/zoe:\/bin\/bash$/m);
});

test('usermod -d et -m : change le dossier personnel et déplace son contenu ; sans -m, seule la ligne de passwd change', async () => {
  const moved = await run('sudo usermod -d /home/zoe2 -m zoe');
  assert.equal(moved.exitCode, 0);
  assert.match(passwdOf(moved), /^zoe:x:1001:1001::\/home\/zoe2:\/bin\/sh$/m);
  assert.equal(moved.fsState['/home/zoe2/notes.txt'].content, 'a\n');
  assert.equal(moved.fsState['/home/zoe'], undefined);
  const only = await run('sudo usermod -d /home/zoe2 zoe');
  assert.match(passwdOf(only), /\/home\/zoe2:/);
  assert.equal(only.fsState['/home/zoe/notes.txt'].content, 'a\n');
  assert.equal(only.fsState['/home/zoe2'], undefined);
  const taken = await run('sudo usermod -d /home/awa -m zoe');
  assert.equal(taken.stderr, 'usermod: le répertoire « /home/awa » existe déjà\n');
  assert.equal(taken.exitCode, 12);
  assert.equal(passwdOf(taken), PASSWD);
  const lonely = await run('sudo usermod -d /srv/neuf -m zoe\nsudo useradd -d /srv/x ben\nsudo usermod -d /srv/y -m ben');
  assert.equal(lonely.exitCode, 0, 'ancien dossier absent : rien à déplacer');
  assert.equal(lonely.fsState['/srv/y'], undefined);
});

test('usermod -l : renomme le compte (passwd et listes de membres) mais ni le dossier personnel ni le groupe principal', async () => {
  const r = await run('sudo usermod -l zoe2 zoe');
  assert.equal(r.exitCode, 0);
  assert.match(passwdOf(r), /^zoe2:x:1001:1001::\/home\/zoe:\/bin\/sh$/m);
  assert.match(groupOf(r), /^labo:x:1002:zoe2$/m);
  assert.match(groupOf(r), /^zoe:x:1001:$/m);
  const taken = await run('sudo usermod -l root zoe');
  assert.equal(taken.stderr, 'usermod: l\'utilisateur « root » existe déjà\n');
  assert.equal(taken.exitCode, 9);
  const busy = await run('sudo usermod -l awa2 awa');
  assert.equal(busy.stderr, 'usermod: l\'utilisateur « awa » est actuellement utilisé par un processus\n');
  assert.equal(busy.exitCode, 8);
  const busyHome = await run('sudo usermod -d /home/neuf -m awa');
  assert.equal(busyHome.exitCode, 8);
  const invalid = await run('sudo usermod -l Zoe zoe');
  assert.equal(invalid.exitCode, 3);
});

test('usermod : absence de droits, utilisateur ou groupe inexistant, option -a sans -G, -m sans -d, sans option, option non prise en charge', async () => {
  const denied = await run('usermod -aG labo awa');
  assert.equal(denied.stderr, 'usermod: Permission non accordée.\n');
  assert.equal(denied.exitCode, 1);
  assert.equal(groupOf(denied), GROUP);
  const ghost = await run('sudo usermod -aG labo fantome');
  assert.equal(ghost.stderr, 'usermod: l\'utilisateur « fantome » n\'existe pas\n');
  assert.equal(ghost.exitCode, 6);
  const noGroup = await run('sudo usermod -aG fantome zoe');
  assert.equal(noGroup.stderr, 'usermod: le groupe « fantome » n\'existe pas\n');
  assert.equal(noGroup.exitCode, 6);
  assert.equal(groupOf(noGroup), GROUP);
  const aOnly = await run('sudo usermod -a zoe');
  assert.match(aOnly.stderr, /^usermod: l'option -a ne peut être utilisée qu'avec -G\n/);
  assert.equal(aOnly.exitCode, 2);
  const mOnly = await run('sudo usermod -m zoe');
  assert.match(mOnly.stderr, /^usermod: l'option -m ne peut être utilisée qu'avec -d\n/);
  const nothing = await run('sudo usermod zoe');
  assert.match(nothing.stderr, /^usermod: aucune option indiquée\n/);
  assert.equal(nothing.exitCode, 2);
  const lock = await run('sudo usermod -L zoe');
  assert.equal(lock.stderr, 'usermod: option non prise en charge dans ce cours : -L\n');
  assert.equal(lock.exitCode, 2);
});

test('userdel : retire le compte, ses appartenances et son groupe principal orphelin ; -r retire aussi le dossier personnel', async () => {
  const keep = await run('sudo userdel zoe');
  assert.equal(keep.exitCode, 0);
  assert.equal(passwdOf(keep), 'root:x:0:0:root:/root:/bin/bash\nawa:x:1000:1000:Awa Diop:/home/awa:/bin/bash\n');
  assert.equal(groupOf(keep), 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nlabo:x:1002:\n');
  assert.equal(keep.fsState['/home/zoe/notes.txt'].content, 'a\n', 'sans -r, le dossier personnel reste');
  const withHome = await run('sudo userdel -r zoe');
  assert.equal(withHome.fsState['/home/zoe'], undefined);
  assert.equal(withHome.fsState['/home/zoe/notes.txt'], undefined);
  assert.deepEqual(checkState(withHome, { expectFs: [{ path: '/home/zoe', exists: false }, { path: '/home/awa', type: 'dir' }] }), { ok: true, failures: [] });
  // Un groupe principal commun à un autre compte reste en place.
  const shared = await run('sudo useradd -g zoe ben\nsudo userdel zoe');
  assert.match(groupOf(shared), /^zoe:x:1001:$/m);
});

test('userdel : absence de droits, utilisateur inexistant, compte de la session ouverte, option non prise en charge', async () => {
  const denied = await run('userdel zoe');
  assert.equal(denied.stderr, 'userdel: Permission non accordée.\n');
  assert.equal(passwdOf(denied), PASSWD);
  const ghost = await run('sudo userdel fantome');
  assert.equal(ghost.stderr, 'userdel: l\'utilisateur « fantome » n\'existe pas\n');
  assert.equal(ghost.exitCode, 6);
  const self = await run('sudo userdel -r awa');
  assert.equal(self.stderr, 'userdel: l\'utilisateur « awa » est actuellement utilisé par un processus\n');
  assert.equal(self.exitCode, 8);
  assert.equal(self.fsState['/home/awa'].type, 'dir');
  const force = await run('sudo userdel -f zoe');
  assert.equal(force.stderr, 'userdel: option non prise en charge dans ce cours : -f\n');
  assert.equal(force.exitCode, 2);
});

test('groupadd : GID suivant, -g, doublon, nom invalide, absence de droits ; groupdel : suppression, groupe principal refusé', async () => {
  const added = await run('sudo groupadd projet\nsudo groupadd -g 2000 autre\nsudo groupadd dernier\ncat /etc/group');
  assert.equal(added.exitCode, 0);
  assert.equal(groupOf(added), GROUP + 'projet:x:1003:\nautre:x:2000:\ndernier:x:2001:\n');
  const twice = await run('sudo groupadd labo');
  assert.equal(twice.stderr, 'groupadd: le groupe « labo » existe déjà\n');
  assert.equal(twice.exitCode, 9);
  const usedGid = await run('sudo groupadd -g 1000 neuf');
  assert.equal(usedGid.stderr, 'groupadd: GID « 1000 » existe déjà\n');
  assert.equal(usedGid.exitCode, 4);
  const bad = await run('sudo groupadd Mauvais');
  assert.equal(bad.stderr, 'groupadd: « Mauvais » n\'est pas un nom de groupe valide\n');
  assert.equal(bad.exitCode, 3);
  const denied = await run('groupadd projet');
  assert.equal(denied.stderr, 'groupadd: Permission non accordée.\n');
  assert.equal(groupOf(denied), GROUP);
  const opt = await run('sudo groupadd -r sys');
  assert.equal(opt.stderr, 'groupadd: option non prise en charge dans ce cours : -r\n');
  const del = await run('sudo groupdel labo');
  assert.equal(groupOf(del), 'root:x:0:\nsudo:x:27:awa\nawa:x:1000:\nzoe:x:1001:\n');
  const primary = await run('sudo groupdel zoe');
  assert.equal(primary.stderr, 'groupdel: impossible de supprimer le groupe primaire de l\'utilisateur « zoe »\n');
  assert.equal(primary.exitCode, 8);
  assert.equal(groupOf(primary), GROUP);
  const ghost = await run('sudo groupdel fantome');
  assert.equal(ghost.stderr, 'groupdel: le groupe « fantome » n\'existe pas\n');
  assert.equal(ghost.exitCode, 6);
  const noRights = await run('groupdel labo');
  assert.equal(noRights.stderr, 'groupdel: Permission non accordée.\n');
});

test('passwd : aucune saisie de mot de passe n\'est simulée ; refus pour un autre compte sans droits ; compte inexistant', async () => {
  const own = await run('passwd');
  assert.equal(own.stderr, 'passwd: Terminal simulé : la saisie d\'un mot de passe n\'est pas prise en charge (aucun mot de passe n\'est demandé ni enregistré)\n');
  assert.equal(own.exitCode, 2);
  assert.equal(passwdOf(own), PASSWD);
  const other = await run('passwd zoe');
  assert.equal(other.stderr, 'passwd: Vous ne pouvez pas voir ni modifier les informations de mot de passe de zoe.\n');
  assert.equal(other.exitCode, 1);
  const root = await run('sudo passwd zoe');
  assert.equal(root.exitCode, 2);
  assert.match(root.stderr, /Terminal simulé/);
  const ghost = await run('sudo passwd fantome');
  assert.equal(ghost.stderr, 'passwd: l\'utilisateur « fantome » n\'existe pas\n');
  assert.equal(ghost.exitCode, 1);
  const opt = await run('sudo passwd -l zoe');
  assert.equal(opt.stderr, 'passwd: option non prise en charge dans ce cours : -l\n');
});

test('id et groups : groupe principal puis groupes secondaires ; compte inexistant ; options refusées', async () => {
  const r = await run('id\nid zoe\ngroups\ngroups zoe awa\nsudo id');
  assert.equal(r.stdout, 'uid=1000(awa) gid=1000(awa) groupes=1000(awa),27(sudo)\n' + 'uid=1001(zoe) gid=1001(zoe) groupes=1001(zoe),1002(labo)\n' +
    'awa sudo\n' + 'zoe : zoe labo\nawa : awa sudo\n' + 'uid=0(root) gid=0(root) groupes=0(root)\n');
  const ghost = await run('id fantome\ngroups fantome');
  assert.equal(ghost.stderr, 'id: « fantome » : utilisateur inexistant\ngroups: « fantome » : utilisateur inexistant\n');
  assert.equal(ghost.exitCode, 1);
  const opt = await run('id -u');
  assert.equal(opt.stderr, 'id: option non prise en charge dans ce cours : -u\n');
  assert.equal(opt.exitCode, 2);
  const noFiles = await ShellSim.execute('id', '', { fs: { '/': dir, '/home': dir, '/home/awa': dir }, allow: ['id'] });
  assert.equal(noFiles.stderr, 'id: « awa » : utilisateur inexistant\n');
});

test('liste blanche : sans eux dans « allow », ces commandes restent de vraies commandes « non disponibles » (jamais « introuvables »)', async () => {
  for (const name of ['sudo', 'useradd', 'usermod', 'userdel', 'groupadd', 'groupdel', 'passwd', 'id', 'groups']) {
    const r = await run(name + ' x', { allow: ['ls'] });
    assert.match(r.stderr, /vraie commande Linux/, name);
    assert.equal(r.exitCode, 127, name);
    assert.equal(passwdOf(r), PASSWD, name);
  }
});

test('état : cat montre les comptes, les tests par état lisent /etc/passwd et /etc/group ; la machine d\'origine n\'est jamais modifiée', async () => {
  const r = await run('sudo useradd -m lea\nsudo groupadd labo2\nsudo usermod -aG labo2 lea\ncat /etc/group');
  assert.match(r.stdout, /lea:x:1003:\nlabo2:x:1004:lea\n$/);
  assert.deepEqual(checkState(r, { expectFs: [
    { path: '/etc/passwd', type: 'file', content: PASSWD + 'lea:x:1002:1003::/home/lea:/bin/sh\n' },
    { path: '/home/lea', type: 'dir' }
  ] }), { ok: true, failures: [] });
  assert.equal(FS['/etc/passwd'].content, PASSWD);
  // Deux séances indépendantes partent du même état initial.
  const again = await run('cat /etc/passwd');
  assert.equal(again.stdout, PASSWD);
});

test('session interactive : sudo, useradd et cat enchaînés, l\'élévation ne survit pas à la commande', () => {
  const session = ShellSim.createSession({ fs: FS, allow: ALL });
  assert.equal(session.exec('sudo useradd -m bob').exitCode, 0);
  assert.equal(session.exec('useradd carl').stderr, 'useradd: Permission non accordée.\n');
  assert.equal(session.exec('whoami').stdout, 'awa\n');
  assert.match(session.state().fs['/etc/passwd'].content, /^bob:x:1002:/m);
});

test('redirection : la sortie d\'une commande lancée avec sudo va dans le fichier de l\'utilisateur', async () => {
  const r = await run('sudo id zoe > /tmp/zoe.txt\ncat /tmp/zoe.txt', { redirect: true });
  assert.equal(r.stdout, 'uid=1001(zoe) gid=1001(zoe) groupes=1001(zoe),1002(labo)\n');
});

test('useradd -s : un shell contenant « : » ou un saut de ligne est refusé (shadow : shell invalide), /etc/passwd reste inchangé', async () => {
  // Revue indépendante Ch.5, R-02 : « -s /bin/sh:x » écrivait une ligne de 8 champs, invisible pour la recherche des comptes mais affichée par cat.
  const r = await run("sudo useradd -s '/bin/sh:x' ines");
  assert.equal(r.exitCode, 3);
  assert.match(r.stderr, /shell invalide/);
  assert.equal(passwdOf(r), PASSWD);
  const ok = await run('sudo useradd -m -s /bin/bash ines');
  assert.equal(ok.exitCode, 0);
  assert.match(passwdOf(ok), /ines:x:1002:1003::\/home\/ines:\/bin\/bash\n$/);
});

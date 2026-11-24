'use strict';

/**
 * Extensions déterministes du terminal simulé pour b3-linux (Gestion des utilisateurs - L3.pptx) :
 *   - getent passwd [login...]
 *   - chage en écriture (-M <jours>, -E <AAAA-MM-JJ|-1>)
 *   - passwd -l <user> (verrouillage « ! ») et passwd -e <user> (expiration immédiate lstchg=0)
 *   - usermod -e <AAAA-MM-JJ> <user>
 * Aucune E/S réelle, aucun mot de passe manipulé ; toute comparaison avec un vrai Debian/root reste NON VÉRIFIÉE.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const ShellSim = require('../assets/js/engines/shell-sim-engine');

const dir = { type: 'dir' };
const text = (content, mode) => ({ type: 'file', mode: mode || '644', content });

const PASSWD = [
  'root:x:0:0:root:/root:/bin/bash',
  'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin',
  'admin:x:1000:1000:Admin:/home/admin:/bin/bash',
  'nadia:x:1001:1001:Nadia Kossi:/home/nadia:/bin/bash'
].join('\n') + '\n';

const GROUP = [
  'root:x:0:',
  'www-data:x:33:',
  'sudo:x:27:admin',
  'admin:x:1000:',
  'nadia:x:1001:',
  'webdev:x:1500:nadia'
].join('\n') + '\n';

const SHADOW = [
  'root:*:19800:0:99999:7:::',
  'www-data:*:19800:0:99999:7:::',
  'admin:$y$demo$hashadmin:19800:0:99999:7:::',
  'nadia:$y$demo$hashnadia:19800:0:99999:7:::'
].join('\n') + '\n';

const BASE_FS = {
  '/': dir, '/etc': dir, '/home': dir, '/home/admin': dir, '/home/nadia': dir,
  '/etc/passwd': text(PASSWD),
  '/etc/group': text(GROUP),
  '/etc/shadow': text(SHADOW, '640')
};

const ALLOW = ['whoami', 'cat', 'id', 'groups', 'sudo', 'useradd', 'usermod', 'userdel', 'groupadd', 'groupdel', 'passwd', 'chage', 'getent'];
const run = (script, extra = {}) => ShellSim.execute(script, '', {
  user: 'admin', host: 'debian', cwd: '/home/admin', fs: BASE_FS, allow: ALLOW, ...extra
});

test('getent passwd : liste complète, filtrage par login/UID, inconnu exit 2, autre base refusée', async () => {
  const all = await run('getent passwd');
  assert.equal(all.exitCode, 0);
  assert.equal(all.stdout, PASSWD);

  const one = await run('getent passwd nadia');
  assert.equal(one.exitCode, 0);
  assert.equal(one.stdout, 'nadia:x:1001:1001:Nadia Kossi:/home/nadia:/bin/bash\n');

  const missing = await run('getent passwd fantome');
  assert.equal(missing.exitCode, 2);
  assert.equal(missing.stdout, '');

  const badDb = await run('getent hosts');
  assert.equal(badDb.exitCode, 2);
  assert.match(badDb.stderr, /non prise en charge/);
});

test('chage en écriture : -M fixe la durée maximale, -E fixe l’expiration dans /etc/shadow, exige sudo et refuse -l', async () => {
  const denied = await run('chage -M 90 nadia');
  assert.equal(denied.exitCode, 1);
  assert.match(denied.stderr, /Permission non accordée/);

  const ok = await run('sudo chage -M 90 nadia');
  assert.equal(ok.exitCode, 0);
  assert.match(ok.fsState['/etc/shadow'].content, /^nadia:\$y\$demo\$hashnadia:19800:0:90:7:::$/m);

  const exp = await run('sudo chage -E 2026-06-30 nadia');
  assert.equal(exp.exitCode, 0);
  const expectedDays = Math.floor(Date.UTC(2026, 5, 30) / 86400000);
  assert.match(exp.fsState['/etc/shadow'].content, new RegExp(`^nadia:[^:]+:19800:0:99999:7::${expectedDays}:$`, 'm'));

  const readOnlyRefused = await run('sudo chage -l nadia');
  assert.equal(readOnlyRefused.exitCode, 2);
  assert.match(readOnlyRefused.stderr, /non prise en charge/);
});

test('passwd -l et passwd -e modifient /etc/shadow ; passwd sans option continue de refuser la saisie', async () => {
  const locked = await run('sudo passwd -l nadia');
  assert.equal(locked.exitCode, 0);
  assert.match(locked.fsState['/etc/shadow'].content, /^nadia:!\$y\$demo\$hashnadia:19800:0:99999:7:::$/m);

  const expired = await run('sudo passwd -e nadia');
  assert.equal(expired.exitCode, 0);
  assert.match(expired.fsState['/etc/shadow'].content, /^nadia:\$y\$demo\$hashnadia:0:0:99999:7:::$/m);

  const denied = await run('passwd -l nadia');
  assert.equal(denied.exitCode, 1);

  const interactive = await run('sudo passwd nadia');
  assert.equal(interactive.exitCode, 2);
  assert.match(interactive.stderr, /saisie d'un mot de passe n'est pas prise en charge/);
});

test('usermod -e met à jour l’expiration du compte dans /etc/shadow et useradd/userdel synchronisent /etc/shadow', async () => {
  const r = await run('sudo useradd -m -s /bin/bash -c "Komi Mensah" komi\nsudo usermod -e 2026-12-31 komi');
  assert.equal(r.exitCode, 0);
  const expectedDays = Math.floor(Date.UTC(2026, 11, 31) / 86400000);
  assert.match(r.fsState['/etc/shadow'].content, new RegExp(`^komi:!:19800:0:99999:7::${expectedDays}:$`, 'm'));

  const del = await run('sudo userdel nadia');
  assert.equal(del.exitCode, 0);
  assert.doesNotMatch(del.fsState['/etc/shadow'].content, /^nadia:/m);
});

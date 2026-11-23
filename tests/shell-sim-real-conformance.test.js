'use strict';

/**
 * Conformité du terminal simulé (shell-sim) au vrai shell GNU/Linux (/bin/bash, LANG=C).
 * Exécute les commandes non-root enseignées dans b1-linux Ch.1-6 dans un dossier temporaire
 * et compare l'état final (arborescence, modes, liens, contenu), le succès/échec et la sortie.
 * Les commandes root (useradd, usermod, userdel, groupadd, groupdel, chown, chgrp, sudo)
 * nécessitent un conteneur Debian root et ne sont pas exécutées ici.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const ShellSim = require('../assets/js/engines/shell-sim-engine');

const HAS_BASH = process.platform === 'linux' && fs.existsSync('/bin/bash');
const ALL_ALLOW = [
  'whoami', 'pwd', 'echo', 'uname', 'ls', 'cd',
  'mkdir', 'touch', 'cp', 'mv', 'rm', 'cat', 'ln', 'find',
  'chmod', 'bash', 'exec'
];

function createRealTree(root, spec) {
  const dirs = Object.keys(spec).filter(p => spec[p].type === 'dir').sort((a, b) => a.length - b.length);
  for (const d of dirs) fs.mkdirSync(path.join(root, d.replace(/^\//, '')), { recursive: true });
  const files = Object.keys(spec).filter(p => spec[p].type === 'file').sort();
  for (const f of files) fs.writeFileSync(path.join(root, f.replace(/^\//, '')), spec[f].content || '', 'utf8');
  const links = Object.keys(spec).filter(p => spec[p].type === 'link').sort();
  for (const l of links) {
    const target = spec[l].linkTo.startsWith('/') ? path.join(root, spec[l].linkTo.replace(/^\//, '')) : spec[l].linkTo;
    fs.symlinkSync(target, path.join(root, l.replace(/^\//, '')));
  }
  for (const f of files) if (spec[f].mode) fs.chmodSync(path.join(root, f.replace(/^\//, '')), parseInt(spec[f].mode, 8));
  for (const d of dirs.slice().reverse()) if (spec[d].mode) fs.chmodSync(path.join(root, d.replace(/^\//, '')), parseInt(spec[d].mode, 8));
}

function cleanTree(root) {
  (function fix(p) {
    let st;
    try { st = fs.lstatSync(p); } catch { return; }
    if (st.isDirectory()) {
      try { fs.chmodSync(p, 0o700); } catch {}
      for (const name of fs.readdirSync(p)) fix(path.join(p, name));
    }
  })(root);
  fs.rmSync(root, { recursive: true, force: true });
}

function snapshotReal(root, base) {
  const out = {};
  (function walk(dir, rel) {
    let entries;
    try { entries = fs.readdirSync(dir); } catch { return; }
    for (const name of entries.sort()) {
      const full = path.join(dir, name);
      const r = rel === '/' ? '/' + name : rel + '/' + name;
      const st = fs.lstatSync(full);
      if (st.isSymbolicLink()) out[r] = { type: 'link', linkTo: fs.readlinkSync(full).replace(root, '') };
      else if (st.isDirectory()) {
        out[r] = { type: 'dir', mode: (st.mode & 0o777).toString(8).padStart(3, '0') };
        walk(full, r);
      } else {
        let content = '<unreadable>';
        try { content = fs.readFileSync(full, 'utf8'); } catch {}
        out[r] = { type: 'file', mode: (st.mode & 0o777).toString(8).padStart(3, '0'), content };
      }
    }
  })(path.join(root, base.replace(/^\//, '')), base);
  return out;
}

function snapshotSim(simFs, base) {
  const out = {};
  for (const [k, v] of Object.entries(simFs)) {
    if (!k.startsWith(base + '/')) continue;
    if (v.type === 'link') out[k] = { type: 'link', linkTo: v.linkTo };
    else if (v.type === 'dir') out[k] = { type: 'dir', mode: v.mode };
    else out[k] = { type: 'file', mode: v.mode, content: v.content };
  }
  return out;
}

async function checkConform(cmd, fsSpec, opts = {}) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'revi-shell-conf-'));
  const baseFs = {
    '/': { type: 'dir', mode: '755', owner: 'root', group: 'root' },
    '/home': { type: 'dir', mode: '755', owner: 'root', group: 'root' },
    '/home/awa': { type: 'dir', mode: '755', owner: 'awa', group: 'awa' },
    ...fsSpec
  };
  try {
    createRealTree(tmp, baseFs);
    const realCmd = cmd.replace(/\/home\/awa/g, path.join(tmp, 'home/awa'));
    let realOut = '', realCode = 0;
    try {
      realOut = execFileSync('/bin/bash', ['-c', realCmd], {
        cwd: path.join(tmp, 'home/awa'),
        env: { PATH: process.env.PATH, LANG: 'C', LC_ALL: 'C', HOME: path.join(tmp, 'home/awa') },
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe']
      });
    } catch (e) {
      realOut = e.stdout || '';
      realCode = typeof e.status === 'number' ? e.status : 1;
    }
    const sim = await ShellSim.execute(cmd, '', {
      user: 'awa', host: 'debian', cwd: '/home/awa', fs: baseFs,
      allow: ALL_ALLOW, tilde: true, redirect: true, permissions: true
    });
    if (opts.checkExit !== false) {
      assert.equal(sim.exitCode === 0, realCode === 0, `${cmd} : statut real=${realCode} vs sim=${sim.exitCode} (sim.stderr=${sim.stderr})`);
    }
    if (opts.compareStdout !== false) {
      const norm = (s) => {
        const cleaned = s.replaceAll(tmp, '').replace(/\n+$/, '');
        if (opts.sortLines) return cleaned.split('\n').sort().join('\n');
        if (opts.wsNorm) return cleaned.split(/\s+/).filter(Boolean).join(' ');
        return cleaned;
      };
      assert.equal(norm(sim.stdout || ''), norm(realOut), `${cmd} : sortie différente`);
    }
    if (opts.checkFs) {
      const rSnap = snapshotReal(tmp, '/home/awa');
      const sSnap = snapshotSim(sim.fsState, '/home/awa');
      assert.deepEqual(Object.keys(sSnap).sort(), Object.keys(rSnap).sort(), `${cmd} : entrées FS différentes`);
      for (const k of Object.keys(rSnap)) {
        assert.equal(sSnap[k].type, rSnap[k].type, `${cmd} ${k} type`);
        if (rSnap[k].mode !== undefined) assert.equal(sSnap[k].mode, rSnap[k].mode, `${cmd} ${k} mode`);
        if (rSnap[k].linkTo !== undefined) assert.equal(sSnap[k].linkTo, rSnap[k].linkTo, `${cmd} ${k} linkTo`);
        if (rSnap[k].content !== undefined && rSnap[k].content !== '<unreadable>') {
          assert.equal(sSnap[k].content, rSnap[k].content, `${cmd} ${k} content`);
        }
      }
    }
  } finally {
    cleanTree(tmp);
  }
}

test('conformité shell-sim vs vrai /bin/bash (LANG=C) sur commandes non-root de b1-linux Ch.1-6', { skip: !HAS_BASH }, async () => {
  const f = (content, mode = '644') => ({ type: 'file', mode, owner: 'awa', group: 'awa', content });
  const d = (mode = '755') => ({ type: 'dir', mode, owner: 'awa', group: 'awa' });
  const l = (linkTo) => ({ type: 'link', linkTo, owner: 'awa', group: 'awa' });
  const base = {
    '/home/awa/notes.txt': f('ligne 1\nligne 2\n'),
    '/home/awa/.bashrc': f('# bashrc\n'),
    '/home/awa/cours': d(),
    '/home/awa/cours/plan.txt': f('chapitre 1\n'),
    '/home/awa/vide': d(),
    '/home/awa/ro.txt': f('lecture\n', '444'),
    '/home/awa/secret.txt': f('secret\n', '000'),
    '/home/awa/rodir': d('555'),
    '/home/awa/rodir/fixe.txt': f('fixe\n'),
    '/home/awa/lien': l('cours/plan.txt'),
    '/home/awa/casse': l('absent.txt'),
    '/home/awa/s.sh': f('#!/bin/bash\necho OK\n', '644')
  };

  await checkConform('echo Bonjour Linux', base);
  await checkConform('pwd', base);
  await checkConform('ls', base, { wsNorm: true });
  await checkConform('ls -a', base, { wsNorm: true });
  await checkConform('cd cours\npwd\ncd ..\npwd\ncd\npwd', base);
  await checkConform('mkdir tp\ntouch tp/a.txt', base, { checkFs: true });
  await checkConform('touch ro.txt', base, { checkFs: true });
  await checkConform('cp notes.txt copie.txt', base, { checkFs: true });
  await checkConform('cp -r cours vide', base, { checkFs: true });
  await checkConform('cp notes.txt rodir/fixe.txt', base, { checkFs: true });
  await checkConform('mv notes.txt notes2.txt', base, { checkFs: true });
  await checkConform('mv ro.txt lien', base, { checkFs: true });
  await checkConform('rm -f ro.txt secret.txt absent.txt', base, { checkFs: true });
  await checkConform('rm rodir/fixe.txt', base, { compareStdout: false });
  await checkConform('rm -r cours', base, { checkFs: true });
  await checkConform('cat notes.txt cours/plan.txt', base);
  await checkConform('cat secret.txt', base, { compareStdout: false });
  await checkConform('echo un > out.txt\necho deux >> out.txt\ncat out.txt', base, { checkFs: true });
  await checkConform('echo x > ro.txt', base, { compareStdout: false });
  await checkConform('ln -s cours/plan.txt raccourci\ncat raccourci', base, { checkFs: true });
  await checkConform('find -type f -name "*.txt"', base, { sortLines: true });
  await checkConform('chmod 640 notes.txt', base, { checkFs: true });
  await checkConform('chmod u=rw,g=r,o= notes.txt', base, { checkFs: true });
  await checkConform('chmod a-w notes.txt', base, { checkFs: true });
  await checkConform('chmod +x notes.txt', base, { checkFs: true });
  // GNU coreutils 9.x applique 466 sous umask 022 mais émet un avertissement (exit 1) : on vérifie l'identité du mode résultant.
  await checkConform('chmod 666 notes.txt\nchmod -w notes.txt', base, { checkFs: true, checkExit: false });
  await checkConform('chmod -R 700 cours', base, { checkFs: true });
  await checkConform('./s.sh', base, { compareStdout: false });
  await checkConform('bash s.sh', base);
  await checkConform('chmod u+x s.sh\n./s.sh', base, { checkFs: true });
  await checkConform('ls -l lien', base, { compareStdout: false });
  await checkConform('ls -l casse', base, { compareStdout: false });
});

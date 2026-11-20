'use strict';

/**
 * W0.6 — acceptation Vague 0 : les 3 exercices terminal du Ch.1 pilote (lx-c1-e3, e4, e7) sont réussis avec
 * leur solution PAR LE MOTEUR (échelon local : worker serveur), via le test par état ; une commande hors liste
 * est refusée avec un message d'aide ; deux exécutions identiques donnent un résultat strictement identique.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const ShellSim = require('../assets/js/engines/shell-sim-engine');
const localRunner = require('../server/services/execution/local-runner');
const { checkState } = require('../server/exercises/state-check');

const PILOT = [
  { id: 'lx-c1-e3', solution: 'whoami\npwd', spec: { expectStdout: 'awa\n/home/awa', expectCwd: '/home/awa', expectCmds: ['whoami', 'pwd'] } },
  { id: 'lx-c1-e4', solution: 'echo Bonjour Linux', spec: { expectStdout: 'Bonjour Linux', expectCmds: ['echo Bonjour Linux'] } },
  { id: 'lx-c1-e7', solution: 'whoami\npwd\nuname -r\nls',
    spec: { expectStdout: 'awa\n/home/awa\n6.1.0-18-amd64\ncours notes.txt photos', expectCmds: ['whoami', 'pwd', 'uname -r', 'ls'],
      expectFs: [{ path: '/home/awa', exists: true, type: 'dir' }, { path: '/home/awa/notes.txt', type: 'file' }] } }
];

for (const ex of PILOT) {
  test(ex.id + ' : la solution réussit par le moteur (test par état)', async () => {
    const result = await ShellSim.execute(ex.solution, '', {});
    assert.equal(result.status, 'success');
    const verdict = checkState(result, ex.spec);
    assert.deepEqual(verdict, { ok: true, failures: [] });
  });

  test(ex.id + ' : la même solution passe par le worker serveur (/api/execute, language shell-sim)', async () => {
    const out = await localRunner.run({ language: 'shell-sim', code: ex.solution, stdin: '' });
    assert.equal(out.ok, true);
    assert.equal(checkState({ stdout: out.data.stdout }, { expectStdout: ex.spec.expectStdout }).ok, true);
  });
}

test('le test par état échoue quand il le doit (fiche de e7 : on ne répond pas de mémoire)', async () => {
  const lazy = await ShellSim.execute('ls', '', {});
  assert.equal(checkState(lazy, PILOT[2].spec).ok, false);
  const verdict = checkState(lazy, PILOT[2].spec);
  assert.ok(verdict.failures.includes('stdout'));
  assert.ok(verdict.failures.some((f) => f.startsWith('cmd:')));
  assert.equal(checkState(lazy, { expectFs: [{ path: '/home/awa/x', exists: true }] }).ok, false);
  assert.equal(checkState(lazy, { expectFs: [{ path: '/home/awa/notes.txt', exists: false }] }).ok, false);
});

test('commande hors liste : refusée avec message d\'aide, jamais devinée', async () => {
  const r = await ShellSim.execute('lss', '', {});
  assert.equal(r.exitCode, 127);
  assert.match(r.stderr, /commande introuvable/);
  assert.match(r.stderr, /Aide : /);
  assert.equal(r.stdout, '');
});

test('déterminisme : deux exécutions identiques, résultat strictement identique', async () => {
  const strip = (r) => JSON.parse(JSON.stringify(Object.assign({}, r, { executionTime: 0 })));
  const a = strip(await ShellSim.execute(PILOT[2].solution, '', {}));
  const b = strip(await ShellSim.execute(PILOT[2].solution, '', {}));
  assert.deepStrictEqual(a, b);
});

test('allow est calculé depuis le registre : seules les commandes du chapitre sont acceptées', async () => {
  const { loadRegistry } = require('../scripts/lib/notions-registry');
  const reg = loadRegistry('b1-linux');
  const allow = reg.notions.filter((n) => n.kind === 'command' && n.chapter <= 1).flatMap((n) => n.match).sort();
  assert.deepEqual(allow, ['echo', 'ls', 'pwd', 'uname', 'whoami']);
  const r = await ShellSim.execute('whoami\ncd /tmp', '', { allow });
  assert.equal(r.exitCode, 127);
});

test('R-01 : variantes d\'espacement et guillemets acceptées par le test par état (e4)', async () => {
  for (const line of ['echo  Bonjour Linux', 'echo "Bonjour Linux"', 'echo Bonjour    Linux']) {
    const r = await ShellSim.execute(line, '', {});
    assert.equal(checkState(r, PILOT[1].spec).ok, true, line);
  }
  const wrong = await ShellSim.execute('echo Bonjour', '', {});
  assert.equal(checkState(wrong, PILOT[1].spec).ok, false);
});

test('R-02 : le worker serveur renvoie l\'état final exploitable par checkState (jamais exposé au client)', async () => {
  const out = await localRunner.run({ language: 'shell-sim', code: PILOT[2].solution, stdin: '' });
  assert.ok(out.data.state && Array.isArray(out.data.state.cmdLog));
  const verdict = checkState({ stdout: out.data.stdout, cwd: out.data.state.cwd, cmdLog: out.data.state.cmdLog, fsState: out.data.state.fsState }, PILOT[2].spec);
  assert.deepEqual(verdict, { ok: true, failures: [] });
  const exec = require('../server/services/execution');
  // Vague 1 : la réponse normalisée porte l'état (interne, pour runner.js) ; c'est la route qui le retire
  // (voir le test HTTP « /api/execute ne renvoie jamais l'état interne »).
  const normalized = exec.normalizeResponse(out, 'local');
  assert.ok(normalized.state && Array.isArray(normalized.state.cmdLog));
  assert.equal(exec.normalizeResponse(out, 'piston').state, undefined, 'seul le fournisseur local transmet un état');
});

test('R-03 : shell-sim n\'apparaît pas dans la liste des langages d\'atelier mais reste exécutable', () => {
  const languages = require('../server/services/execution/languages');
  assert.equal(languages.listLanguages().some((l) => l.id === 'shell-sim'), false);
  assert.equal(languages.matchDeclared(['python', 'shell-sim']).languages.some((l) => l.id === 'shell-sim'), false);
  assert.ok(languages.getLanguage('shell-sim'));
});

// Revue W0.1 R-06 : une spec vide, mal orthographiée ou mal formée ne doit jamais « réussir ».
test('checkState refuse une spec vide, inconnue ou mal formée', () => {
  const { checkState } = require('../server/exercises/state-check');
  const res = { stdout: 'a', cwd: '/home/awa', cmdLog: ['pwd'], fsState: {} };
  assert.equal(checkState(res, {}).ok, false);
  assert.equal(checkState(res, null).ok, false);
  assert.equal(checkState(res, { expectStdoutt: 'a' }).ok, false);
  assert.equal(checkState(res, { expectStdout: 'a', extra: 1 }).ok, false);
  assert.equal(checkState(res, { expectFs: [{ exists: true }] }).ok, false, 'path manquant');
  assert.equal(checkState(res, { expectCmds: 'pwd' }).ok, false);
  assert.equal(checkState(res, { expectStdout: 'a' }).ok, true);
});

// Vague 1 : shell-sim branché sur runner.runTests (tests « par état »).
test('runTests : un test par état exige les commandes tapées, pas seulement la bonne sortie', async () => {
  const { runTests } = require('../server/exercises/runner');
  const execution = require('../server/services/execution');
  const exercise = {
    id: 'fixture-shellsim', language: 'shell-sim', examples: [],
    tests: [{ label: 'identité', stdin: '', expected: 'awa',
      state: { expectCmds: ['whoami'] } }]
  };
  const deps = { execute: (payload) => execution.execute(payload) };
  const good = await runTests(exercise, 'whoami\n', deps);
  assert.equal(good.passed, 1, JSON.stringify(good));
  // Même sortie « awa » obtenue sans taper whoami : refusé, avec un message qui n'expose pas la spec.
  const memory = await runTests(exercise, 'echo awa\n', deps);
  assert.equal(memory.passed, 0);
  assert.equal(memory.stop.reason, 'wrong_output');
  assert.match(memory.stop.userMessage, /de mémoire/);
  assert.doesNotMatch(JSON.stringify(memory.stop), /expectCmds/);
});

test('/api/execute ne renvoie jamais l\'état interne d\'un moteur à état (réponse HTTP réelle)', async () => {
  const jwt = require('jsonwebtoken');
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-shell-sim';
  const db = require('../server/db');
  const { buildApp } = require('../server/app');
  const app = buildApp({ logger: false });
  const origSession = db.getSessionByJti;
  const origUser = db.getUserById;
  db.getSessionByJti = async () => ({ jti: 'jti-ss', user_id: 91, is_valid: true });
  db.getUserById = async () => ({ id: 91, is_active: true, level: 'b3', subscription_status: 'active' });
  const cookies = { auth_token: jwt.sign({ userId: 91, jti: 'jti-ss' }, process.env.JWT_SECRET) };
  try {
    const res = await app.inject({ method: 'POST', url: '/api/execute', cookies, payload: { language: 'shell-sim', code: 'whoami\n', stdin: '' } });
    assert.equal(res.statusCode, 200, res.body);
    const body = res.json();
    assert.equal(body.stdout.trim(), 'awa');
    assert.equal(Object.prototype.hasOwnProperty.call(body, 'state'), false);
    assert.equal(res.body.includes('fsState'), false);
    assert.equal(res.body.includes('cmdLog'), false);
  } finally {
    db.getSessionByJti = origSession;
    db.getUserById = origUser;
    await app.close();
  }
});

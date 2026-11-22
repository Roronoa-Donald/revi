'use strict';

/**
 * Terminal simulé : machine paramétrable par exercice (utilisateur, hôte, noyau, fichiers) et refus de « ~ » tant qu'il n'est pas
 * enseigné (décisions du propriétaire, pilote Vague 1). Machines synthétiques uniquement.
 */
const test = require('node:test');
const assert = require('node:assert/strict');

const ShellSim = require('../assets/js/engines/shell-sim-engine');
const catalogue = require('../server/exercises');
const execution = require('../server/services/execution');
const { runTests } = require('../server/exercises/runner');
const { buildApp } = require('../server/app');

const TOM_FS = {
  '/': { type: 'dir' }, '/home': { type: 'dir' }, '/home/tom': { type: 'dir' },
  '/home/tom/docs': { type: 'dir' }, '/home/tom/film.avi': { type: 'file', content: '' }
};

test('tilde : refusé par défaut (jamais « ~ » affiché à la place du dossier), développé quand le cours l\'a enseigné', async () => {
  const refused = await ShellSim.execute('echo ~', '');
  assert.notEqual(refused.status, 'success');
  assert.equal(refused.stdout, '');
  assert.match(refused.stderr, /syntaxe non prise en charge dans ce cours : ~/);
  assert.notEqual((await ShellSim.execute('ls ~', '')).status, 'success');

  const taught = { tilde: true };
  assert.equal((await ShellSim.execute('echo ~', '', taught)).stdout, '/home/awa\n');
  assert.equal((await ShellSim.execute('echo ~/cours', '', taught)).stdout, '/home/awa/cours\n');
  assert.equal((await ShellSim.execute('ls ~', '', taught)).stdout, 'cours notes.txt photos\n');
  assert.notEqual((await ShellSim.execute('echo ~awa', '', taught)).status, 'success', '~utilisateur n\'est pas simulé');

  // Comme dans un vrai shell : un tilde protégé ou au milieu d'un mot est littéral, dans les deux cas.
  for (const options of [{}, taught]) {
    assert.equal((await ShellSim.execute('echo "~"', '', options)).stdout, '~\n');
    assert.equal((await ShellSim.execute('echo a~b', '', options)).stdout, 'a~b\n');
  }
});

test('machine : utilisateur, hôte, noyau et fichiers viennent de l\'option ; valeurs invalides refusées', async () => {
  const tom = await ShellSim.execute('whoami\npwd\nuname -r\nls', '', { user: 'tom', host: 'lab', kernel: '5.10.0-9-amd64', fs: TOM_FS });
  assert.equal(tom.stdout, 'tom\n/home/tom\n5.10.0-9-amd64\ndocs film.avi\n');
  for (const bad of [{ user: 'Tom X' }, { user: '../x' }, { host: 'a b' }]) {
    const result = await ShellSim.execute('pwd', '', bad);
    assert.equal(result.status, 'unsupported', JSON.stringify(bad));
  }
  const huge = {};
  for (let i = 0; i < 400; i++) huge['/f' + i] = { type: 'file' };
  assert.equal((await ShellSim.execute('pwd', '', { fs: huge })).status, 'unsupported', 'machine plafonnée');
});

test('catalogue : machine validée (champs, noms, dossier parent, dossier de départ) et réservée au terminal simulé', () => {
  assert.deepEqual(catalogue.machineProblems({ user: 'tom', cwd: '/home/tom', fs: TOM_FS }, 'x'), []);
  assert.ok(catalogue.machineProblems({ user: 'Tom X' }, 'x').length >= 1);
  assert.ok(catalogue.machineProblems({ foo: 1 }, 'x').length >= 1, 'champ inconnu');
  assert.ok(catalogue.machineProblems({ fs: { '/a/b': { type: 'file' } } }, 'x').length >= 1, 'parent absent');
  assert.ok(catalogue.machineProblems({ fs: { '/': { type: 'dir' } }, cwd: '/nulle-part' }, 'x').length >= 1, 'dossier de départ absent');
  assert.deepEqual(catalogue.validateCatalogue(), [], 'le catalogue réel reste valide');
});

test('runner : la machine d\'un test prime sur celle de l\'exercice, qui prime sur la machine par défaut', async () => {
  const exercise = {
    id: 'zz-machine-1', language: 'shell-sim', course: 'b1-linux', chapter: 1,
    machine: { user: 'tom', host: 'lab', fs: TOM_FS },
    tests: [
      { label: 'machine de l\'exercice', stdin: '', expected: 'tom\n/home/tom\ndocs film.avi' },
      { label: 'machine du test', stdin: '', expected: 'bob', machine: { user: 'bob', host: 'lab' } }
    ]
  };
  const deps = { execute: payload => execution.execute(payload) };
  // Même code sur deux machines : le test 1 (machine de l'exercice) passe, le test 2 (machine bob) change la sortie de whoami.
  const mixed = await runTests(exercise, 'whoami\npwd\nls', deps);
  assert.equal(mixed.passed, 1, JSON.stringify(mixed.stop));
  assert.equal(mixed.stop.testIndex, 1);
  const bobOnly = await runTests(Object.assign({}, exercise, { tests: [exercise.tests[1]] }), 'whoami', deps);
  assert.equal(bobOnly.passed, 1);

  // Sans machine déclarée : la machine par défaut (awa).
  const plain = await runTests({ id: 'zz-machine-2', language: 'shell-sim', tests: [{ label: 'défaut', stdin: '', expected: 'awa' }] }, 'whoami', deps);
  assert.equal(plain.passed, 1);
});

test('sécurité : une requête authentifiée ne peut PAS choisir la machine (POST /api/execute ignore `machine` et options.fs/user)', async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-shell-sim-machine';
  const jwt = require('jsonwebtoken');
  const db = require('../server/db');
  const origSession = db.getSessionByJti;
  const origUser = db.getUserById;
  db.clearMemoryStoresForTest();
  db.getSessionByJti = async () => ({ jti: 'jti-machine', user_id: 902, is_valid: true });
  db.getUserById = async () => ({ id: 902, is_active: true, level: 'b3', subscription_status: 'active' });
  const app = buildApp({ logger: false });
  const cookies = { auth_token: jwt.sign({ userId: 902, jti: 'jti-machine' }, process.env.JWT_SECRET) };
  try {
    const response = await app.inject({
      method: 'POST', url: '/api/execute', cookies,
      payload: { language: 'shell-sim', code: 'whoami\npwd', machine: { user: 'mallory', host: 'evil' }, options: { user: 'mallory', fs: { '/': { type: 'dir' } } } }
    });
    assert.equal(response.statusCode, 200, response.body);
    const body = response.json();
    assert.equal(body.stdout, 'awa\n/home/awa\n', 'la machine de la requête a été utilisée');
    assert.ok(!JSON.stringify(body).includes('mallory'));
  } finally {
    db.getSessionByJti = origSession;
    db.getUserById = origUser;
    await app.close();
    db.clearMemoryStoresForTest();
  }
});

test('tilde (relecture) : « ~ » suivi de ; & | est développé comme dans un vrai shell', async () => {
  const options = { tilde: true };
  assert.equal((await ShellSim.execute('ls ~;pwd', '', options)).stdout, 'cours notes.txt photos\n/home/awa\n');
  assert.equal((await ShellSim.execute('ls ~ && pwd', '', options)).stdout, 'cours notes.txt photos\n/home/awa\n');
  assert.equal((await ShellSim.execute('ls ~/', '', options)).status, 'success');
});

test('catalogue (relecture) : une machine dont le dossier personnel ou le dossier de départ manque est refusée AVANT l\'exécution', async () => {
  const fsSansHome = { '/': { type: 'dir' }, '/data': { type: 'dir' } };
  assert.ok(catalogue.machineProblems({ user: 'tom', fs: fsSansHome }, 'x').length >= 1, 'pas de /home/tom');
  assert.ok(catalogue.machineProblems({ cwd: '/x' }, 'x').length >= 1, 'cwd sans fichiers');
  assert.deepEqual(catalogue.machineProblems({ user: 'tom', cwd: '/data', fs: fsSansHome }, 'x'), []);
  // Cohérence avec le moteur : ce que le catalogue accepte, le moteur l'exécute ; ce qu'il refuse, le moteur le refuserait.
  assert.equal((await ShellSim.execute('pwd', '', { user: 'tom', fs: fsSansHome })).status, 'unsupported');
  assert.equal((await ShellSim.execute('pwd', '', { user: 'tom', cwd: '/data', fs: fsSansHome })).stdout, '/data\n');
});

test('lab (relecture) : data-machine reprend la machine de l\'exercice et ne contient ni attendu, ni test, ni solution', () => {
  const { renderLab } = require('../scripts/generate-code-labs');
  const exercise = {
    id: 'zz-machine-lab', course: 'b1-linux', chapter: 1, level: 'n1', language: 'shell-sim', title: 'Machine de test',
    goal: 'but', brief: '<p>énoncé</p>', starter: '# départ\n', hints: ['indice'],
    machine: { user: 'tom', host: 'lab', fs: TOM_FS, cwd: '/home/tom', tilde: true },
    examples: [{ stdin: '', expected: 'tom@lab:~$ pwd\n/home/tom' }],
    tests: [{ label: 'secret', stdin: '', expected: 'ATTENDU_SECRET', machine: { user: 'bob' } }],
    solution: 'SOLUTION_SECRETE'
  };
  const html = renderLab(exercise, 0);
  const match = /data-machine="([^"]*)"/.exec(html);
  assert.ok(match, 'data-machine émis pour un exercice avec machine');
  const decoded = JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  assert.deepEqual(decoded, exercise.machine);
  for (const secret of ['ATTENDU_SECRET', 'SOLUTION_SECRETE', 'bob']) assert.ok(!html.includes(secret), `fuite : ${secret}`);
});

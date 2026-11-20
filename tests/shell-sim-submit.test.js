'use strict';

/**
 * Pilote Vague 1 : un exercice RÉEL du catalogue au format shell-sim (lx-c1-e6, lx-c1-e7) est corrigé de bout en bout par
 * POST /api/exercise/submit (route, runner, terminal simulé, tests par état), sans aucun mock du moteur.
 * Seuls l'accès base (session et compte) est simulé, comme dans tests/sec-001-progress.test.js.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret-shell-sim-submit';

const db = require('../server/db');
const { buildApp } = require('../server/app');

async function withApp(fn) {
  const origSession = db.getSessionByJti;
  const origUser = db.getUserById;
  db.clearMemoryStoresForTest();
  db.getSessionByJti = async () => ({ jti: 'jti-shellsim', user_id: 901, is_valid: true });
  db.getUserById = async () => ({ id: 901, is_active: true, level: 'b3', subscription_status: 'active' });
  const app = buildApp({ logger: false });
  const cookies = { auth_token: jwt.sign({ userId: 901, jti: 'jti-shellsim' }, process.env.JWT_SECRET) };
  try {
    await fn((exerciseId, code) => app.inject({ method: 'POST', url: '/api/exercise/submit', cookies, payload: { exerciseId, code } }));
  } finally {
    db.getSessionByJti = origSession;
    db.getUserById = origUser;
    await app.close();
    db.clearMemoryStoresForTest();
  }
}

test('shell-sim : la bonne séance est acceptée (lx-c1-e6 : whoami, pwd, ls)', async () => {
  await withApp(async submit => {
    const res = await submit('lx-c1-e6', 'whoami\npwd\nls');
    assert.equal(res.statusCode, 200, res.body);
    const body = res.json();
    assert.equal(body.passed, body.total, JSON.stringify(body));
    assert.ok(body.total >= 2);
    assert.equal(body.stop, null);
    assert.ok(!('state' in body) && !JSON.stringify(body).includes('fsState'), 'l\'état interne du terminal ne doit pas sortir');
  });
});

test('shell-sim : une commande refusée par le terminal n\'est pas acceptée et reste expliquée', async () => {
  await withApp(async submit => {
    const res = await submit('lx-c1-e6', 'whoami\npwd\nrm -rf cours');
    assert.equal(res.statusCode, 200, res.body);
    const body = res.json();
    assert.ok(body.passed < body.total, JSON.stringify(body));
    assert.ok(body.stop, 'un arrêt (première erreur) est rapporté');
    assert.ok(!JSON.stringify(body).includes('fsState'));
  });
});

test('shell-sim : bonne sortie obtenue sans taper les commandes attendues -> refusé (« on ne répond pas de mémoire »)', async () => {
  await withApp(async submit => {
    // echo restitue la sortie de whoami, pwd et ls sans jamais les taper : le test par état doit refuser.
    const res = await submit('lx-c1-e6', 'echo awa\necho /home/awa\necho cours notes.txt photos');
    assert.equal(res.statusCode, 200, res.body);
    const body = res.json();
    assert.ok(body.passed < body.total, JSON.stringify(body));
    assert.match(body.stop.userMessage, /commandes attendues n’ont pas toutes été tapées/, 'le refus nomme la vraie raison, pas un défaut de format');
  });
});

test('shell-sim : exercice de commande et d\'option (lx-c1-e7) accepté, une option erronée refusée', async () => {
  await withApp(async submit => {
    const good = (await submit('lx-c1-e7', 'echo Bonjour Linux\nuname -r')).json();
    assert.equal(good.passed, good.total, JSON.stringify(good));
    const bad = (await submit('lx-c1-e7', 'echo Bonjour Linux\nuname')).json();
    assert.ok(bad.passed < bad.total, JSON.stringify(bad));
  });
});

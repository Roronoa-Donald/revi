'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const SkulptVfs = require('../assets/js/engines/skulpt-vfs');

const ROOT = path.resolve(__dirname, '..');

function createSkulpt() {
  const core = fs.readFileSync(path.join(ROOT, 'assets/vendor/skulpt/skulpt.min.js'), 'utf8');
  const stdlib = fs.readFileSync(path.join(ROOT, 'assets/vendor/skulpt/skulpt-stdlib.js'), 'utf8');
  const sandbox = { console, setTimeout, clearTimeout };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(core, sandbox);
  vm.runInContext(stdlib, sandbox);
  return sandbox.Sk;
}

const Sk = createSkulpt();

async function runSkulpt(code, stdin = '') {
  let out = '';
  const lines = stdin ? stdin.replace(/\r\n/g, '\n').split('\n') : [];
  let idx = 0;
  SkulptVfs.install(Sk);
  Sk.configure({
    output: s => { out += s; },
    read: x => {
      if (!Sk.builtinFiles.files[x]) throw new Error('Not found: ' + x);
      return Sk.builtinFiles.files[x];
    },
    inputfun: () => {
      if (idx < lines.length) return lines[idx++];
      throw new Sk.builtin.EOFError('EOF');
    },
    inputfunTakesPrompt: false,
    python3: true
  });
  await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
  return out.replace(/\r\n/g, '\n').trimEnd();
}

test('skulpt-vfs : open() modes w, a, r, encoding, with et itération ligne par ligne', async () => {
  const out = await runSkulpt(`
with open("journal.txt", "w", encoding="utf-8") as f:
    f.write("ligne 1\\n")
    f.write("ligne 2\\n")

with open("journal.txt", "a", encoding="utf-8") as f:
    f.write("ligne 3\\n")

with open("journal.txt", "r", encoding="utf-8") as f:
    lignes = [l.strip() for l in f]

print(len(lignes))
print(",".join(lignes))
`);
  assert.equal(out, '3\nligne 1,ligne 2,ligne 3');
});

test('skulpt-vfs : FileNotFoundError, fichier fermé et isolation entre deux exécutions', async () => {
  const out1 = await runSkulpt(`
with open("secret.txt", "w") as f:
    f.write("ok")
try:
    f.read()
except ValueError:
    print("ferme")
try:
    open("absent.txt", "r")
except FileNotFoundError:
    print("absent")
`);
  assert.equal(out1, 'ferme\nabsent');

  // Exécution suivante : secret.txt ne doit plus exister
  const out2 = await runSkulpt(`
try:
    open("secret.txt", "r")
    print("fuite")
except FileNotFoundError:
    print("isole")
`);
  assert.equal(out2, 'isole');
});

test('skulpt-vfs : module json (dumps, loads, dump, load, JSONDecodeError)', async () => {
  const out = await runSkulpt(`
import json

donnees = {"nom": "Awa", "notes": [15, 18], "admis": True, "bonus": None}
with open("fiche.json", "w", encoding="utf-8") as f:
    json.dump(donnees, f)

with open("fiche.json", "r", encoding="utf-8") as f:
    relu = json.load(f)

print(relu["nom"], sum(relu["notes"]), relu["admis"], relu["bonus"])

try:
    json.loads("{invalide")
except json.JSONDecodeError:
    print("decode_err")
`);
  assert.equal(out, 'Awa 33 True None\ndecode_err');
});

'use strict';

/**
 * W0.3 : grammaire partagée du pseudo-code (assets/js/pseudo-grammar.js).
 * - les 24 lexèmes de la sonde STEP2_PLAN/_work/monarch_rules_probe.js rejoués sur tokenizeLine ;
 * - les cas de notation du cours (Jusqu'à, chaînes, commentaires, bornes, Début/Fin) ;
 * - le contraste WCAG des thèmes Monaco et des couleurs du coloriseur statique ;
 * - monacoLanguageId contre les valeurs réelles de data-language dans les pages HTML du dépôt.
 * Aucun DOM de navigateur : le rendu réel est couvert par le banc de captures (lot W0.9).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const G = require('../assets/js/pseudo-grammar.js');

const ROOT = path.join(__dirname, '..');

/** Jetons significatifs (sans espaces) : [{type, text}]. */
function sig(text, state) {
  return G.tokenizeLine(text, state).filter((t) => t.type !== 'space');
}

function types(text) {
  return sig(text).map((t) => t.type);
}

/** Contraste WCAG 2.x entre deux couleurs hexadécimales #rrggbb. */
function luminance(hex) {
  const h = hex.replace('#', '');
  const channels = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = channels.map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrast(fg, bg) {
  const a = luminance(fg);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test('a. les 24 lexèmes de la sonde Monarch sont reconnus par tokenizeLine (24/24)', () => {
  const cases = [
    ['Écrire', 'keyword'], ['Répéter', 'keyword'], ['Début', 'keyword'], ['à', 'keyword'],
    ['Réel', 'type'], ['Booléen', 'type'], ['Chaîne', 'type'],
    ['Procédure', 'keyword'], ['FinProcédure', 'keyword'], ['Échanger', 'keyword'],
    ['Selon', 'keyword'], ['FinSelon', 'keyword'], ['SinonSi', 'keyword'], ['Si', 'keyword'], ['FinSi', 'keyword'],
    // « début » après une affectation est une variable (même règle que le moteur)
    ['x <- début', 'identifier', 'début'],
    ['←', 'operator'], ['×', 'operator'], ['−', 'operator'], ['≤', 'operator'],
    ['≥', 'operator'], ['≠', 'operator'], ['÷', 'operator'], ['<-', 'operator']
  ];
  assert.equal(cases.length, 24);
  let ok = 0;
  for (const [input, expected, probeWord] of cases) {
    const tokens = sig(input);
    const target = probeWord ? tokens.find((t) => t.text === probeWord) : tokens[0];
    assert.ok(target, `lexème introuvable : ${input}`);
    assert.equal(target.type, expected, `« ${input} » : attendu ${expected}, obtenu ${target.type}`);
    ok += 1;
  }
  assert.equal(ok, 24);
});

test('b. Jusqu\'à c = "x" : keyword, identifier, operator, string', () => {
  const tokens = sig('Jusqu\'à c = "x"');
  assert.deepEqual(tokens.map((t) => t.type), ['keyword', 'identifier', 'operator', 'string']);
  assert.equal(tokens[0].text, 'Jusqu\'à');
});

test('b. Écrire "Aire = ", aire : keyword, string, punct, identifier', () => {
  assert.deepEqual(types('Écrire "Aire = ", aire'), ['keyword', 'string', 'punct', 'identifier']);
});

test('b. commentaire // ... couvre la fin de ligne', () => {
  const tokens = sig('aire <- 2 // surface');
  assert.equal(tokens[tokens.length - 1].type, 'comment');
  assert.equal(tokens[tokens.length - 1].text, '// surface');
});

test('b. commentaire /* ... */ traverse les lignes via l\'état', () => {
  const state = { inBlockComment: false };
  sig('a /* début', state);
  assert.equal(state.inBlockComment, true);
  const second = sig('suite */ x', state);
  assert.equal(second[0].type, 'comment');
  assert.equal(state.inBlockComment, false);
  assert.equal(second[second.length - 1].type, 'identifier');
});

test('b. T[1..n] : `..` est un opérateur', () => {
  const tokens = sig('T[1..n]');
  const range = tokens.find((t) => t.text === '..');
  assert.equal(range.type, 'operator');
  assert.deepEqual(tokens.map((t) => t.type), ['identifier', 'punct', 'number', 'operator', 'identifier', 'punct']);
});

test('b. début ← 1 ; fin ← n : début et fin sont des identifiants', () => {
  const tokens = sig('début ← 1 ; fin ← n');
  assert.equal(tokens[0].type, 'identifier');
  assert.equal(tokens[0].text, 'début');
  const fin = tokens.find((t) => t.text === 'fin');
  assert.equal(fin.type, 'identifier');
});

test('b. Début/Fin : mots-clés seulement en début de ligne ou au bloc (règle du moteur)', () => {
  assert.equal(sig('Début')[0].type, 'keyword');
  assert.equal(sig('Fin')[0].type, 'keyword');
  assert.equal(sig('Fin Si').map((t) => t.type).join(','), 'keyword,keyword');
  assert.equal(sig('Algorithme Nom Début').pop().type, 'keyword');
  // Fin suivi d'un opérateur reste une variable, même en début de ligne
  assert.equal(sig('fin <- 3')[0].type, 'identifier');
  // Fin en milieu d'expression sans mot de fermeture : variable
  assert.equal(sig('x <- fin + 1')[2].type, 'identifier');
});

test('b. Tant que et Jusqu\'à : mots-clés composés', () => {
  assert.equal(sig('Tant que i < 3')[0].text, 'Tant que');
  assert.equal(sig('Tant que i < 3')[0].type, 'keyword');
});

test('b. apostrophe après une lettre n\'ouvre pas de chaîne (C2)', () => {
  assert.deepEqual(types('l\'eau'), ['identifier', 'punct', 'identifier']);
  assert.equal(sig('"x"')[0].type, 'string');
});

test('graphies : chaque mot-clé et type existe avec et sans accent', () => {
  const pairs = [
    ['début', 'debut'], ['écrire', 'ecrire'], ['répéter', 'repeter'], ['échanger', 'echanger'],
    ['procédure', 'procedure'], ['finprocédure', 'finprocedure'], ['jusqu\'à', 'jusqua'],
    ['chaîne', 'chaine'], ['booléen', 'booleen'], ['réel', 'reel'], ['caractère', 'caractere']
  ];
  for (const [accented, plain] of pairs) {
    const all = G.KEYWORDS.concat(G.TYPES);
    assert.ok(all.includes(accented), `graphie accentuée absente : ${accented}`);
    assert.ok(all.includes(plain), `graphie sans accent absente : ${plain}`);
  }
  for (const word of ['algorithme', 'algo', 'variable', 'variables', 'var', 'si', 'alors', 'sinonsi',
    'finselon', 'pour', 'de', 'à', 'a', 'pas', 'faire', 'finpour', 'tantque', 'fintantque', 'lire',
    'afficher', 'et', 'ou', 'non', 'mod', 'div', 'vrai', 'faux', 'sortirdeboucle']) {
    assert.ok(G.KEYWORDS.includes(word), `mot-clé absent : ${word}`);
  }
  for (const word of ['entier', 'entiers', 'reels', 'chaines', 'booleens', 'caracteres']) {
    assert.ok(G.TYPES.includes(word), `type absent : ${word}`);
  }
});

test('OPERATOR_RE_SOURCE couvre les opérateurs du cours et de l\'ASCII', () => {
  const re = new RegExp('^' + G.OPERATOR_RE_SOURCE + '$', 'u');
  for (const op of ['←', '×', '÷', '−', '–', '≤', '≥', '≠', '<-', ':=', '==', '!=', '<>', '<=', '>=', '..', '=', '<', '>', '+', '-', '*', '/', '%', '&']) {
    assert.ok(re.test(op), `opérateur non reconnu : ${op}`);
  }
});

test('c. contraste WCAG >= 4,5:1 pour chaque couleur de texte des thèmes Monaco', () => {
  for (const name of ['light', 'dark']) {
    const theme = G.THEMES[name];
    const bg = theme.colors['editor.background'];
    assert.ok(bg, `fond absent pour ${name}`);
    const checked = [];
    for (const rule of theme.rules) {
      if (!rule.foreground) continue;
      checked.push([rule.token, '#' + rule.foreground]);
    }
    for (const [key, value] of Object.entries(theme.colors)) {
      if (/foreground/i.test(key)) checked.push([key, value]);
    }
    assert.ok(checked.length >= 8, `trop peu de couleurs testées pour ${name}`);
    for (const [label, color] of checked) {
      const ratio = contrast(color, bg);
      assert.ok(ratio >= 4.5, `${name} ${label} ${color} sur ${bg} : ${ratio.toFixed(2)}:1 < 4,5:1`);
    }
  }
});

test('c. les thèmes couvrent mots-clés, types, chaînes, nombres, commentaires et opérateurs', () => {
  for (const name of ['light', 'dark']) {
    const tokens = G.THEMES[name].rules.map((r) => r.token);
    for (const token of ['keyword', 'type', 'string', 'number', 'comment', 'operator']) {
      assert.ok(tokens.includes(token), `${name} : règle absente pour ${token}`);
    }
  }
  const lightOp = G.THEMES.light.rules.find((r) => r.token === 'operator').foreground;
  const lightType = G.THEMES.light.rules.find((r) => r.token === 'type').foreground;
  assert.notEqual(lightOp, lightType, 'opérateur et type doivent avoir des couleurs distinctes');
});

test('c. couleurs du coloriseur statique b1-algo : contraste >= 4,5:1 sur --color-bg-subtle', () => {
  const css = fs.readFileSync(path.join(ROOT, 'b1-algo/assets/css/cours.css'), 'utf8');
  const light = {};
  const dark = {};
  for (const m of css.matchAll(/^\.pseudo \.([kstnco]) \{[^}]*?color: (#[0-9a-f]{6});/gm)) light[m[1]] = m[2];
  for (const m of css.matchAll(/^\[data-theme="dark"\] \.pseudo \.([kstnco]) \{ color: (#[0-9a-f]{6}); \}/gm)) dark[m[1]] = m[2];
  assert.deepEqual(Object.keys(light).sort(), ['c', 'k', 'n', 'o', 's', 't']);
  assert.deepEqual(Object.keys(dark).sort(), ['c', 'k', 'n', 'o', 's', 't']);
  for (const [cls, color] of Object.entries(light)) {
    assert.ok(contrast(color, '#f0edf1') >= 4.5, `clair .${cls} ${color} sous 4,5:1`);
  }
  for (const [cls, color] of Object.entries(dark)) {
    assert.ok(contrast(color, '#14141a') >= 4.5, `sombre .${cls} ${color} sous 4,5:1`);
  }
});

test('d. monacoLanguageId : table explicite (bash -> shell, algo -> pseudocode, analyse -> plaintext)', () => {
  const expected = {
    bash: 'shell', sh: 'shell', zsh: 'shell', pwsh: 'powershell', js: 'javascript', py: 'python',
    algo: 'pseudocode', pseudocode: 'pseudocode', 'pseudo-code': 'pseudocode', pseudo_code: 'pseudocode',
    analyse: 'plaintext', python: 'python', Python: 'python', csharp: 'csharp', cpp: 'cpp'
  };
  for (const [input, output] of Object.entries(expected)) {
    assert.equal(G.monacoLanguageId(input), output, `monacoLanguageId(${input})`);
  }
});

/** Parcourt les fichiers HTML du dépôt (hors node_modules, dist, assets/vendor, .git). */
function collectHtml(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full).split(path.sep).join('/');
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', '.git'].includes(entry.name) || rel === 'assets/vendor') continue;
      collectHtml(full, out);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

test('d. chaque data-language des pages HTML réelles s\'écrit dans la liste fermée des ids Monaco', () => {
  const CLOSED = new Set([
    'python', 'javascript', 'typescript', 'c', 'cpp', 'csharp', 'java', 'php', 'go', 'rust', 'ruby',
    'kotlin', 'swift', 'haskell', 'scala', 'lua', 'r', 'shell', 'powershell', 'sql', 'pseudocode', 'plaintext'
  ]);
  const values = new Set();
  const files = collectHtml(ROOT, []);
  assert.ok(files.length > 0, 'aucune page HTML trouvée');
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(/data-language="([^"]*)"/g)) values.add(m[1]);
  }
  assert.ok(values.size >= 5, 'data-language trop peu nombreux : vérifier le parcours');
  for (const value of values) {
    const id = G.monacoLanguageId(value);
    assert.ok(CLOSED.has(id), `data-language="${value}" -> "${id}" hors liste fermée`);
  }
  assert.equal(G.monacoLanguageId('bash'), 'shell');
});

test('R-02 : « a » est un identifiant sauf dans « Pour … de … a … »', () => {
  const tok = (line) => G.tokenizeLine(line).filter((t) => t.type !== 'space').map((t) => t.type + ':' + t.text);
  assert.ok(tok('Échanger a et b').includes('identifier:a'));
  assert.ok(tok('a ← 3').includes('identifier:a'));
  assert.ok(tok('A = 3 ≠ 4').includes('identifier:A'));
  assert.ok(tok('Pour i de 1 a 10 Faire').includes('keyword:a'));
  assert.ok(tok('Pour i de 1 à 10 Faire').includes('keyword:à'));
  assert.ok(tok('Pour a de 1 a 10 Faire').includes('keyword:a'), 'le second a est la borne');
});

test('capture G4 : les blocs .pseudo (devenus <pre>) fixent leur couleur de texte (pas de texte clair sur fond clair)', () => {
  const css = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'b1-algo', 'assets', 'css', 'cours.css'), 'utf8');
  const rule = /\n\.pseudo \{([^}]*)\}/.exec(css);
  assert.ok(rule, 'règle .pseudo introuvable');
  assert.match(rule[1], /\bcolor:\s*var\(--ink\)/);
});

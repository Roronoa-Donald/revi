'use strict';

/**
 * Extracteur pseudo-code du linter W0.5 : mots-clés français de assets/js/pseudo-grammar.js
 * (KEYWORDS / TYPES, UMD). Chaînes et commentaires retirés ; comparaison via foldKey (casse et accents).
 * Les formes multi-mots (« Sinon Si », « Tant que », « Tableau 2D ») sont retenues seulement si
 * `isPhrase` les reconnaît dans le registre ; leurs mots ne sont alors pas comptés seuls.
 */
const grammar = require('../../../assets/js/pseudo-grammar.js');
const { foldKey } = require('../notions-registry');

// Mots de la grammaire qui sont aussi des mots ordinaires du français (syntaxe, pas notion) : ignorés.
const AMBIGUOUS = new Set(['a', 'de', 'et', 'ou', 'non', 'pas', 'que', 'faire']);
const WORDS = new Set([...grammar.KEYWORDS, ...grammar.TYPES].map(foldKey).filter((w) => !AMBIGUOUS.has(w)));

function stripLiterals(line) {
  return line
    .replace(/\/\/.*/, ' ')
    .replace(/"[^"]*"/g, ' ')
    .replace(/(^|[^\p{L}\p{N}])'[^']*'/gu, '$1 ');
}

/**
 * @param {string} code
 * @param {{isPhrase?: (phrase: string) => boolean}} [opts]
 * @returns {Array<{kind: 'construct', item: string}>}
 */
function extractPseudo(code, { isPhrase = () => false } = {}) {
  const out = [];
  for (const raw of String(code || '').split('\n')) {
    const line = stripLiterals(raw).replace(/’/g, "'");
    const tokens = line.match(/[\p{L}\p{N}_']+/gu) || [];
    for (let i = 0; i < tokens.length; i++) {
      if (i + 1 < tokens.length) {
        const phrase = tokens[i] + ' ' + tokens[i + 1];
        if (isPhrase(phrase)) {
          out.push({ kind: 'construct', item: phrase });
          i++;
          continue;
        }
      }
      if (WORDS.has(foldKey(tokens[i]))) out.push({ kind: 'construct', item: tokens[i] });
    }
  }
  return out;
}

module.exports = { extractPseudo, AMBIGUOUS_PSEUDO: AMBIGUOUS };

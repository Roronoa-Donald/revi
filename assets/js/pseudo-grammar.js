/*
 * Grammaire partagée du pseudo-code français (source unique).
 *
 * Consommateurs :
 *   - assets/js/code-lab.js       : coloration Monaco (tokensProvider) et thèmes clair/sombre ;
 *   - assets/js/pseudo-highlight.js : coloration statique des blocs .pseudo des cours ;
 *   - tests/monaco-pseudo-grammar.test.js : tests en Node.
 *
 * Règle Début/Fin : identique au lexer du moteur (assets/js/engines/pseudo-code-engine.js).
 * « Début » et « Fin » ne sont des mots-clés qu'en début de ligne (ou « Fin » suivi de
 * Si/Pour/Tant que/Fonction/Selon/Procédure, ou « Début » après un identifiant en fin de
 * ligne) et jamais suivis d'un opérateur ou d'une affectation (début ← 1 : identifiant).
 *
 * UMD sans dépendance : module.exports sous Node, window.PseudoGrammar dans le navigateur.
 */
(function (globalScope, factory) {
  var api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  } else {
    globalScope.PseudoGrammar = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  /* Mots-clés : chaque mot dans ses deux graphies (avec et sans accent), en minuscules. */
  var KEYWORDS = [
    'algorithme', 'algo', 'constante', 'constantes', 'variable', 'variables', 'var',
    'début', 'debut', 'fin',
    'tableau', 'fonction', 'finfonction',
    'procédure', 'procedure', 'finprocédure', 'finprocedure',
    'retourner', 'renvoyer',
    'si', 'alors', 'sinon', 'sinonsi', 'finsi',
    'selon', 'finselon',
    'pour', 'de', 'à', 'a', 'pas', 'faire', 'finpour',
    'tantque', 'tant', 'que', 'fintantque',
    'répéter', 'repeter', 'jusqu\'à', 'jusqua', 'jusqu',
    'lire', 'afficher', 'écrire', 'ecrire', 'échanger', 'echanger',
    'et', 'ou', 'non', 'mod', 'div', 'vrai', 'faux', 'sortirdeboucle'
  ];

  /* Types : singulier et pluriel, avec et sans accent. */
  var TYPES = [
    'entier', 'entiers',
    'réel', 'réels', 'reel', 'reels',
    'chaîne', 'chaînes', 'chaine', 'chaines',
    'booléen', 'booléens', 'booleen', 'booleens',
    'caractère', 'caractères', 'caractere', 'caracteres'
  ];

  /* Opérateurs (ordre : les formes les plus longues d'abord). */
  var OPERATOR_RE_SOURCE = '(?:==|!=|<>|<=|>=|<-|:=|\\.\\.|[←×÷−–≤≥≠=<>+\\-*/%&])';

  var KEYWORD_SET = new Set(KEYWORDS);
  var TYPE_SET = new Set(TYPES);

  /* Mots qui ferment un bloc quand ils suivent « Fin » (sans accent, minuscules). */
  var CLOSING_AFTER_FIN = ['si', 'pour', 'tant', 'tantque', 'fonction', 'selon', 'procedure'];

  var RE_SPACE = /\s+/y;
  var RE_LINE_COMMENT = /\/\/.*/y;
  var RE_BLOCK_OPEN = /\/\*/y;
  var RE_NUMBER = /[0-9]+(?:\.[0-9]+)?/y;
  var RE_WORD = /[\p{L}_][\p{L}\p{M}\p{N}_]*/uy;
  var RE_JUSQU = /jusqu['’][aà](?![\p{L}\p{M}\p{N}_])/iuy;
  var RE_TANT_QUE = /tant(?:[ \t]+|-)que(?![\p{L}\p{M}\p{N}_])/iuy;
  var RE_FIN_HYPHEN = /fin-(?:si|pour|tantque|tant-que|fonction|selon|proc[eé]dure)(?![\p{L}\p{M}\p{N}_])/iuy;
  var RE_STRING_DQ = /"(?:[^"\\]|\\.)*"?/y;
  var RE_STRING_SQ = /'(?:[^'\\]|\\.)*'?/y;
  var RE_OPERATOR = new RegExp(OPERATOR_RE_SOURCE, 'uy');
  var RE_LETTER = /\p{L}/u;

  /* Caractères qui, juste après « Début » ou « Fin », prolongent une expression (variable). */
  var OPERAND_FOLLOWERS = '←<>=:[,+-*×÷−–≤≥≠)]&%^';

  function stripAccents(text) {
    return text.normalize('NFD').replace(/\p{M}/gu, '');
  }

  /** Vrai si, après `after`, l'élément suivant prolonge une expression (même règle que le moteur). */
  function followsOperand(after) {
    var m = /^[ \t]*(\S)/.exec(after);
    if (!m) return false;
    if (m[1] === '/') return false; // commentaire // ou /* */
    return OPERAND_FOLLOWERS.indexOf(m[1]) !== -1;
  }

  /**
   * Début/Fin : `stripped` vaut « debut » ou « fin » (sans accent, minuscules).
   * atLineStart : aucun jeton significatif avant sur la ligne.
   * prevIsIdentifier : le dernier jeton significatif est un identifiant.
   * after : texte de la ligne qui suit le mot.
   */
  function isBlockWord(stripped, atLineStart, prevIsIdentifier, after) {
    if (stripped === 'debut') {
      if (atLineStart && !followsOperand(after)) return true;
      // « Algorithme Nom Début » sur une même ligne
      if (!atLineStart && prevIsIdentifier && /^[ \t]*(\r?\n|$|\/\/)/.test(after)) return true;
      return false;
    }
    // « Fin » : en début de ligne, ou suivi d'un mot qui ferme un bloc
    var next = /^[ \t]+(\p{L}+)/u.exec(after);
    var nextWord = next ? stripAccents(next[1].toLowerCase()) : '';
    var closes = CLOSING_AFTER_FIN.indexOf(nextWord) !== -1;
    return (atLineStart || closes) && !followsOperand(after);
  }

  function isLetterBefore(text, pos) {
    return pos > 0 && RE_LETTER.test(text.charAt(pos - 1));
  }

  /**
   * Découpe une ligne en jetons. Types : keyword, type, string, number, comment,
   * operator, identifier, punct, space.
   * `state` (optionnel) est mis à jour en place : state.inBlockComment porte un
   * commentaire /* ... *\/ à travers les lignes.
   */
  function tokenizeLine(line, state) {
    var text = line === null || line === undefined ? '' : String(line);
    var st = state && typeof state === 'object' ? state : {};
    var out = [];
    var n = text.length;
    var pos = 0;
    var sig = 0; // jetons significatifs (hors espaces et commentaires) émis sur la ligne
    var prevType = '';
    var sawPour = false; // « Pour » déjà rencontré sur la ligne
    var sawDe = false;   // « de » rencontré après « Pour »
    var m;

    function emit(type, value) {
      if (!value) return;
      var last = out[out.length - 1];
      if (last && last.type === type) last.text += value;
      else out.push({ type: type, text: value });
      if (type !== 'space' && type !== 'comment') {
        sig += 1;
        prevType = type;
      }
    }

    function matchAt(re) {
      re.lastIndex = pos;
      return re.exec(text);
    }

    while (pos < n) {
      if (st.inBlockComment) {
        var close = text.indexOf('*/', pos);
        if (close === -1) {
          emit('comment', text.slice(pos));
          pos = n;
        } else {
          emit('comment', text.slice(pos, close + 2));
          pos = close + 2;
          st.inBlockComment = false;
        }
        continue;
      }

      if ((m = matchAt(RE_SPACE))) { emit('space', m[0]); pos += m[0].length; continue; }
      if ((m = matchAt(RE_LINE_COMMENT))) { emit('comment', m[0]); pos += m[0].length; continue; }
      if ((m = matchAt(RE_BLOCK_OPEN))) {
        var end = text.indexOf('*/', pos + 2);
        var stop = end === -1 ? n : end + 2;
        emit('comment', text.slice(pos, stop));
        st.inBlockComment = end === -1;
        pos = stop;
        continue;
      }

      var ch = text.charAt(pos);

      if ((m = matchAt(RE_NUMBER))) { emit('number', m[0]); pos += m[0].length; continue; }

      if (ch === '"') {
        m = matchAt(RE_STRING_DQ);
        emit('string', m[0]); pos += m[0].length; continue;
      }
      // Une apostrophe n'ouvre une chaîne que si elle ne suit pas une lettre (l'eau, c'est).
      if (ch === "'" && !isLetterBefore(text, pos)) {
        m = matchAt(RE_STRING_SQ);
        emit('string', m[0]); pos += m[0].length; continue;
      }

      if ((m = matchAt(RE_OPERATOR))) {
        if (sawPour && (m[0] === '←' || m[0] === '<-' || m[0] === ':=')) sawDe = true;
        emit('operator', m[0]); pos += m[0].length; continue;
      }

      if ((m = matchAt(RE_JUSQU))) { emit('keyword', m[0]); pos += m[0].length; continue; }
      if ((m = matchAt(RE_TANT_QUE))) { emit('keyword', m[0]); pos += m[0].length; continue; }
      if ((m = matchAt(RE_FIN_HYPHEN))) { emit('keyword', m[0]); pos += m[0].length; continue; }

      if ((m = matchAt(RE_WORD))) {
        var word = m[0];
        var after = text.slice(pos + word.length);
        var lower = word.toLowerCase();
        var stripped = stripAccents(lower);
        var type;
        if (stripped === 'debut' || stripped === 'fin') {
          type = isBlockWord(stripped, sig === 0, prevType === 'identifier', after) ? 'keyword' : 'identifier';
        } else if (lower === 'a') {
          // « a » sans accent : borne de boucle uniquement dans « Pour … de … a … » ; sinon c'est un nom
          // de variable (comme dans le moteur : Échanger a et b, a ← 3).
          type = sawPour && sawDe ? 'keyword' : 'identifier';
        } else if (KEYWORD_SET.has(lower)) {
          type = 'keyword';
        } else if (TYPE_SET.has(lower)) {
          type = 'type';
        } else {
          type = 'identifier';
        }
        if (type === 'keyword' && lower === 'pour') sawPour = true;
        if (type === 'keyword' && lower === 'de' && sawPour) sawDe = true;
        emit(type, word);
        pos += word.length;
        continue;
      }

      emit('punct', ch);
      pos += 1;
    }

    return out;
  }

  /* Type de jeton -> nom de jeton Monaco (utilisé par les règles de thème). */
  var MONACO_TOKEN = {
    keyword: 'keyword',
    type: 'type',
    string: 'string',
    number: 'number',
    comment: 'comment',
    operator: 'operator',
    identifier: 'identifier',
    punct: 'delimiter',
    space: 'white'
  };

  /* Identifiant de langage du lab -> identifiant Monaco. */
  var MONACO_ALIASES = {
    algo: 'pseudocode',
    pseudocode: 'pseudocode',
    'pseudo-code': 'pseudocode',
    pseudo_code: 'pseudocode',
    bash: 'shell',
    sh: 'shell',
    zsh: 'shell',
    'shell-sim': 'shell',
    pwsh: 'powershell',
    js: 'javascript',
    py: 'python',
    analyse: 'plaintext'
  };

  /** Identifiant Monaco d'un langage de l'atelier (les autres ids passent tels quels, en minuscules). */
  function monacoLanguageId(language) {
    var norm = String(language === null || language === undefined ? '' : language).toLowerCase().trim();
    return Object.prototype.hasOwnProperty.call(MONACO_ALIASES, norm) ? MONACO_ALIASES[norm] : norm;
  }

  /*
   * Thèmes Monaco. Contraste WCAG >= 4,5:1 pour chaque couleur de texte (testé dans
   * tests/monaco-pseudo-grammar.test.js) contre editor.background.
   */
  var THEMES = {
    light: {
      base: 'vs',
      rules: [
        { token: 'keyword', foreground: '1d4ed8' },
        { token: 'type', foreground: '6d28d9' },
        { token: 'string', foreground: '047857' },
        { token: 'number', foreground: '92400e' },
        { token: 'comment', foreground: '6b6560', fontStyle: 'italic' },
        { token: 'operator', foreground: '9d174d' },
        { token: 'identifier', foreground: '141414' }
      ],
      colors: {
        'editor.background': '#ffffff',
        'editor.foreground': '#141414',
        'editorLineNumber.foreground': '#6b6560',
        'editorLineNumber.activeForeground': '#1d4ed8',
        'editor.lineHighlightBackground': '#f7f4ef',
        'editorCursor.foreground': '#1d4ed8',
        'editor.selectionBackground': '#dbe4ff',
        'editor.inactiveSelectionBackground': '#eef2ff',
        'editorIndentGuide.background1': '#f0ebe2',
        'editorIndentGuide.activeBackground1': '#d6cfc2',
        'editorWidget.background': '#faf7f2',
        'editorWidget.border': '#e7e1d7',
        'scrollbarSlider.background': '#d6cfc280',
        'scrollbarSlider.hoverBackground': '#d6cfc2',
        'scrollbarSlider.activeBackground': '#a8a29e'
      }
    },
    dark: {
      base: 'vs-dark',
      rules: [
        { token: 'keyword', foreground: '7491ff' },
        { token: 'type', foreground: 'd3b8ff' },
        { token: 'string', foreground: '6ee7b7' },
        { token: 'number', foreground: 'fbbf24' },
        { token: 'comment', foreground: 'a8a29e', fontStyle: 'italic' },
        { token: 'operator', foreground: 'f9a8d4' },
        { token: 'identifier', foreground: 'f5f5f4' }
      ],
      colors: {
        'editor.background': '#141210',
        'editor.foreground': '#f5f5f4',
        'editorLineNumber.foreground': '#a8a29e',
        'editorLineNumber.activeForeground': '#7491ff',
        'editor.lineHighlightBackground': '#1c1917',
        'editorCursor.foreground': '#7491ff',
        'editor.selectionBackground': '#2b3a6b'
      }
    }
  };

  return {
    KEYWORDS: KEYWORDS,
    TYPES: TYPES,
    OPERATOR_RE_SOURCE: OPERATOR_RE_SOURCE,
    tokenizeLine: tokenizeLine,
    MONACO_TOKEN: MONACO_TOKEN,
    monacoLanguageId: monacoLanguageId,
    THEMES: THEMES
  };
});

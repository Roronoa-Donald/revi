/**
 * Interpréteur pédagogique de pseudo-code algorithmique en français.
 * Architecture : Lexer -> Parser (AST) -> Interpréteur avec protection contre les boucles infinies.
 * Compatible navigateur et Node.js.
 *
 * Dialecte enseigné (cours d'Algorithmique B1/B3) :
 *   Algorithme Nom                       (en-tête optionnel)
 *   Variables
 *     a, b : Entier                      (types indicatifs)
 *     Tableau t[100] : Entiers           (taille constante dans l'en-tête)
 *   Fonction carre(x : Entier) : Entier
 *   Début
 *     Retourner x * x
 *   FinFonction                          (ou « Fin Fonction »)
 *   Début
 *     Lire n
 *     Tableau t[n] : Entiers             (déclaration après lecture de n)
 *     Pour i De 0 A n - 1 Faire
 *       Lire t[i]
 *     FinPour
 *     Afficher(carre(t[0]))             (ou Écrire)
 *   Fin
 *
 * Notation du cours (Vague 0, décisions D-SI, D-ECRIRE, D-BASE) :
 *   - symboles Unicode : ← (affectation), × ÷ − – (opérateurs), ≤ ≥ ≠ ;
 *   - Écrire concatène ses arguments (« Écrire "Aire = ", aire » -> « Aire = 15 ») ;
 *     Afficher(...) garde la jointure par espace (héritage du catalogue) ;
 *     « Écrire "-" (sans saut de ligne) » supprime le retour à la ligne ;
 *   - Si c Alors instruction (une seule ligne) se ferme tout seul, sans FinSi ;
 *     un Sinon placé sur la ligne suivante se rattache au Si en ligne le plus
 *     proche encore sans Sinon (règle Pascal) ; « Sinon Si » / « SinonSi » = un
 *     seul FinSi pour toute la chaîne ; un FinSi immédiat après un Si en ligne
 *     est toléré hors de tout Si en bloc ;
 *   - Selon expr Faire / v1[, v2] : instr / Sinon [:] instr / FinSelon (sans chute) ;
 *   - Échanger a et b ; Procédure nom(p) ... FinProcédure (n'est pas une expression) ;
 *   - tableaux Tableau T[lo..hi] ou T[n] (base 0 par défaut) ; Tableau T[1..L, 1..C] ;
 *     accès T[i, j] ou T[i][j] ; les messages d'erreur citent les vraies bornes ;
 *   - « Début » et « Fin » ne sont des mots-clés qu'en début de ligne et sans
 *     affectation derrière (début ← 1 ; fin ← n sont des variables).
 *
 * Instructions : affectation <- := = ←, Si/Alors/Sinon/FinSi, Pour/De/A/Pas/Faire/FinPour
 * (bornes incluses), TantQue (ou Tant que)/FinTantQue, Répéter/Jusqu'à,
 * SortirDeBoucle, Retourner (ou Renvoyer), fonctions récursives.
 * Opérateurs : + - * / (réel), DIV (entier, vers -infini), MOD et % (reste
 * conforme à la relation dividende = quotient DIV × diviseur + reste),
 * comparaisons = == != <> < <= > >=, ET OU NON, & et + pour concaténer.
 * Prédéfinis : Longueur(x) (chaîne ou tableau), Formater(x, d) (d décimales,
 * séparateur point), Abs(x). Chaînes indexées à partir de 0.
 *
 * Garde-fous (le pseudo-code ne touche jamais au système : aucun fichier,
 * réseau, horloge ni bibliothèque — uniquement des nombres, chaînes, tableaux) :
 *   - MAX_STEPS        étapes d'exécution (boucles infinies) ;
 *   - MAX_CALL_DEPTH   appels de fonction imbriqués ;
 *   - MAX_ARRAY_CELLS  cases de tableau au total ;
 *   - MAX_DIMENSION    taille d'une dimension ;
 *   - MAX_STRING_LENGTH longueur d'une chaîne construite.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./engine-interface'));
  } else {
    root.PseudoCodeEngine = factory(root.ExecutionInterface);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (ExecutionInterface) {
  'use strict';

  var MAX_STEPS = 500000;          // Protection contre les boucles infinies
  var MAX_CALL_DEPTH = 512;        // Profondeur de récursion
  var MAX_ARRAY_CELLS = 262144;    // Cases de tableau au total (256 Kio)
  var MAX_DIMENSION = 100000;      // Taille d'une dimension
  var MAX_STRING_LENGTH = 1000000; // Caractères d'une chaîne construite

  var createResult = ExecutionInterface ? ExecutionInterface.createResult : function (r) { return r; };

  // =========================================================================
  // 1. LEXER (Analyse lexicale)
  // =========================================================================

  var TOKEN_TYPES = {
    KEYWORD: 'KEYWORD',
    IDENTIFIER: 'IDENTIFIER',
    NUMBER: 'NUMBER',
    STRING: 'STRING',
    BOOLEAN: 'BOOLEAN',
    OPERATOR: 'OPERATOR',
    ASSIGN: 'ASSIGN',
    PUNCTUATION: 'PUNCTUATION',
    NEWLINE: 'NEWLINE',
    EOF: 'EOF'
  };

  var KEYWORDS = new Set([
    'ALGORITHME', 'ALGO', 'CONSTANTE', 'CONSTANTES', 'VARIABLES', 'VARIABLE', 'VAR', 'DEBUT', 'FIN',
    'SI', 'ALORS', 'SINON', 'FINSI',
    'POUR', 'FAIRE', 'FINPOUR',
    'TANT', 'QUE', 'TANTQUE', 'FINTANTQUE',
    'REPETER', 'JUSQU', 'JUSQUA',
    'AFFICHER', 'ECRIRE', 'LIRE',
    'ENTIER', 'REEL', 'CHAINE', 'BOOLEEN', 'CARACTERE', 'TABLEAU',
    'VRAI', 'FAUX', 'TRUE', 'FALSE',
    'ET', 'OU', 'NON', 'MOD', 'DIV',
    'FONCTION', 'FINFONCTION', 'RETOURNER', 'RENVOYER',
    'SORTIRDEBOUCLE',
    'SINONSI', 'SELON', 'FINSELON', 'PROCEDURE', 'FINPROCEDURE', 'ECHANGER'
  ]);

  // Symboles Unicode du cours -> jetons internes
  var UNICODE_SYMBOLS = {
    '\u2190': { type: 'ASSIGN', value: '<-' },   // ←
    '\u00D7': { type: 'OPERATOR', value: '*' },  // ×
    '\u00F7': { type: 'OPERATOR', value: '/' },  // ÷ (division réelle)
    '\u2212': { type: 'OPERATOR', value: '-' },  // − (signe moins)
    '\u2013': { type: 'OPERATOR', value: '-' },  // – (demi-cadratin)
    '\u2264': { type: 'OPERATOR', value: '<=' }, // ≤
    '\u2265': { type: 'OPERATOR', value: '>=' }, // ≥
    '\u2260': { type: 'OPERATOR', value: '!=' }  // ≠
  };

  function normalizeKeyword(str) {
    return str
      .toUpperCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  var LETTER_RE = /[\p{L}_]/u;
  var MARK_RE = /\p{M}/u;

  /** Lettre Unicode (les symboles × ÷ − ← ≤ ≥ ≠ n'en sont pas). */
  function isLetterChar(ch) {
    if (ch === null || ch === undefined) return false;
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_') return true;
    return ch > '\u007f' && LETTER_RE.test(ch);
  }

  function isIdentChar(ch) {
    if (ch === null || ch === undefined) return false;
    return isLetterChar(ch) || (ch >= '0' && ch <= '9') || (ch > '\u007f' && MARK_RE.test(ch));
  }

  /** Vrai si, après `rest`, l'élément suivant prolonge une expression (variable nommée début, fin…). */
  function followsOperand(rest) {
    var m = /^[ \t]*(\S)/.exec(rest);
    if (!m) return false;
    var c = m[1];
    if (c === '/') return false; // commentaire // ou /* */
    return '\u2190<>=:[,+-*\u00D7\u00F7\u2212\u2013\u2264\u2265\u2260)]&%^'.indexOf(c) !== -1;
  }

  function Lexer(source) {
    this.source = source || '';
    this.pos = 0;
    this.line = 1;
    this.col = 1;
    this.length = this.source.length;
  }

  Lexer.prototype.currentChar = function () {
    return this.pos < this.length ? this.source[this.pos] : null;
  };

  Lexer.prototype.peekChar = function (offset) {
    var p = this.pos + (offset || 1);
    return p < this.length ? this.source[p] : null;
  };

  Lexer.prototype.advance = function () {
    if (this.pos < this.length) {
      if (this.source[this.pos] === '\n') {
        this.line++;
        this.col = 1;
      } else {
        this.col++;
      }
      this.pos++;
    }
  };

  Lexer.prototype.tokenize = function () {
    var tokens = [];

    while (this.pos < this.length) {
      var ch = this.currentChar();

      // Espaces horizontaux
      // (y compris espace insécable, BOM et espaces typographiques issus d'un copier-coller depuis une page de cours)
      if (ch === ' ' || ch === '\t' || ch === '\r' || /[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000\uFEFF]/.test(ch)) {
        this.advance();
        continue;
      }

      // Saut de ligne
      if (ch === '\n') {
        var startLine = this.line;
        var startCol = this.col;
        this.advance();
        // Évite les newlines consécutifs inutiles
        if (tokens.length && tokens[tokens.length - 1].type !== TOKEN_TYPES.NEWLINE) {
          tokens.push({ type: TOKEN_TYPES.NEWLINE, value: '\n', line: startLine, col: startCol });
        }
        continue;
      }

      // Commentaires //
      if (ch === '/' && this.peekChar() === '/') {
        while (this.pos < this.length && this.currentChar() !== '\n') {
          this.advance();
        }
        continue;
      }

      // Commentaires /* ... */
      if (ch === '/' && this.peekChar() === '*') {
        this.advance();
        this.advance();
        while (this.pos < this.length && !(this.currentChar() === '*' && this.peekChar() === '/')) {
          this.advance();
        }
        this.advance();
        this.advance();
        continue;
      }

      var startL = this.line;
      var startC = this.col;

      // Nombres
      if (ch >= '0' && ch <= '9') {
        var numStr = '';
        var hasDot = false;
        while (this.pos < this.length) {
          var c = this.currentChar();
          if (c >= '0' && c <= '9') {
            numStr += c;
            this.advance();
          } else if (c === '.' && !hasDot && this.peekChar() >= '0' && this.peekChar() <= '9') {
            hasDot = true;
            numStr += '.';
            this.advance();
          } else {
            break;
          }
        }
        tokens.push({
          type: TOKEN_TYPES.NUMBER,
          value: hasDot ? parseFloat(numStr) : parseInt(numStr, 10),
          raw: numStr,
          line: startL,
          col: startC
        });
        continue;
      }

      // « Jusqu'à » : l'apostrophe et le « à » qui suivent Jusqu sont absorbés.
      if ((ch === "'" || ch === '\u2019') && tokens.length > 0) {
        var lastTok = tokens[tokens.length - 1];
        var nextCh = this.peekChar();
        if (lastTok.type === TOKEN_TYPES.KEYWORD && lastTok.value === 'JUSQU' &&
            (nextCh === 'a' || nextCh === 'A' || nextCh === 'à' || nextCh === 'À')) {
          this.advance();
          this.advance();
          continue;
        }
      }

      // Chaînes de caractères ("..." ou '...')
      if (ch === '"' || ch === "'" || ch === '\u201C' || ch === '\u00AB') {
        // “ ” et « » : guillemets typographiques (copier-coller), fermés par leur pendant
        var quote = ch === '\u201C' ? '\u201D' : (ch === '\u00AB' ? '\u00BB' : ch);
        this.advance();
        var strVal = '';
        while (this.pos < this.length && this.currentChar() !== quote) {
          if (this.currentChar() === '\\') {
            this.advance();
            var nextC = this.currentChar();
            if (nextC === 'n') strVal += '\n';
            else if (nextC === 't') strVal += '\t';
            else strVal += (nextC || '');
          } else {
            strVal += this.currentChar();
          }
          this.advance();
        }
        if (this.currentChar() === quote) {
          this.advance();
        } else {
          throw new Error('Erreur lexicale à la ligne ' + startL + ', colonne ' + startC + ' : chaîne de caractères non fermée.');
        }
        tokens.push({ type: TOKEN_TYPES.STRING, value: strVal, line: startL, col: startC });
        continue;
      }

      // Symboles Unicode du cours : ← × ÷ − – ≤ ≥ ≠
      if (Object.prototype.hasOwnProperty.call(UNICODE_SYMBOLS, ch)) {
        var sym = UNICODE_SYMBOLS[ch];
        this.advance();
        tokens.push({ type: sym.type === 'ASSIGN' ? TOKEN_TYPES.ASSIGN : TOKEN_TYPES.OPERATOR, value: sym.value, line: startL, col: startC });
        continue;
      }

      // Intervalle d'indices : 1..n (jeton « .. »)
      if (ch === '.' && this.peekChar() === '.') {
        this.advance();
        this.advance();
        tokens.push({ type: TOKEN_TYPES.PUNCTUATION, value: '..', line: startL, col: startC });
        continue;
      }

      // Affectation : <- ou :=
      if (ch === '<' && this.peekChar() === '-') {
        this.advance();
        this.advance();
        tokens.push({ type: TOKEN_TYPES.ASSIGN, value: '<-', line: startL, col: startC });
        continue;
      }
      if (ch === ':' && this.peekChar() === '=') {
        this.advance();
        this.advance();
        tokens.push({ type: TOKEN_TYPES.ASSIGN, value: ':=', line: startL, col: startC });
        continue;
      }

      // Opérateurs de comparaison 2 caractères
      if (ch === '<' && this.peekChar() === '=') {
        this.advance(); this.advance();
        tokens.push({ type: TOKEN_TYPES.OPERATOR, value: '<=', line: startL, col: startC });
        continue;
      }
      if (ch === '>' && this.peekChar() === '=') {
        this.advance(); this.advance();
        tokens.push({ type: TOKEN_TYPES.OPERATOR, value: '>=', line: startL, col: startC });
        continue;
      }
      if (ch === '<' && this.peekChar() === '>') {
        this.advance(); this.advance();
        tokens.push({ type: TOKEN_TYPES.OPERATOR, value: '!=', line: startL, col: startC });
        continue;
      }
      if (ch === '!' && this.peekChar() === '=') {
        this.advance(); this.advance();
        tokens.push({ type: TOKEN_TYPES.OPERATOR, value: '!=', line: startL, col: startC });
        continue;
      }
      if (ch === '=' && this.peekChar() === '=') {
        this.advance(); this.advance();
        tokens.push({ type: TOKEN_TYPES.OPERATOR, value: '==', line: startL, col: startC });
        continue;
      }

      // Identifiants et mots-clés
      if (isLetterChar(ch)) {
        var idStr = '';
        while (this.pos < this.length && isIdentChar(this.currentChar())) {
          idStr += this.currentChar();
          this.advance();
        }

        var normalized = normalizeKeyword(idStr);
        var restAfterWord = this.source.slice(this.pos, this.pos + 48);
        // Formes composées à trait d'union du support : Tant-que, Fin-Si, Fin-Pour, Fin-Tantque, Fin-Tant-que…
        if (normalized === 'TANT' && this.currentChar() === '-') {
          var tantQueMatch = /^-que(?![\p{L}\p{M}\p{N}_])/iu.exec(restAfterWord);
          if (tantQueMatch) {
            for (var tq = 0; tq < tantQueMatch[0].length; tq++) this.advance();
            idStr += tantQueMatch[0];
            normalized = 'TANTQUE';
          }
        } else if (normalized === 'FIN' && this.currentChar() === '-') {
          var finMatch = /^-(si|pour|tantque|tant-que|fonction|selon|proc[eé]dure)(?![\p{L}\p{M}\p{N}_])/iu.exec(restAfterWord);
          if (finMatch) {
            for (var fm = 0; fm < finMatch[0].length; fm++) this.advance();
            idStr += finMatch[0];
            normalized = 'FIN' + normalizeKeyword(finMatch[1]).replace(/-/g, '');
          }
        }
        var lastTok = tokens.length ? tokens[tokens.length - 1] : null;
        // Un « ; » vaut un saut de ligne (dialecte historique : « Début Écrire 1 ; Fin » sur une ligne).
        var atLineStart = !lastTok || lastTok.type === TOKEN_TYPES.NEWLINE ||
          (lastTok.type === TOKEN_TYPES.PUNCTUATION && lastTok.value === ';');
        var restOfSource = this.source.slice(this.pos, this.pos + 48);
        var isBlockWord = false;
        if (normalized === 'DEBUT') {
          // « Début » : mot-clé en début de ligne, sauf s'il porte une affectation (début ← 1).
          isBlockWord = atLineStart && !followsOperand(restOfSource);
          // « Algorithme Nom Début », « Algo "Titre" Début », « Fonction f(a) : Entier Début » : la ligne commence par
          // un mot d'en-tête et Début termine la ligne (fin de ligne, commentaire // ou /* */, « ; »). Revue W0.2 R-01.
          if (!isBlockWord && !atLineStart && /^[ \t\u00a0]*(\r?\n|$|\/\/|\/\*|;)/.test(restOfSource)) {
            var k = tokens.length - 1;
            while (k > 0 && tokens[k - 1].type !== TOKEN_TYPES.NEWLINE) k--;
            var first = k >= 0 ? tokens[k] : null;
            if (first && first.type === TOKEN_TYPES.KEYWORD &&
                ['ALGO', 'ALGORITHME', 'FONCTION', 'PROCEDURE'].indexOf(first.value) !== -1) {
              isBlockWord = true;
            }
          }
        } else if (normalized === 'FIN') {
          // « Fin » : mot-clé en début de ligne ou suivi de Si/Pour/Tant que/Fonction/Selon/Procédure.
          var nextWordMatch = /^[ \t]+(\p{L}+)/u.exec(restOfSource);
          var nextWord = nextWordMatch ? normalizeKeyword(nextWordMatch[1]) : '';
          var closesBlock = ['SI', 'POUR', 'TANT', 'TANTQUE', 'FONCTION', 'SELON', 'PROCEDURE'].indexOf(nextWord) !== -1;
          isBlockWord = (atLineStart || closesBlock) && !followsOperand(restOfSource);
        }
        if ((normalized === 'DEBUT' || normalized === 'FIN') && !isBlockWord) {
          tokens.push({ type: TOKEN_TYPES.IDENTIFIER, value: idStr, line: startL, col: startC });
        } else if (normalized === 'VRAI' || normalized === 'TRUE') {
          tokens.push({ type: TOKEN_TYPES.BOOLEAN, value: true, line: startL, col: startC });
        } else if (normalized === 'FAUX' || normalized === 'FALSE') {
          tokens.push({ type: TOKEN_TYPES.BOOLEAN, value: false, line: startL, col: startC });
        } else if (KEYWORDS.has(normalized)) {
          tokens.push({ type: TOKEN_TYPES.KEYWORD, value: normalized, raw: idStr, line: startL, col: startC });
        } else {
          tokens.push({ type: TOKEN_TYPES.IDENTIFIER, value: idStr, line: startL, col: startC });
        }
        continue;
      }

      // Ponctuation et opérateurs simples
      if ('+-*/%^()[]{},:;=&<>'.indexOf(ch) !== -1) {
        this.advance();
        if (ch === '=' || ch === '<' || ch === '>') {
          tokens.push({ type: TOKEN_TYPES.OPERATOR, value: ch, line: startL, col: startC });
        } else if ('+-*/%^&'.indexOf(ch) !== -1) {
          tokens.push({ type: TOKEN_TYPES.OPERATOR, value: ch, line: startL, col: startC });
        } else {
          tokens.push({ type: TOKEN_TYPES.PUNCTUATION, value: ch, line: startL, col: startC });
        }
        continue;
      }

      throw new Error('Erreur lexicale à la ligne ' + startL + ', colonne ' + startC + ' : caractère inattendu "' + ch + '".');
    }

    tokens.push({ type: TOKEN_TYPES.EOF, value: '', line: this.line, col: this.col });
    return tokens;
  };

  // =========================================================================
  // 2. PARSER (Analyse syntaxique & AST)
  // =========================================================================

  function Parser(tokens) {
    this.tokens = tokens;
    this.pos = 0;
    this.blockIfDepth = 0; // nombre de Si en bloc ouverts (sert à la tolérance du FinSi après un Si en ligne)
  }

  Parser.prototype.peek = function (offset) {
    var p = this.pos + (offset || 0);
    return p < this.tokens.length ? this.tokens[p] : this.tokens[this.tokens.length - 1];
  };

  Parser.prototype.match = function (type, value) {
    var tok = this.peek();
    if (tok.type === type) {
      if (value === undefined || tok.value === value) {
        this.pos++;
        return tok;
      }
    }
    return null;
  };

  Parser.prototype.expect = function (type, value, customMsg) {
    var tok = this.match(type, value);
    if (!tok) {
      var current = this.peek();
      throw new Error(customMsg || ('Erreur de syntaxe à la ligne ' + current.line + ', colonne ' + current.col + ' : attendu ' + (value || type) + ', obtenu "' + current.value + '"'));
    }
    return tok;
  };

  Parser.prototype.matchWord = function (word) {
    var tok = this.peek();
    if ((tok.type === TOKEN_TYPES.KEYWORD || tok.type === TOKEN_TYPES.IDENTIFIER) && normalizeKeyword(tok.value) === word) {
      this.pos++;
      return tok;
    }
    return null;
  };

  Parser.prototype.expectWord = function (word, customMsg) {
    var tok = this.matchWord(word);
    if (!tok) {
      var current = this.peek();
      throw new Error(customMsg || ('Erreur de syntaxe à la ligne ' + current.line + ', colonne ' + current.col + ' : attendu "' + word + '", obtenu "' + current.value + '"'));
    }
    return tok;
  };

  Parser.prototype.skipNewlines = function () {
    while (this.peek().type === TOKEN_TYPES.NEWLINE || (this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === ';')) {
      this.pos++;
    }
  };

  /** Nom de variable (ou de fonction) : identifiant, avec repli tolérant sur mot-clé type. */
  Parser.prototype.parseName = function (what) {
    var tok = this.peek();
    if (tok.type === TOKEN_TYPES.IDENTIFIER) {
      this.pos++;
      return tok.value;
    }
    throw new Error('Erreur de syntaxe à la ligne ' + tok.line + ' : nom de ' + (what || 'variable') + ' attendu, obtenu "' + tok.value + '".');
  };

  /** `: Type` optionnel (les types sont indicatifs et ignorés à l'exécution). */
  Parser.prototype.skipOptionalType = function () {
    if (this.match(TOKEN_TYPES.PUNCTUATION, ':')) {
      var tok = this.peek();
      if (tok.type === TOKEN_TYPES.KEYWORD || tok.type === TOKEN_TYPES.IDENTIFIER) {
        this.pos++;
      }
    }
  };

  /** Déclaration de tableau : `Tableau nom[t]` ou `Tableau nom[l][c]`, type optionnel. */
  Parser.prototype.parseTableauDeclaration = function () {
    this.expect(TOKEN_TYPES.KEYWORD, 'TABLEAU');
    var nameTok = this.peek();
    var name = this.parseName('tableau');
    var dims = [];
    var self = this;
    function parseOneDim() {
      var first = self.parseExpression();
      if (self.match(TOKEN_TYPES.PUNCTUATION, '..')) {
        dims.push({ lo: first, hi: self.parseExpression() });
      } else {
        dims.push({ lo: null, hi: first }); // [n] : n cases, indices 0..n-1
      }
    }
    do {
      this.expect(TOKEN_TYPES.PUNCTUATION, '[',
        'Erreur de syntaxe à la ligne ' + nameTok.line + ' : taille attendue entre crochets après ' + name + '.');
      parseOneDim();
      while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) parseOneDim();
      this.expect(TOKEN_TYPES.PUNCTUATION, ']');
    } while (this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === '[');
    if (dims.length > 2) {
      throw new Error('Erreur de syntaxe à la ligne ' + nameTok.line + ' : au plus deux dimensions pour le tableau ' + name + '.');
    }
    this.skipOptionalType();
    return { type: 'TableauDeclaration', name: name, dims: dims, line: nameTok.line };
  };

  Parser.prototype.parse = function () {
    this.skipNewlines();

    // En-tête optionnel : ALGORITHME <nom>
    if (this.match(TOKEN_TYPES.KEYWORD, 'ALGORITHME') || this.match(TOKEN_TYPES.KEYWORD, 'ALGO')) {
      if (this.peek().type === TOKEN_TYPES.IDENTIFIER || this.peek().type === TOKEN_TYPES.STRING) {
        this.pos++;
      }
      this.skipNewlines();
    }

    var declarations = [];
    var functions = [];

    // Sections optionnelles dans n'importe quel ordre : CONSTANTES ..., VARIABLES ... et Fonction ...
    while (true) {
      if (this.match(TOKEN_TYPES.KEYWORD, 'CONSTANTES') || this.match(TOKEN_TYPES.KEYWORD, 'CONSTANTE')) {
        var constOnSameLine = this.peek().type === TOKEN_TYPES.IDENTIFIER;
        if (!constOnSameLine) this.skipNewlines();
        while (this.peek().type === TOKEN_TYPES.IDENTIFIER) {
          var next1 = this.peek(1);
          var isConstAssign = (next1.type === TOKEN_TYPES.OPERATOR && next1.value === '=') ||
                              next1.type === TOKEN_TYPES.ASSIGN ||
                              (next1.type === TOKEN_TYPES.PUNCTUATION && next1.value === ':');
          if (!isConstAssign) break;
          var constNameTok = this.expect(TOKEN_TYPES.IDENTIFIER);
          this.skipOptionalType();
          if (!this.match(TOKEN_TYPES.OPERATOR, '=') && !this.match(TOKEN_TYPES.ASSIGN)) {
            var curC = this.peek();
            throw new Error('Erreur de syntaxe à la ligne ' + curC.line + ', colonne ' + curC.col + ' : « = » ou « ← » attendu après la constante ' + constNameTok.value + '.');
          }
          var constExpr = this.parseExpression();
          declarations.push({ type: 'ConstantDeclaration', name: constNameTok.value, value: constExpr, line: constNameTok.line });
          if (this.match(TOKEN_TYPES.PUNCTUATION, ',')) {
            continue;
          }
          this.skipNewlines();
          // En forme courte sans Début (`Constantes PI = 3.14` puis `r ← 5`), arrêter sur une affectation `←`.
          if (constOnSameLine && this.peek().type === TOKEN_TYPES.IDENTIFIER && this.peek(1).type === TOKEN_TYPES.ASSIGN) {
            break;
          }
        }
        continue;
      }
      if (this.match(TOKEN_TYPES.KEYWORD, 'VARIABLES') || this.match(TOKEN_TYPES.KEYWORD, 'VARIABLE') || this.match(TOKEN_TYPES.KEYWORD, 'VAR')) {
        this.skipNewlines();
        while (this.peek().type === TOKEN_TYPES.IDENTIFIER || (this.peek().type === TOKEN_TYPES.KEYWORD && this.peek().value === 'TABLEAU')) {
          if (this.peek().type === TOKEN_TYPES.KEYWORD && this.peek().value === 'TABLEAU') {
            declarations.push(this.parseTableauDeclaration());
          } else {
            var names = [this.expect(TOKEN_TYPES.IDENTIFIER).value];
            while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) {
              names.push(this.expect(TOKEN_TYPES.IDENTIFIER).value);
            }
            this.expect(TOKEN_TYPES.PUNCTUATION, ':');
            var typeTok = this.expect(TOKEN_TYPES.KEYWORD, undefined,
              'Erreur de syntaxe : type attendu (Entier, Reel, Chaine, Booleen) après ":".');
            declarations.push({ names: names, varType: typeTok.value });
          }
          this.skipNewlines();
        }
        continue;
      }
      if (this.peek().type === TOKEN_TYPES.KEYWORD && (this.peek().value === 'FONCTION' || this.peek().value === 'PROCEDURE')) {
        functions.push(this.parseFunctionDeclaration());
        this.skipNewlines();
        continue;
      }
      break;
    }

    // Début bloc principal
    var hasDebuter = false;
    if (this.match(TOKEN_TYPES.KEYWORD, 'DEBUT')) {
      hasDebuter = true;
      this.skipNewlines();
    }

    var statements = this.parseStatements();

    if (hasDebuter) {
      this.skipNewlines();
      this.expect(TOKEN_TYPES.KEYWORD, 'FIN', 'Erreur de syntaxe : mot-clé "Fin" attendu à la fin de l’algorithme.');
    }
    this.skipNewlines();
    if (this.peek().type !== TOKEN_TYPES.EOF) {
      var stray = this.peek();
      var strayMsg = stray.type === TOKEN_TYPES.KEYWORD && stray.value === 'FINSI'
        ? 'FinSi sans Si ouvert (un Si en ligne se ferme tout seul)'
        : '« ' + (stray.raw || stray.value) + ' » ne ferme aucun bloc ouvert';
      throw new Error('Erreur de syntaxe à la ligne ' + stray.line + ', colonne ' + stray.col + ' : ' + strayMsg + '.');
    }

    return {
      type: 'Program',
      declarations: declarations,
      functions: functions,
      body: statements
    };
  };

  /** Déclaration de fonction : `Fonction nom(p1 : Type, ...) : TypeRetour` ... `FinFonction`. */
  Parser.prototype.parseFunctionDeclaration = function () {
    var isProcedure = this.peek().type === TOKEN_TYPES.KEYWORD && this.peek().value === 'PROCEDURE';
    var fnTok = this.expect(TOKEN_TYPES.KEYWORD, isProcedure ? 'PROCEDURE' : 'FONCTION');
    var name = this.parseName(isProcedure ? 'procédure' : 'fonction');
    var params = [];
    this.expect(TOKEN_TYPES.PUNCTUATION, '(',
      'Erreur de syntaxe à la ligne ' + fnTok.line + ' : liste de paramètres attendue entre parenthèses après ' + name + '.');
    if (!(this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === ')')) {
      do {
        params.push(this.parseName('paramètre'));
        this.skipOptionalType();
      } while (this.match(TOKEN_TYPES.PUNCTUATION, ','));
    }
    this.expect(TOKEN_TYPES.PUNCTUATION, ')');
    this.skipOptionalType();
    this.skipNewlines();

    this.match(TOKEN_TYPES.KEYWORD, 'DEBUT'); // Début optionnel dans le corps
    var body = this.parseStatements();
    this.skipNewlines();
    var endWord = isProcedure ? 'PROCEDURE' : 'FONCTION';
    if (!this.match(TOKEN_TYPES.KEYWORD, 'FIN' + endWord)) {
      this.expect(TOKEN_TYPES.KEYWORD, 'FIN',
        'Erreur de syntaxe : "Fin' + (isProcedure ? 'Procédure' : 'Fonction') + '" attendu pour fermer ' + (isProcedure ? 'la procédure ' : 'la fonction ') + name + '.');
      this.expect(TOKEN_TYPES.KEYWORD, endWord);
    }
    return { type: 'FunctionDeclaration', name: name, params: params, body: body, isProcedure: isProcedure, line: fnTok.line };
  };

  Parser.prototype.parseStatements = function () {
    var statements = [];
    this.skipNewlines();

    while (this.pos < this.tokens.length) {
      var tok = this.peek();
      if (tok.type === TOKEN_TYPES.EOF) break;
      if (tok.type === TOKEN_TYPES.KEYWORD && ['FIN', 'FINSI', 'SINON', 'SINONSI', 'FINPOUR', 'FINTANTQUE', 'JUSQU', 'JUSQUA', 'FINFONCTION', 'FINSELON', 'FINPROCEDURE'].indexOf(tok.value) !== -1) {
        break;
      }
      // Deux mots : "FIN SI", "FIN POUR", "FIN TANT QUE", "FIN TANT-QUE", "FIN FONCTION"
      if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'FIN') {
        var next = this.peek(1);
        if (next && next.type === TOKEN_TYPES.KEYWORD && ['SI', 'POUR', 'TANT', 'TANTQUE', 'FONCTION', 'SELON', 'PROCEDURE'].indexOf(next.value) !== -1) {
          break;
        }
      }

      var stmt = this.parseStatement();
      if (stmt) statements.push(stmt);
      this.skipNewlines();
    }

    return statements;
  };

  Parser.prototype.parseStatement = function () {
    var tok = this.peek();

    // Déclaration de tableau : Tableau t[n] : Entiers
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'TABLEAU') {
      return this.parseTableauDeclaration();
    }

    // Afficher(...) / Écrire ... ; Écrire concatène, Afficher joint par des espaces
    if (tok.type === TOKEN_TYPES.KEYWORD && (tok.value === 'AFFICHER' || tok.value === 'ECRIRE')) {
      this.pos++;
      var hasParen = Boolean(this.match(TOKEN_TYPES.PUNCTUATION, '('));
      var args = [];
      if (!hasParen && (this.peek().type === TOKEN_TYPES.NEWLINE || this.peek().type === TOKEN_TYPES.EOF)) {
        args = [];
      } else {
        args.push(this.parseExpression());
        while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) {
          args.push(this.parseExpression());
        }
      }
      if (hasParen) this.expect(TOKEN_TYPES.PUNCTUATION, ')');
      var newline = !this.matchNoNewlineNote();
      return { type: 'PrintStatement', args: args, keyword: tok.value, newline: newline, line: tok.line };
    }

    // Échanger a et b
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'ECHANGER') {
      this.pos++;
      var swapA = this.parseReadTarget();
      this.expect(TOKEN_TYPES.KEYWORD, 'ET', 'Erreur de syntaxe à la ligne ' + tok.line + ' : « Échanger a et b » attendu (mot « et » entre les deux éléments).');
      var swapB = this.parseReadTarget();
      return { type: 'SwapStatement', a: swapA, b: swapB, line: tok.line };
    }

    // Selon expr Faire ... FinSelon
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'SELON') {
      return this.parseSelon();
    }

    // Lire(x, y) ou Lire t[i] — cibles : variables simples ou éléments de tableau
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'LIRE') {
      this.pos++;
      var hasParenLire = Boolean(this.match(TOKEN_TYPES.PUNCTUATION, '('));
      var targets = [this.parseReadTarget()];
      while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) {
        targets.push(this.parseReadTarget());
      }
      if (hasParenLire) this.expect(TOKEN_TYPES.PUNCTUATION, ')');
      return { type: 'ReadStatement', targets: targets, line: tok.line };
    }

    // Si ... Alors ... [Sinon ...] FinSi   |   Si ... Alors instruction  (en ligne)
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'SI') {
      this.pos++;
      return this.parseIfAfterSi(false, tok.line);
    }

    // Pour <var> (De | ← | <- | :=) <start> A <end> [Pas <step>] Faire ... FinPour
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'POUR') {
      this.pos++;
      var loopVar = this.expect(TOKEN_TYPES.IDENTIFIER).value;
      if (!this.matchWord('DE') && !this.match(TOKEN_TYPES.ASSIGN)) {
        var curPour = this.peek();
        throw new Error('Erreur de syntaxe à la ligne ' + curPour.line + ', colonne ' + curPour.col + ' : attendu "De" ou "←" après Pour ' + loopVar + ', obtenu "' + curPour.value + '".');
      }
      var startExpr = this.parseExpression();
      this.expectWord('A');
      var endExpr = this.parseExpression();
      var stepExpr = null;
      if (this.matchWord('PAS')) {
        stepExpr = this.parseExpression();
      }
      this.expect(TOKEN_TYPES.KEYWORD, 'FAIRE');
      this.skipNewlines();
      var forBody = this.parseStatements();
      this.skipNewlines();
      if (!this.match(TOKEN_TYPES.KEYWORD, 'FINPOUR')) {
        this.expect(TOKEN_TYPES.KEYWORD, 'FIN');
        this.expect(TOKEN_TYPES.KEYWORD, 'POUR');
      }
      return {
        type: 'ForStatement',
        variable: loopVar,
        start: startExpr,
        end: endExpr,
        step: stepExpr,
        body: forBody,
        line: tok.line
      };
    }

    // Tant que <cond> Faire ... FinTantQue
    if (tok.type === TOKEN_TYPES.KEYWORD && (tok.value === 'TANT' || tok.value === 'TANTQUE')) {
      this.pos++;
      if (tok.value === 'TANT') {
        this.expect(TOKEN_TYPES.KEYWORD, 'QUE');
      }
      var whileCond = this.parseExpression();
      this.expect(TOKEN_TYPES.KEYWORD, 'FAIRE');
      this.skipNewlines();
      var whileBody = this.parseStatements();
      this.skipNewlines();
      if (!this.match(TOKEN_TYPES.KEYWORD, 'FINTANTQUE')) {
        this.expect(TOKEN_TYPES.KEYWORD, 'FIN');
        if (this.match(TOKEN_TYPES.KEYWORD, 'TANT')) {
          this.match(TOKEN_TYPES.KEYWORD, 'QUE');
        } else {
          this.expect(TOKEN_TYPES.KEYWORD, 'TANTQUE');
        }
      }
      return { type: 'WhileStatement', condition: whileCond, body: whileBody, line: tok.line };
    }

    // Répéter ... Jusqu'à <cond> (arrêt quand la condition est vraie)
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'REPETER') {
      this.pos++;
      this.skipNewlines();
      var repeatBody = this.parseStatements();
      this.skipNewlines();
      if (!this.match(TOKEN_TYPES.KEYWORD, 'JUSQUA')) {
        this.expect(TOKEN_TYPES.KEYWORD, 'JUSQU',
          'Erreur de syntaxe à la ligne ' + tok.line + ' : "Jusqu\'à" attendu pour fermer le Répéter.');
      }
      var repeatCond = this.parseExpression();
      return { type: 'RepeatStatement', condition: repeatCond, body: repeatBody, line: tok.line };
    }

    // SortirDeBoucle : sortie anticipée de la boucle englobante
    if (tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'SORTIRDEBOUCLE') {
      this.pos++;
      return { type: 'BreakStatement', line: tok.line };
    }

    // Retourner / Renvoyer <expr>
    if (tok.type === TOKEN_TYPES.KEYWORD && (tok.value === 'RETOURNER' || tok.value === 'RENVOYER')) {
      this.pos++;
      var nextAfterReturn = this.peek();
      var bareReturn = nextAfterReturn.type === TOKEN_TYPES.NEWLINE || nextAfterReturn.type === TOKEN_TYPES.EOF ||
        (nextAfterReturn.type === TOKEN_TYPES.PUNCTUATION && nextAfterReturn.value === ';');
      var retValue = bareReturn ? null : this.parseExpression();
      return { type: 'ReturnStatement', value: retValue, line: tok.line };
    }

    // Affectation indexée : t[i] <- ... ou m[i][j] <- ...
    if (tok.type === TOKEN_TYPES.IDENTIFIER) {
      var nextTok = this.peek(1);
      if (nextTok.type === TOKEN_TYPES.PUNCTUATION && nextTok.value === '[') {
        this.pos++;
        var indices = this.parseIndexList();
        var afterTok = this.peek();
        if (afterTok.type === TOKEN_TYPES.ASSIGN || (afterTok.type === TOKEN_TYPES.OPERATOR && afterTok.value === '=')) {
          this.pos++;
          return { type: 'IndexedAssignmentStatement', name: tok.value, indices: indices, value: this.parseExpression(), line: tok.line };
        }
        throw new Error('Erreur de syntaxe à la ligne ' + afterTok.line + ' : affectation (<-) attendue après ' + tok.value + '[…].');
      }
      if (nextTok.type === TOKEN_TYPES.ASSIGN || (nextTok.type === TOKEN_TYPES.OPERATOR && nextTok.value === '=')) {
        this.pos += 2;
        var expr = this.parseExpression();
        return { type: 'AssignmentStatement', variable: tok.value, value: expr, line: tok.line };
      }
    }

    // Expression autonome (appel de fonction, etc.)
    var loneExpr = this.parseExpression();
    return { type: 'ExpressionStatement', expression: loneExpr, line: tok.line };
  };

  /** Cible de Lire : nom [indices] — `Lire t[i]`, `Lire m[i][j]` ou `Lire x`. */
  Parser.prototype.parseReadTarget = function () {
    var tok = this.peek();
    if (tok.type !== TOKEN_TYPES.IDENTIFIER && tok.type !== TOKEN_TYPES.KEYWORD) {
      throw new Error('Erreur de syntaxe à la ligne ' + tok.line + ' : nom de variable attendu dans Lire().');
    }
    this.pos++;
    var name = tok.value;
    var indices = null;
    if (this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === '[') {
      indices = this.parseIndexList();
    }
    return { name: name, indices: indices };
  };

  /** Indices : [i], [i][j] ou [i, j] — renvoie la liste aplatie des expressions. */
  Parser.prototype.parseIndexList = function () {
    var indices = [];
    while (this.match(TOKEN_TYPES.PUNCTUATION, '[')) {
      indices.push(this.parseExpression());
      while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) {
        indices.push(this.parseExpression());
      }
      this.expect(TOKEN_TYPES.PUNCTUATION, ']');
    }
    return indices;
  };

  /** Reconnaît « (sans saut de ligne) » après un Écrire ; renvoie vrai si consommé. */
  Parser.prototype.matchNoNewlineNote = function () {
    var open = this.peek();
    if (!(open.type === TOKEN_TYPES.PUNCTUATION && open.value === '(')) return false;
    var words = ['SANS', 'SAUT', 'DE', 'LIGNE'];
    for (var w = 0; w < words.length; w++) {
      var t = this.peek(1 + w);
      if (!((t.type === TOKEN_TYPES.IDENTIFIER || t.type === TOKEN_TYPES.KEYWORD) && normalizeKeyword(t.value) === words[w])) return false;
    }
    var close = this.peek(5);
    if (!(close.type === TOKEN_TYPES.PUNCTUATION && close.value === ')')) return false;
    this.pos += 6;
    return true;
  };

  /** Prochain jeton, hors retours à la ligne, est-il Sinon / SinonSi ? (n'avance pas) */
  Parser.prototype.peekElse = function () {
    var i = this.pos;
    while (this.tokens[i] && (this.tokens[i].type === TOKEN_TYPES.NEWLINE ||
           (this.tokens[i].type === TOKEN_TYPES.PUNCTUATION && this.tokens[i].value === ';'))) i++;
    var t = this.tokens[i];
    return Boolean(t && t.type === TOKEN_TYPES.KEYWORD && (t.value === 'SINON' || t.value === 'SINONSI'));
  };

  Parser.prototype.matchFinSi = function () {
    if (this.match(TOKEN_TYPES.KEYWORD, 'FINSI')) return true;
    var a = this.peek(), b = this.peek(1);
    if (a.type === TOKEN_TYPES.KEYWORD && a.value === 'FIN' && b.type === TOKEN_TYPES.KEYWORD && b.value === 'SI') {
      this.pos += 2;
      return true;
    }
    return false;
  };

  /**
   * Après « Si » : condition, Alors, puis bloc (retour à la ligne après Alors, fermé par FinSi)
   * ou instruction unique en ligne (le Si se ferme seul).
   * sharedFinSi : le Si fait partie d'une chaîne « Sinon Si » dont le FinSi appartient au Si de tête.
   */
  Parser.prototype.parseIfAfterSi = function (sharedFinSi, line) {
    var condition = this.parseExpression();
    this.expect(TOKEN_TYPES.KEYWORD, 'ALORS');
    var after = this.peek();
    var inline = !(after.type === TOKEN_TYPES.NEWLINE || after.type === TOKEN_TYPES.EOF ||
                   (after.type === TOKEN_TYPES.PUNCTUATION && after.value === ';'));
    var thenBranch, elseBranch = null;

    if (!inline) {
      this.blockIfDepth++;
      this.skipNewlines();
      thenBranch = this.parseStatements();
      this.skipNewlines();
      if (this.peekElse()) {
        this.skipNewlines();
        elseBranch = this.parseElse(true);
      }
      this.blockIfDepth--;
      if (!sharedFinSi) {
        this.skipNewlines();
        if (!this.matchFinSi()) {
          var cur = this.peek();
          throw new Error('Erreur de syntaxe à la ligne ' + cur.line + ', colonne ' + cur.col + ' : FinSi attendu pour fermer le Si de la ligne ' + line + ', obtenu "' + cur.value + '".');
        }
      }
    } else {
      thenBranch = [this.parseStatement()];
      if (this.peekElse()) {
        this.skipNewlines();
        // Dans une chaîne SinonSi, le FinSi appartient au Si de tête (sharedFinSi) : le Sinon ne le consomme pas.
        elseBranch = this.parseElse(sharedFinSi);
      }
      if (this.blockIfDepth === 0) {
        // FinSi immédiat toléré après un Si en ligne (jamais à l'intérieur d'un Si en bloc)
        var save = this.pos;
        this.skipNewlines();
        if (!this.matchFinSi()) this.pos = save;
      }
    }
    return { type: 'IfStatement', condition: condition, thenBranch: thenBranch, elseBranch: elseBranch, line: line };
  };

  /** Branche Sinon / SinonSi / Sinon Si ; le jeton courant est Sinon ou SinonSi. */
  Parser.prototype.parseElse = function (parentIsBlock) {
    var t = this.tokens[this.pos++];
    var siTok = null;
    if (t.value === 'SINONSI') {
      siTok = t;
    } else if (this.peek().type === TOKEN_TYPES.KEYWORD && this.peek().value === 'SI') {
      siTok = this.tokens[this.pos++];
    }
    if (siTok) {
      return [this.parseIfAfterSi(parentIsBlock, siTok.line)];
    }
    var next = this.peek();
    if (next.type === TOKEN_TYPES.NEWLINE || next.type === TOKEN_TYPES.EOF) {
      this.skipNewlines();
      // Sinon en bloc dont le FinSi est encore dû : un Si en ligne imbriqué ne doit pas l'avaler.
      if (!parentIsBlock) this.blockIfDepth++;
      var block = this.parseStatements();
      if (!parentIsBlock) this.blockIfDepth--;
      if (!parentIsBlock) {
        this.skipNewlines();
        if (!this.matchFinSi()) {
          var cur = this.peek();
          throw new Error('Erreur de syntaxe à la ligne ' + cur.line + ', colonne ' + cur.col + ' : FinSi attendu pour fermer le Sinon de la ligne ' + t.line + ', obtenu "' + cur.value + '".');
        }
      }
      return block;
    }
    return [this.parseStatement()]; // Sinon instruction (en ligne)
  };

  /** Selon expr [Faire] / v1[, v2] : instr / Sinon [:] instr / FinSelon */
  Parser.prototype.parseSelon = function () {
    var selTok = this.expect(TOKEN_TYPES.KEYWORD, 'SELON');
    var subject = this.parseExpression();
    this.match(TOKEN_TYPES.KEYWORD, 'FAIRE');
    this.skipNewlines();
    var cases = [];
    var elseBody = null;
    while (true) {
      this.skipNewlines();
      var t = this.peek();
      if (t.type === TOKEN_TYPES.EOF) {
        throw new Error('Erreur de syntaxe à la ligne ' + selTok.line + ' : FinSelon attendu pour fermer le Selon.');
      }
      if (t.type === TOKEN_TYPES.KEYWORD && t.value === 'FINSELON') { this.pos++; break; }
      if (t.type === TOKEN_TYPES.KEYWORD && t.value === 'FIN' && this.peek(1).type === TOKEN_TYPES.KEYWORD && this.peek(1).value === 'SELON') {
        this.pos += 2;
        break;
      }
      if (t.type === TOKEN_TYPES.KEYWORD && t.value === 'SINON') {
        this.pos++;
        this.match(TOKEN_TYPES.PUNCTUATION, ':');
        elseBody = this.parseCaseBody();
        continue;
      }
      var values = [this.parseExpression()];
      while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) values.push(this.parseExpression());
      this.expect(TOKEN_TYPES.PUNCTUATION, ':',
        'Erreur de syntaxe à la ligne ' + t.line + ' : « : » attendu après la ou les valeurs du cas.');
      cases.push({ values: values, body: this.parseCaseBody(), line: t.line });
    }
    return { type: 'SelonStatement', subject: subject, cases: cases, elseBody: elseBody, line: selTok.line };
  };

  /** Une ligne est-elle une étiquette de cas (« v1, v2 : ») ? Les instructions n'ont pas de « : » seul. */
  Parser.prototype.atCaseLabel = function () {
    var i = this.pos, depth = 0;
    var first = this.tokens[i];
    if (!first || first.type === TOKEN_TYPES.NEWLINE || first.type === TOKEN_TYPES.EOF) return false;
    if (first.type === TOKEN_TYPES.KEYWORD && ['SINON', 'FINSELON', 'FIN'].indexOf(first.value) !== -1) return true;
    if (first.type === TOKEN_TYPES.KEYWORD && first.value !== 'VRAI' && first.value !== 'FAUX') return false;
    for (; this.tokens[i] && this.tokens[i].type !== TOKEN_TYPES.NEWLINE && this.tokens[i].type !== TOKEN_TYPES.EOF; i++) {
      var tk = this.tokens[i];
      if (tk.type === TOKEN_TYPES.PUNCTUATION) {
        if (tk.value === '(' || tk.value === '[') depth++;
        else if (tk.value === ')' || tk.value === ']') depth--;
        else if (tk.value === ':' && depth === 0) return true;
      }
    }
    return false;
  };

  /** Corps d'un cas : instruction en ligne, ou bloc jusqu'à la prochaine étiquette. */
  Parser.prototype.parseCaseBody = function () {
    var next = this.peek();
    if (!(next.type === TOKEN_TYPES.NEWLINE || next.type === TOKEN_TYPES.EOF)) {
      return [this.parseStatement()];
    }
    var body = [];
    this.skipNewlines();
    while (this.peek().type !== TOKEN_TYPES.EOF && !this.atCaseLabel()) {
      body.push(this.parseStatement());
      this.skipNewlines();
    }
    return body;
  };

  Parser.prototype.parseExpression = function () {
    return this.parseLogicalOr();
  };

  Parser.prototype.parseLogicalOr = function () {
    var left = this.parseLogicalAnd();
    while (this.peek().type === TOKEN_TYPES.KEYWORD && this.peek().value === 'OU') {
      var opTok = this.tokens[this.pos++];
      var right = this.parseLogicalAnd();
      left = { type: 'BinaryExpression', operator: 'OU', left: left, right: right, line: opTok.line };
    }
    return left;
  };

  Parser.prototype.parseLogicalAnd = function () {
    var left = this.parseComparison();
    while (this.peek().type === TOKEN_TYPES.KEYWORD && this.peek().value === 'ET') {
      var opTok = this.tokens[this.pos++];
      var right = this.parseComparison();
      left = { type: 'BinaryExpression', operator: 'ET', left: left, right: right, line: opTok.line };
    }
    return left;
  };

  Parser.prototype.parseComparison = function () {
    var left = this.parseAdditive();
    var tok = this.peek();
    var isComp = tok.type === TOKEN_TYPES.OPERATOR && ['=', '==', '!=', '<>', '<', '<=', '>', '>='].indexOf(tok.value) !== -1;
    if (isComp) {
      var opTok = this.tokens[this.pos++];
      var op = opTok.value === '<>' ? '!=' : (opTok.value === '=' ? '==' : opTok.value);
      var right = this.parseAdditive();
      left = { type: 'BinaryExpression', operator: op, left: left, right: right, line: opTok.line };
    }
    return left;
  };

  Parser.prototype.parseAdditive = function () {
    var left = this.parseMultiplicative();
    while (true) {
      var tok = this.peek();
      if (tok.type === TOKEN_TYPES.OPERATOR && (tok.value === '+' || tok.value === '-' || tok.value === '&')) {
        this.pos++;
        var right = this.parseMultiplicative();
        left = { type: 'BinaryExpression', operator: tok.value, left: left, right: right, line: tok.line };
      } else {
        break;
      }
    }
    return left;
  };

  Parser.prototype.parseMultiplicative = function () {
    var left = this.parseUnary();
    while (true) {
      var tok = this.peek();
      var isMul = (tok.type === TOKEN_TYPES.OPERATOR && (tok.value === '*' || tok.value === '/' || tok.value === '%')) ||
                  (tok.type === TOKEN_TYPES.KEYWORD && (tok.value === 'MOD' || tok.value === 'DIV'));
      if (isMul) {
        this.pos++;
        var right = this.parseUnary();
        var op = tok.value === 'MOD' ? 'MOD' : (tok.value === 'DIV' ? 'DIV' : tok.value);
        left = { type: 'BinaryExpression', operator: op, left: left, right: right, line: tok.line };
      } else {
        break;
      }
    }
    return left;
  };

  Parser.prototype.parseUnary = function () {
    var tok = this.peek();
    if ((tok.type === TOKEN_TYPES.KEYWORD && tok.value === 'NON') || (tok.type === TOKEN_TYPES.OPERATOR && tok.value === '-')) {
      this.pos++;
      var arg = this.parseUnary();
      return { type: 'UnaryExpression', operator: tok.value, argument: arg, line: tok.line };
    }
    return this.parsePrimary();
  };

  Parser.prototype.parsePrimary = function () {
    var tok = this.peek();

    if (tok.type === TOKEN_TYPES.NUMBER || tok.type === TOKEN_TYPES.STRING || tok.type === TOKEN_TYPES.BOOLEAN) {
      this.pos++;
      return { type: 'Literal', value: tok.value, line: tok.line };
    }

    if (tok.type === TOKEN_TYPES.IDENTIFIER) {
      this.pos++;

      // Appel de fonction : nom(arguments)
      if (this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === '(') {
        this.pos++;
        var args = [];
        if (!(this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === ')')) {
          args.push(this.parseExpression());
          while (this.match(TOKEN_TYPES.PUNCTUATION, ',')) {
            args.push(this.parseExpression());
          }
        }
        this.expect(TOKEN_TYPES.PUNCTUATION, ')');
        return { type: 'CallExpression', name: tok.value, args: args, line: tok.line };
      }

      // Indexation : t[i] ou m[i][j]
      if (this.peek().type === TOKEN_TYPES.PUNCTUATION && this.peek().value === '[') {
        var indices = this.parseIndexList();
        return { type: 'IndexExpression', name: tok.value, indices: indices, line: tok.line };
      }

      return { type: 'Identifier', name: tok.value, line: tok.line };
    }

    if (tok.type === TOKEN_TYPES.PUNCTUATION && tok.value === '(') {
      this.pos++;
      var expr = this.parseExpression();
      this.expect(TOKEN_TYPES.PUNCTUATION, ')');
      return expr;
    }

    throw new Error('Erreur de syntaxe à la ligne ' + tok.line + ', colonne ' + tok.col + ' : expression inattendue "' + tok.value + '"');
  };

  // =========================================================================
  // 3. INTERPRÉTEUR (Évaluation de l'AST)
  // =========================================================================

  /** L'entrée standard devient une suite de valeurs séparées par des espaces. */
  function parseStdinTokens(input) {
    if (!input || typeof input !== 'string') return [];
    var s = String(input).replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    return s.length > 0 ? s.split(/\s+/) : [];
  }

  function parseTokenValue(raw) {
    var trimmed = raw.trim();
    if (/^-?\d+$/.test(trimmed)) return parseInt(trimmed, 10);
    if (/^-?\d+\.\d+$/.test(trimmed)) return parseFloat(trimmed);
    return raw;
  }

  /** Reste conforme à la relation dividende = (DIV) × diviseur + reste. */
  function floorMod(left, right) {
    return left - Math.floor(left / right) * right;
  }

  function BreakSignal() {}
  function ReturnSignal(value) { this.value = value; }

  function Interpreter(stdin) {
    this.scopes = [Object.create(null)];
    this.constants = Object.create(null);
    this.functions = Object.create(null);
    this.stdinTokens = parseStdinTokens(stdin);
    this.stdinIdx = 0;
    this.output = '';
    this.stepCount = 0;
    this.callDepth = 0;
  }

  Interpreter.prototype.eval = function (ast) {
    for (var f = 0; f < ast.functions.length; f++) {
      var fn = ast.functions[f];
      var key = fn.name.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(this.functions, key)) {
        throw new Error('La fonction ' + fn.name + ' est définie deux fois (ligne ' + fn.line + ').');
      }
      this.functions[key] = fn;
    }
    for (var d = 0; d < ast.declarations.length; d++) {
      const declaration = ast.declarations[d];
      if (declaration.type === 'TableauDeclaration') {
        this.execStatement(declaration);
      } else if (declaration.type === 'ConstantDeclaration') {
        const constKey = declaration.name.toLowerCase();
        this.scopes[0][constKey] = this.evalExpression(declaration.value);
        this.constants[constKey] = declaration.name;
      } else if (declaration.names) {
        // Déclaration scalaire : la variable existe dès le départ (0 ou chaîne vide).
        for (var v = 0; v < declaration.names.length; v++) {
          const isText = declaration.varType === 'CHAINE' || declaration.varType === 'CARACTERE';
          this.scopes[0][declaration.names[v].toLowerCase()] = isText ? '' : 0;
        }
      }
    }
    for (var i = 0; i < ast.body.length; i++) {
      this.execStatement(ast.body[i]);
    }
    return this.output;
  };

  Interpreter.prototype.checkLimit = function (node) {
    this.stepCount++;
    if (this.stepCount > MAX_STEPS) {
      var line = node && node.line ? (' à la ligne ' + node.line) : '';
      throw new Error('Boucle infinie détectée' + line + ' : le programme a dépassé la limite de ' + MAX_STEPS + ' étapes d’exécution.');
    }
  };

  // ---------- Portée des variables ----------

  Interpreter.prototype.lookupScope = function (name) {
    var key = name.toLowerCase();
    for (var i = this.scopes.length - 1; i >= 0; i--) {
      if (Object.prototype.hasOwnProperty.call(this.scopes[i], key)) return this.scopes[i];
    }
    return null;
  };

  Interpreter.prototype.getVariable = function (name, node) {
    var scope = this.lookupScope(name);
    if (!scope) {
      throw new Error('Variable non initialisée : "' + name + '" (ligne ' + (node ? node.line : '?') + ')');
    }
    return scope[name.toLowerCase()];
  };

  /** Écrit dans la portée qui connaît déjà la variable, sinon dans la portée courante. */
  Interpreter.prototype.setVariable = function (name, value, node) {
    var key = name.toLowerCase();
    var scope = this.lookupScope(name) || this.scopes[this.scopes.length - 1];
    if (scope === this.scopes[0] && Object.prototype.hasOwnProperty.call(this.constants, key)) {
      var lineMsg = node && node.line ? ' (ligne ' + node.line + ')' : '';
      throw new Error('Impossible de modifier la constante « ' + this.constants[key] + ' »' + lineMsg + '.');
    }
    scope[key] = value;
  };

  // ---------- Tableaux ----------

  Interpreter.prototype.declareArray = function (stmt) {
    var sizes = [];
    var bases = [];
    var total = 1;
    for (var i = 0; i < stmt.dims.length; i++) {
      var dim = stmt.dims[i];
      var lo = 0, size;
      if (dim.lo) {
        lo = this.evalExpression(dim.lo);
        var hi = this.evalExpression(dim.hi);
        if (typeof lo !== 'number' || !Number.isInteger(lo) || typeof hi !== 'number' || !Number.isInteger(hi)) {
          throw new Error('Les bornes du tableau ' + stmt.name + ' doivent être des entiers (ligne ' + stmt.line + ').');
        }
        size = hi - lo + 1;
      } else {
        size = this.evalExpression(dim.hi);
        if (typeof size !== 'number' || !Number.isInteger(size)) {
          throw new Error('La taille du tableau ' + stmt.name + ' doit être un entier (ligne ' + stmt.line + ').');
        }
      }
      if (size < 0) {
        throw new Error('La taille du tableau ' + stmt.name + ' ne peut pas être négative (ligne ' + stmt.line + ').');
      }
      if (size > MAX_DIMENSION) {
        throw new Error('Dimension trop grande pour le tableau ' + stmt.name + ' : ' + size + ' (maximum ' + MAX_DIMENSION + ').');
      }
      sizes.push(size);
      bases.push(lo);
      total *= size;
    }
    if (total > MAX_ARRAY_CELLS) {
      throw new Error('Tableau ' + stmt.name + ' trop grand : ' + total + ' cases (maximum ' + MAX_ARRAY_CELLS + ').');
    }
    function withBase(arr, base) {
      Object.defineProperty(arr, 'base', { value: base, enumerable: false });
      return arr;
    }
    var value;
    if (sizes.length === 1) {
      value = withBase(new Array(sizes[0]).fill(0), bases[0]);
    } else {
      value = [];
      for (var r = 0; r < sizes[0]; r++) {
        value.push(withBase(new Array(sizes[1]).fill(0), bases[1]));
      }
      withBase(value, bases[0]);
    }
    this.scopes[this.scopes.length - 1][stmt.name.toLowerCase()] = value;
  };

  /** Résout les indices : renvoie {container, index} pour la dernière dimension. */
  Interpreter.prototype.resolveIndex = function (name, indices, node) {
    var current = this.getVariable(name, node);
    for (var i = 0; i < indices.length; i++) {
      var index = this.evalExpression(indices[i]);
      if (typeof index !== 'number' || !Number.isInteger(index)) {
        throw new Error('L’indice de ' + name + ' doit être un entier (ligne ' + (node ? node.line : '?') + ').');
      }
      var base = 0;
      if (Array.isArray(current)) {
        base = current.base || 0;
        if (index < base || index >= base + current.length) {
          throw new Error('Indice ' + index + ' hors des limites du tableau ' + name + ' (' + base + ' à ' + (base + current.length - 1) + ') à la ligne ' + (node ? node.line : '?') + '.');
        }
      } else if (typeof current === 'string') {
        if (index < 0 || index >= current.length) {
          throw new Error('Indice ' + index + ' hors des limites de la chaîne ' + name + ' (0 à ' + (current.length - 1) + ') à la ligne ' + (node ? node.line : '?') + '.');
        }
      } else {
        throw new Error('Seuls un tableau ou une chaîne s’indexent : ' + name + ' (ligne ' + (node ? node.line : '?') + ').');
      }
      if (i === indices.length - 1) {
        return { container: current, index: index - base, isString: typeof current === 'string' };
      }
      current = current[index - base];
    }
    return null;
  };

  Interpreter.prototype.readIndex = function (name, indices, node) {
    var spot = this.resolveIndex(name, indices, node);
    return spot.container[spot.index];
  };

  Interpreter.prototype.writeIndex = function (name, indices, value, node) {
    var spot = this.resolveIndex(name, indices, node);
    if (spot.isString) {
      throw new Error('Une chaîne ne se modifie pas case par case : reconstruisez-la par concaténation (ligne ' + (node ? node.line : '?') + ').');
    }
    if (Array.isArray(value)) {
      throw new Error('Un tableau entier ne s’affecte pas à une case : copiez élément par élément (ligne ' + (node ? node.line : '?') + ').');
    }
    spot.container[spot.index] = value;
  };

  /** Lit une cible {name, indices|null} (variable ou case de tableau). */
  Interpreter.prototype.readTarget = function (target, node) {
    return target.indices ? this.readIndex(target.name, target.indices, node) : this.getVariable(target.name, node);
  };

  Interpreter.prototype.writeTarget = function (target, value, node) {
    if (target.indices) this.writeIndex(target.name, target.indices, value, node);
    else this.setVariable(target.name, value, node);
  };

  // ---------- Instructions ----------

  Interpreter.prototype.execStatement = function (stmt) {
    this.checkLimit(stmt);

    switch (stmt.type) {
      case 'TableauDeclaration':
        this.declareArray(stmt);
        break;

      case 'PrintStatement':
        var parts = [];
        for (var i = 0; i < stmt.args.length; i++) {
          var printed = this.evalExpression(stmt.args[i]);
          if (Array.isArray(printed)) {
            throw new Error('Un tableau ne s’affiche pas directement : parcourez ses éléments (ligne ' + stmt.line + ').');
          }
          parts.push(printed);
        }
        // Écrire concatène ; Afficher (héritage du catalogue) joint par des espaces.
        this.appendOutput(parts.join(stmt.keyword === 'ECRIRE' ? '' : ' ') + (stmt.newline === false ? '' : '\n'));
        break;

      case 'SwapStatement':
        var swapValA = this.readTarget(stmt.a, stmt);
        var swapValB = this.readTarget(stmt.b, stmt);
        this.writeTarget(stmt.a, swapValB, stmt);
        this.writeTarget(stmt.b, swapValA, stmt);
        break;

      case 'SelonStatement':
        var subject = this.evalExpression(stmt.subject);
        var chosen = null;
        for (var ci = 0; ci < stmt.cases.length && chosen === null; ci++) {
          for (var cv = 0; cv < stmt.cases[ci].values.length; cv++) {
            if (this.evalExpression(stmt.cases[ci].values[cv]) === subject) { chosen = stmt.cases[ci].body; break; }
          }
        }
        if (chosen === null) chosen = stmt.elseBody;
        if (chosen) {
          for (var cb = 0; cb < chosen.length; cb++) this.execStatement(chosen[cb]);
        }
        break;

      case 'ReadStatement':
        for (var j = 0; j < stmt.targets.length; j++) {
          var target = stmt.targets[j];
          if (this.stdinIdx >= this.stdinTokens.length) {
            throw new Error('Entrée standard épuisée : plus rien à lire pour "' + target.name + '" (ligne ' + stmt.line + ').');
          }
          var parsed = parseTokenValue(this.stdinTokens[this.stdinIdx++]);
          if (target.indices) {
            this.writeIndex(target.name, target.indices, parsed, stmt);
          } else {
            this.setVariable(target.name, parsed, stmt);
          }
        }
        break;

      case 'AssignmentStatement':
        this.setVariable(stmt.variable, this.evalExpression(stmt.value), stmt);
        break;

      case 'IndexedAssignmentStatement':
        var cellValue = this.evalExpression(stmt.value);
        this.writeIndex(stmt.name, stmt.indices, cellValue, stmt);
        break;

      case 'IfStatement':
        var cond = this.evalExpression(stmt.condition);
        if (cond) {
          for (var k = 0; k < stmt.thenBranch.length; k++) {
            this.execStatement(stmt.thenBranch[k]);
          }
        } else if (stmt.elseBranch) {
          for (var l = 0; l < stmt.elseBranch.length; l++) {
            this.execStatement(stmt.elseBranch[l]);
          }
        }
        break;

      case 'WhileStatement':
        while (this.evalExpression(stmt.condition)) {
          this.checkLimit(stmt);
          try {
            for (var m = 0; m < stmt.body.length; m++) {
              this.execStatement(stmt.body[m]);
            }
          } catch (err) {
            if (err instanceof BreakSignal) break;
            throw err;
          }
        }
        break;

      case 'RepeatStatement':
        do {
          this.checkLimit(stmt);
          try {
            for (var r = 0; r < stmt.body.length; r++) {
              this.execStatement(stmt.body[r]);
            }
          } catch (err) {
            if (err instanceof BreakSignal) break;
            throw err;
          }
          var repeatCond = this.evalExpression(stmt.condition);
          if (repeatCond) break; // Jusqu'à : la boucle s'arrête quand la condition devient vraie
        } while (true);
        break;

      case 'ForStatement':
        var startV = this.evalExpression(stmt.start);
        var endV = this.evalExpression(stmt.end);
        // Comme en Pascal : sans Pas explicite, la boucle est croissante et
        // ne fait aucun tour si le départ dépasse l'arrivée ; la descente
        // s'écrit « Pas -1 ».
        var stepV = stmt.step ? this.evalExpression(stmt.step) : 1;
        if (stepV === 0) {
          throw new Error('Le pas d’une boucle Pour ne peut pas être nul (ligne ' + stmt.line + ').');
        }
        var key = stmt.variable.toLowerCase();
        var scope = this.lookupScope(stmt.variable) || this.scopes[this.scopes.length - 1];
        scope[key] = startV;
        while ((stepV > 0 && scope[key] <= endV) || (stepV < 0 && scope[key] >= endV)) {
          this.checkLimit(stmt);
          try {
            for (var n = 0; n < stmt.body.length; n++) {
              this.execStatement(stmt.body[n]);
            }
          } catch (err) {
            if (err instanceof BreakSignal) break;
            throw err;
          }
          scope[key] += stepV;
        }
        break;

      case 'BreakStatement':
        throw new BreakSignal();

      case 'ReturnStatement':
        if (this.scopes.length === 1) {
          throw new Error('Retourner n’a de sens que dans une fonction (ligne ' + stmt.line + ').');
        }
        throw new ReturnSignal(stmt.value ? this.evalExpression(stmt.value) : undefined);

      case 'ExpressionStatement':
        if (stmt.expression.type === 'CallExpression') this.evalCall(stmt.expression, true);
        else this.evalExpression(stmt.expression);
        break;

      default:
        throw new Error('Instruction non reconnue : ' + stmt.type);
    }
  };

  Interpreter.prototype.appendOutput = function (text) {
    if (this.output.length + text.length > MAX_STRING_LENGTH) {
      throw new Error('Sortie trop volumineuse : l’algorithme affiche plus de ' + MAX_STRING_LENGTH + ' caractères.');
    }
    this.output += text;
  };

  // ---------- Fonctions ----------

  Interpreter.prototype.callFunction = function (name, args, node) {
    var fn = this.functions[name.toLowerCase()];
    if (!fn) return undefined; // laisse l'appelant chercher les prédéfinis
    if (args.length !== fn.params.length) {
      throw new Error('La fonction ' + fn.name + ' attend ' + fn.params.length + ' argument(s), ' + args.length + ' fourni(s) (ligne ' + (node ? node.line : '?') + ').');
    }
    if (this.callDepth + 1 > MAX_CALL_DEPTH) {
      throw new Error('Profondeur de récursion dépassée : plus de ' + MAX_CALL_DEPTH + ' appels imbriqués de ' + fn.name + ' (ligne ' + (node ? node.line : '?') + ').');
    }
    var frame = Object.create(null);
    for (var p = 0; p < fn.params.length; p++) {
      frame[fn.params[p].toLowerCase()] = args[p];
    }
    this.scopes.push(frame);
    this.callDepth++;
    var result;
    var fellThrough = true;
    try {
      for (var s = 0; s < fn.body.length; s++) {
        this.execStatement(fn.body[s]);
      }
    } catch (err) {
      if (err instanceof ReturnSignal) {
        result = err.value;
        fellThrough = false;
      } else if (err instanceof BreakSignal) {
        throw new Error('SortirDeBoucle utilisé hors d’une boucle dans ' + fn.name + ' (ligne ' + (node ? node.line : '?') + ').');
      } else {
        throw err;
      }
    } finally {
      this.scopes.pop();
      this.callDepth--;
    }
    if (fn.isProcedure) return undefined;
    if (fellThrough) {
      throw new Error('La fonction ' + fn.name + ' ne renvoie aucune valeur : une instruction Retourner manque (ligne ' + fn.line + ').');
    }
    if (result === undefined) {
      throw new Error('La fonction ' + fn.name + ' doit renvoyer une valeur : Retourner sans valeur n’est permis que dans une procédure (ligne ' + fn.line + ').');
    }
    return result;
  };

  Interpreter.prototype.callBuiltin = function (name, args, node) {
    var key = normalizeKeyword(name);
    if (key === 'LONGUEUR') {
      if (args.length !== 1) {
        throw new Error('Longueur attend un seul argument (ligne ' + (node ? node.line : '?') + ').');
      }
      var arg = args[0];
      if (typeof arg === 'string' || Array.isArray(arg)) return arg.length;
      throw new Error('Longueur attend une chaîne ou un tableau (ligne ' + (node ? node.line : '?') + ').');
    }
    if (key === 'FORMATER') {
      if (args.length !== 2) {
        throw new Error('Formater attend un nombre et un nombre de décimales (ligne ' + (node ? node.line : '?') + ').');
      }
      var number = args[0];
      var decimals = args[1];
      if (typeof number !== 'number' || typeof decimals !== 'number' || !Number.isInteger(decimals) || decimals < 0 || decimals > 12) {
        throw new Error('Formater(nombre, décimales) : décimales de 0 à 12 (ligne ' + (node ? node.line : '?') + ').');
      }
      return number.toFixed(decimals);
    }
    if (key === 'ABS') {
      if (args.length !== 1 || typeof args[0] !== 'number') {
        throw new Error('Abs attend un nombre (ligne ' + (node ? node.line : '?') + ').');
      }
      return Math.abs(args[0]);
    }
    return undefined;
  };

  /** Appel de fonction ou de procédure. asStatement : appel en tant qu'instruction (procédure admise). */
  Interpreter.prototype.evalCall = function (expr, asStatement) {
    var args = [];
    for (var a = 0; a < expr.args.length; a++) {
      args.push(this.evalExpression(expr.args[a]));
    }
    var userFn = this.functions[expr.name.toLowerCase()];
    if (userFn) {
      if (userFn.isProcedure && !asStatement) {
        throw new Error('La procédure ' + userFn.name + ' ne renvoie pas de valeur : elle s’appelle seule sur sa ligne, pas dans une expression (ligne ' + expr.line + ').');
      }
      return this.callFunction(expr.name, args, expr);
    }
    var key = normalizeKeyword(expr.name);
    if (key !== 'LONGUEUR' && key !== 'FORMATER' && key !== 'ABS') {
      throw new Error('Fonction inconnue : "' + expr.name + '" (ligne ' + expr.line + ').');
    }
    return this.callBuiltin(expr.name, args, expr);
  };

  // ---------- Expressions ----------

  Interpreter.prototype.evalExpression = function (expr) {
    switch (expr.type) {
      case 'Literal':
        return expr.value;

      case 'Identifier':
        return this.getVariable(expr.name, expr);

      case 'IndexExpression':
        return this.readIndex(expr.name, expr.indices, expr);

      case 'CallExpression':
        return this.evalCall(expr, false);

      case 'UnaryExpression':
        var arg = this.evalExpression(expr.argument);
        if (expr.operator === 'NON') return !arg;
        if (expr.operator === '-') return -arg;
        throw new Error('Opérateur unaire inconnu : ' + expr.operator);

      case 'BinaryExpression': {
        // ET et OU sont paresseux : la seconde opérande n'est évaluée que
        // si la première ne suffit pas à conclure (condition de garde).
        if (expr.operator === 'ET') {
          var leftEt = this.evalExpression(expr.left);
          if (!leftEt) return false;
          return Boolean(this.evalExpression(expr.right));
        }
        if (expr.operator === 'OU') {
          var leftOu = this.evalExpression(expr.left);
          if (leftOu) return true;
          return Boolean(this.evalExpression(expr.right));
        }
        var left = this.evalExpression(expr.left);
        var right = this.evalExpression(expr.right);
        switch (expr.operator) {
          case '+':
            if (Array.isArray(left) || Array.isArray(right)) {
              throw new Error('Un tableau ne se concatène pas : parcourez ses éléments (ligne ' + expr.line + ').');
            }
            this.guardString(left, right, expr.line);
            return typeof left === 'string' || typeof right === 'string' ? (String(left) + String(right)) : (left + right);
          case '&':
            if (Array.isArray(left) || Array.isArray(right)) {
              throw new Error('Un tableau ne se concatène pas : parcourez ses éléments (ligne ' + expr.line + ').');
            }
            this.guardString(left, right, expr.line);
            return String(left) + String(right);
          case '-':
            return left - right;
          case '*':
            return left * right;
          case '/':
            if (right === 0) throw new Error('Division par zéro à la ligne ' + expr.line);
            return left / right;
          case 'DIV':
            if (right === 0) throw new Error('Division entière par zéro à la ligne ' + expr.line);
            return Math.floor(left / right);
          case '%':
          case 'MOD':
            if (right === 0) throw new Error('Modulo par zéro à la ligne ' + expr.line);
            return floorMod(left, right);
          case '==':
            return left === right;
          case '!=':
            return left !== right;
          case '<':
            return left < right;
          case '<=':
            return left <= right;
          case '>':
            return left > right;
          case '>=':
            return left >= right;
          default:
            throw new Error('Opérateur binaire non supporté : ' + expr.operator);
        }
      }

      default:
        throw new Error('Expression inconnue : ' + expr.type);
    }
  };

  /** Une chaîne construite ne dépasse jamais MAX_STRING_LENGTH caractères. */
  Interpreter.prototype.guardString = function (left, right, line) {
    var total = (typeof left === 'string' ? left.length : String(left).length) +
                (typeof right === 'string' ? right.length : String(right).length);
    if (total > MAX_STRING_LENGTH) {
      throw new Error('Chaîne trop longue : plus de ' + MAX_STRING_LENGTH + ' caractères (ligne ' + line + ').');
    }
  };

  // =========================================================================
  // 4. API PUBLIQUE DU MOTEUR
  // =========================================================================

  function execute(code, stdin, options) {
    var startTime = Date.now();
    try {
      var lexer = new Lexer(code);
      var tokens = lexer.tokenize();
      var parser = new Parser(tokens);
      var ast = parser.parse();
      var interpreter = new Interpreter(stdin);
      var output = interpreter.eval(ast);
      var elapsed = (Date.now() - startTime) / 1000;

      return Promise.resolve(createResult({
        status: 'success',
        stdout: output,
        stderr: '',
        compileError: '',
        exitCode: 0,
        executionTime: elapsed,
        provenance: 'browser',
        provider: 'Interpréteur Pseudo-code (Navigateur)',
        userMessage: 'Algorithme exécuté avec succès.'
      }));
    } catch (err) {
      var elapsedErr = (Date.now() - startTime) / 1000;
      var msg = err instanceof BreakSignal ? 'SortirDeBoucle utilisé hors d’une boucle.' : (err && err.message ? err.message : String(err));
      var isSyntax = msg.indexOf('Erreur de syntaxe') !== -1 || msg.indexOf('Erreur lexicale') !== -1;

      return Promise.resolve(createResult({
        status: isSyntax ? 'compile_error' : 'runtime_error',
        stdout: '',
        stderr: isSyntax ? '' : msg,
        compileError: isSyntax ? msg : '',
        exitCode: 1,
        executionTime: elapsedErr,
        provenance: 'browser',
        provider: 'Interpréteur Pseudo-code (Navigateur)',
        userMessage: isSyntax ? 'Erreur dans la structure de l’algorithme.' : 'Erreur lors de l’exécution du pseudo-code.'
      }));
    }
  }

  return {
    Lexer: Lexer,
    Parser: Parser,
    Interpreter: Interpreter,
    execute: execute,
    LIMITS: {
      MAX_STEPS: MAX_STEPS,
      MAX_CALL_DEPTH: MAX_CALL_DEPTH,
      MAX_ARRAY_CELLS: MAX_ARRAY_CELLS,
      MAX_DIMENSION: MAX_DIMENSION,
      MAX_STRING_LENGTH: MAX_STRING_LENGTH
    }
  };
});

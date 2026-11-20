/*
 * Coloration statique des blocs de pseudo-code des cours (W0.3).
 *
 * Transforme chaque <div class="pseudo"> (lignes séparées par <br>, indentation par &nbsp;)
 * en <pre class="pseudo" role="region" aria-label="Pseudo-code"> dont le texte est découpé
 * en <span class="k|t|s|n|c|o"> (mot-clé, type, chaîne, nombre, commentaire, opérateur).
 * Les éléments en ligne du markup (<b>, <em>) sont conservés autour des jetons.
 *
 * Sans Monaco, sans réseau. Dépend de window.PseudoGrammar (assets/js/pseudo-grammar.js),
 * chargé avant ce fichier. Idempotent : un bloc déjà traité n'est pas retraité.
 */
(function () {
  'use strict';

  var CLASS_BY_TYPE = { keyword: 'k', type: 't', string: 's', number: 'n', comment: 'c', operator: 'o' };
  var MARK = 'data-pseudo-highlighted';

  /** Découpe le contenu d'un bloc en lignes de morceaux {text, owner} (owner = élément inline ou null). */
  function readLines(block) {
    var lines = [[]];
    Array.prototype.forEach.call(block.childNodes, function (node) {
      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
        lines.push([]);
      } else if (node.nodeType === Node.TEXT_NODE) {
        lines[lines.length - 1].push({ text: node.nodeValue, owner: null });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        lines[lines.length - 1].push({ text: node.textContent, owner: node });
      }
    });
    return lines;
  }

  /**
   * Normalise une ligne comme le rendu HTML : retours et tabulations deviennent des espaces,
   * les espaces répétés se réduisent, l'indentation source du début et de la fin est retirée.
   * Les espaces insécables (&nbsp;, indentation voulue) sont conservés.
   */
  function normalizeLine(pieces) {
    pieces.forEach(function (piece) {
      piece.text = piece.text.replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ');
    });
    for (var i = 0; i < pieces.length; i++) {
      while (pieces[i].text.charAt(0) === ' ') pieces[i].text = pieces[i].text.slice(1);
      if (pieces[i].text.length) break;
    }
    for (var j = pieces.length - 1; j >= 0; j--) {
      while (pieces[j].text.slice(-1) === ' ') pieces[j].text = pieces[j].text.slice(0, -1);
      if (pieces[j].text.length) break;
    }
    pieces.forEach(function (piece) {
      piece.text = piece.text.replace(/ /g, ' ');
    });
    return pieces;
  }

  /** Construit les nœuds d'une ligne à partir des jetons de PseudoGrammar.tokenizeLine. */
  function renderLine(pieces, state, PG, frag) {
    var text = '';
    var owners = [];
    pieces.forEach(function (piece) {
      text += piece.text;
      for (var k = 0; k < piece.text.length; k++) owners.push(piece.owner);
    });

    // Morceaux {node, owner} : le titre en gras (<b>) reste du texte simple, non coloré.
    var parts = [];
    var pos = 0;
    PG.tokenizeLine(text, state).forEach(function (tok) {
      var end = pos + tok.text.length;
      var i = pos;
      while (i < end) {
        var owner = owners[i];
        var j = i;
        while (j < end && owners[j] === owner) j += 1;
        var piece = text.slice(i, j);
        var cls = owner && owner.tagName === 'B' ? null : CLASS_BY_TYPE[tok.type];
        var node;
        if (cls) {
          node = document.createElement('span');
          node.className = cls;
          node.textContent = piece;
        } else {
          node = document.createTextNode(piece);
        }
        parts.push({ node: node, owner: owner });
        i = j;
      }
      pos = end;
    });

    // Morceaux consécutifs d'un même élément inline regroupés dans une seule copie de cet élément.
    var current = null;
    var currentOwner = null;
    parts.forEach(function (part) {
      if (!part.owner) {
        frag.appendChild(part.node);
        current = null;
        currentOwner = null;
        return;
      }
      if (!current || part.owner !== currentOwner) {
        current = part.owner.cloneNode(false);
        frag.appendChild(current);
        currentOwner = part.owner;
      }
      current.appendChild(part.node);
    });
  }

  /** Remplace un <div class="pseudo"> par un <pre class="pseudo"> coloré. */
  function highlightBlock(div, PG) {
    var pre = document.createElement('pre');
    Array.prototype.forEach.call(div.attributes, function (attr) {
      pre.setAttribute(attr.name, attr.value);
    });
    pre.className = div.className;
    pre.setAttribute('role', 'region');
    pre.setAttribute('aria-label', 'Pseudo-code');
    pre.setAttribute('tabindex', '0');
    pre.setAttribute(MARK, '1');

    var frag = document.createDocumentFragment();
    var state = { inBlockComment: false };
    var lines = readLines(div).map(normalizeLine);
    // Un <br> final ne doit pas produire de ligne vide terminale.
    while (lines.length && lines[lines.length - 1].every(function (p) { return !p.text.length; })) lines.pop();
    lines.forEach(function (pieces, index) {
      if (index > 0) frag.appendChild(document.createTextNode('\n'));
      renderLine(pieces, state, PG, frag);
    });
    pre.appendChild(frag);
    div.parentNode.replaceChild(pre, div);
  }

  /** Colore tous les blocs .pseudo (non encore traités) sous `root`. Retourne leur nombre. */
  function highlightAll(root) {
    var PG = window.PseudoGrammar;
    if (!PG || typeof PG.tokenizeLine !== 'function') {
      console.warn('[pseudo-highlight] grammaire pseudo-code absente : coloration statique non appliquée.');
      return 0;
    }
    var blocks = (root || document).querySelectorAll('div.pseudo:not([' + MARK + '])');
    Array.prototype.forEach.call(blocks, function (div) { highlightBlock(div, PG); });
    return blocks.length;
  }

  window.PseudoHighlight = { highlightAll: highlightAll };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { highlightAll(); });
  } else {
    highlightAll();
  }
})();

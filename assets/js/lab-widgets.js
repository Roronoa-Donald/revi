/*
 * Composants d'exercice sans code (W0.7a) : ordre, association, menu fermé.
 *
 * Chaque composant remplit un champ texte existant (textarea du mode `analyse`) avec une
 * chaîne canonique. La correction serveur reste une comparaison de chaînes. Le champ texte
 * reste le repli si le composant échoue ou si JavaScript est coupé.
 *
 * Directive dans le starter : une ligne de commentaire `# @widget:<type> <JSON>`.
 * Types : order (indices 1-based séparés par une espace), assoc (`1=2 2=-`), select (texte
 * exact ou numéro 1-based si value = "index").
 *
 * API pure : parseDirective, validateSpec, initialState, serialize, deserialize.
 * API DOM : mount (navigateur uniquement ; texte inséré par nœuds texte, aucune requête réseau).
 *
 * UMD sans dépendance : module.exports sous Node, window.LabWidgets dans le navigateur.
 */
(function (globalScope, factory) {
  var api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  } else {
    globalScope.LabWidgets = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var TYPES = ['order', 'assoc', 'select'];
  var CSS_HREF = '/assets/css/lab-widgets.css';
  var DIRECTIVE_RE = /^\s*#\s*@widget:(\S*)\s*([\s\S]*)$/;
  var PLACEHOLDER_DEFAULT = 'Choisir…';
  var counter = 0;

  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }

  /** Spécification utilisable même si elle est invalide (évite les exceptions dans les fonctions pures). */
  function safeSpec(spec) {
    return isPlainObject(spec) ? spec : {};
  }

  function countOf(list) {
    return Array.isArray(list) ? list.length : 0;
  }

  function isText(v) {
    return typeof v === 'string' && v.trim() !== '';
  }

  function isCanonicalInt(s) {
    return typeof s === 'string' && /^[1-9][0-9]*$/.test(s);
  }

  function identity(n) {
    var out = [];
    for (var i = 1; i <= n; i++) out.push(i);
    return out;
  }

  function nulls(n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(null);
    return out;
  }

  /**
   * Ligne de directive. Renvoie null si la ligne n'est pas une directive, { type, spec } si elle
   * est valide, { error } si le type est inconnu ou le JSON invalide. Ne lève jamais d'exception.
   */
  function parseDirective(line) {
    if (typeof line !== 'string') return null;
    var m = DIRECTIVE_RE.exec(line);
    if (!m) return null;
    var type = m[1];
    if (TYPES.indexOf(type) === -1) {
      return { error: 'Type de widget inconnu : ' + type };
    }
    var raw = m[2] || '';
    if (raw.trim() === '') {
      return { error: 'Spécification JSON absente pour le widget ' + type };
    }
    var spec;
    try {
      spec = JSON.parse(raw);
    } catch (e) {
      return { error: 'JSON invalide pour le widget ' + type + ' : ' + e.message };
    }
    return { type: type, spec: spec };
  }

  function checkTexts(list, label, min, max, errors, distinct) {
    if (!Array.isArray(list)) {
      errors.push(label + ' doit être un tableau');
      return;
    }
    if (list.length < min || list.length > max) {
      errors.push(label + ' : entre ' + min + ' et ' + max + ' éléments attendus (' + list.length + ' reçu)');
    }
    for (var i = 0; i < list.length; i++) {
      if (!isText(list[i])) {
        errors.push(label + ' : élément ' + (i + 1) + ' vide ou non textuel');
      } else if (list[i].length > 300) {
        errors.push(label + ' : élément ' + (i + 1) + ' trop long (300 caractères maximum)');
      }
    }
    if (distinct) {
      for (var a = 0; a < list.length; a++) {
        for (var b = a + 1; b < list.length; b++) {
          if (list[a] === list[b]) {
            errors.push(label + ' : doublon « ' + list[a] + ' »');
            return;
          }
        }
      }
    }
  }

  /** Liste d'erreurs de validation (vide si la spécification est valide). */
  function validateSpec(type, spec) {
    var errors = [];
    if (TYPES.indexOf(type) === -1) {
      return ['type de widget inconnu : ' + type];
    }
    if (!isPlainObject(spec)) {
      return ['la spécification doit être un objet JSON'];
    }
    if (type === 'order') {
      checkTexts(spec.items, 'items', 2, 12, errors, false);
    } else if (type === 'assoc') {
      checkTexts(spec.left, 'left', 2, 8, errors, false);
      checkTexts(spec.right, 'right', 2, 10, errors, false);
      if (spec.allowNone !== undefined && typeof spec.allowNone !== 'boolean') {
        errors.push('allowNone doit être un booléen');
      }
    } else {
      checkTexts(spec.options, 'options', 2, 8, errors, true);
      if (spec.value !== undefined && spec.value !== 'text' && spec.value !== 'index') {
        errors.push('value doit valoir "text" ou "index"');
      }
      if (spec.placeholder !== undefined && typeof spec.placeholder !== 'string') {
        errors.push('placeholder doit être une chaîne');
      }
    }
    return errors;
  }

  /** État initial : permutation identité, aucun choix d'association, aucune option. */
  function initialState(type, spec) {
    var s = safeSpec(spec);
    if (type === 'order') return identity(countOf(s.items));
    if (type === 'assoc') return nulls(countOf(s.left));
    return null;
  }

  function serialize(type, spec, state) {
    var s = safeSpec(spec);
    if (type === 'order') {
      return Array.isArray(state) ? state.join(' ') : '';
    }
    if (type === 'assoc') {
      if (!Array.isArray(state)) return '';
      return state
        .map(function (v, i) {
          return (i + 1) + '=' + (v === null || v === undefined ? '-' : String(v));
        })
        .join(' ');
    }
    if (type === 'select') {
      if (state === null || state === undefined) return '';
      if (s.value === 'index') {
        var opts = Array.isArray(s.options) ? s.options : [];
        var idx = opts.indexOf(state);
        return idx < 0 ? '' : String(idx + 1);
      }
      return String(state);
    }
    return '';
  }

  function deserializeOrder(s, t) {
    var n = countOf(s.items);
    var initial = identity(n);
    if (t === '') return initial;
    var tokens = t.split(/\s+/);
    if (tokens.length !== n) return initial;
    var seen = {};
    var out = [];
    for (var i = 0; i < n; i++) {
      if (!isCanonicalInt(tokens[i])) return initial;
      var v = Number(tokens[i]);
      if (v < 1 || v > n || seen[v]) return initial;
      seen[v] = true;
      out.push(v);
    }
    return out;
  }

  function deserializeAssoc(s, t) {
    var nl = countOf(s.left);
    var nr = countOf(s.right);
    var allowNone = s.allowNone !== false;
    var initial = nulls(nl);
    if (t === '') return initial;
    var tokens = t.split(/\s+/);
    if (tokens.length !== nl) return initial;
    var out = [];
    for (var i = 0; i < nl; i++) {
      var m = /^(\d+)=(\d+|-)$/.exec(tokens[i]);
      if (!m || m[1] !== String(i + 1)) return initial;
      if (m[2] === '-') {
        if (!allowNone) return initial;
        out.push(null);
        continue;
      }
      if (!isCanonicalInt(m[2])) return initial;
      var r = Number(m[2]);
      if (r > nr) return initial;
      out.push(r);
    }
    return out;
  }

  function deserializeSelect(s, raw, t) {
    var opts = Array.isArray(s.options) ? s.options : [];
    if (t === '') return null;
    if (s.value === 'index') {
      if (!isCanonicalInt(t)) return null;
      var k = Number(t);
      return k <= opts.length ? opts[k - 1] : null;
    }
    if (opts.indexOf(raw) !== -1) return raw;
    if (opts.indexOf(t) !== -1) return t;
    return null;
  }

  /** Lecture inverse de serialize. Texte vide ou invalide : état initial (jamais d'exception). */
  function deserialize(type, spec, text) {
    var s = safeSpec(spec);
    var raw = typeof text === 'string' ? text : '';
    var t = raw.trim();
    if (type === 'order') return deserializeOrder(s, t);
    if (type === 'assoc') return deserializeAssoc(s, t);
    if (type === 'select') return deserializeSelect(s, raw, t);
    return null;
  }

  /* ------------------------------------------------------------------ */
  /* Montage DOM (navigateur uniquement)                                 */
  /* ------------------------------------------------------------------ */

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function ensureStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.querySelector('link[href="' + CSS_HREF + '"]')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CSS_HREF;
    document.head.appendChild(link);
  }

  function buildOrder(root, ctx) {
    var items = ctx.spec.items;
    var n = items.length;
    var rows = [];
    var list = el('ol', 'lab-widget__list');
    list.setAttribute('aria-label', 'Éléments à remettre dans l’ordre');
    var live = el('p', 'lab-widget__status');
    live.setAttribute('aria-live', 'polite');

    function render() {
      ctx.state.forEach(function (idx, pos) {
        var row = rows[idx - 1];
        list.appendChild(row.li);
        row.pos.textContent = 'Position ' + (pos + 1) + ' sur ' + n;
        row.up.setAttribute('aria-disabled', String(pos === 0));
        row.down.setAttribute('aria-disabled', String(pos === n - 1));
      });
    }

    function move(k, delta) {
      var pos = ctx.state.indexOf(k);
      var target = pos + delta;
      var btn = delta < 0 ? rows[k - 1].up : rows[k - 1].down;
      if (target < 0 || target >= n) {
        ctx.announce(items[k - 1] + ' est déjà ' + (delta < 0 ? 'en première' : 'en dernière') + ' position');
        btn.focus();
        return;
      }
      var next = ctx.state.slice();
      next[pos] = ctx.state[target];
      next[target] = k;
      ctx.state = next;
      render();
      btn.focus();
      ctx.announce(items[k - 1] + ' en position ' + (target + 1) + ' sur ' + n);
      ctx.update();
    }

    items.forEach(function (label, i) {
      var k = i + 1;
      var li = el('li', 'lab-widget__item');
      var name = el('span', 'lab-widget__label', label);
      var pos = el('span', 'lab-widget__pos');
      var up = el('button', 'lab-widget__btn', 'Monter');
      var down = el('button', 'lab-widget__btn', 'Descendre');
      up.type = 'button';
      down.type = 'button';
      up.setAttribute('aria-label', 'Monter : ' + label);
      down.setAttribute('aria-label', 'Descendre : ' + label);
      up.addEventListener('click', function () { move(k, -1); });
      down.addEventListener('click', function () { move(k, 1); });
      li.appendChild(name);
      li.appendChild(pos);
      li.appendChild(up);
      li.appendChild(down);
      rows[i] = { li: li, pos: pos, up: up, down: down };
    });

    render();
    root.appendChild(list);
    root.appendChild(live);
    ctx.announce = function (msg) { live.textContent = msg; };
  }

  function buildAssoc(root, ctx) {
    var left = ctx.spec.left;
    var right = ctx.spec.right;
    var allowNone = ctx.spec.allowNone !== false;
    var group = el('div', 'lab-widget__group');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Associations');

    left.forEach(function (label, i) {
      var row = el('div', 'lab-widget__row');
      var name = el('label', 'lab-widget__label', label);
      var id = ctx.uid + '-' + i;
      name.setAttribute('for', id);
      var sel = el('select', 'lab-widget__select');
      sel.id = id;
      var none = el('option', null, allowNone ? 'Non associé' : PLACEHOLDER_DEFAULT);
      none.value = '';
      sel.appendChild(none);
      right.forEach(function (r, j) {
        var opt = el('option', null, r);
        opt.value = String(j + 1);
        sel.appendChild(opt);
      });
      sel.value = ctx.state[i] === null ? '' : String(ctx.state[i]);
      sel.addEventListener('change', function () {
        var next = ctx.state.slice();
        next[i] = sel.value === '' ? null : Number(sel.value);
        ctx.state = next;
        ctx.update();
      });
      row.appendChild(name);
      row.appendChild(sel);
      group.appendChild(row);
    });

    root.appendChild(group);
  }

  function buildSelect(root, ctx) {
    var options = ctx.spec.options;
    var placeholder = typeof ctx.spec.placeholder === 'string' ? ctx.spec.placeholder : PLACEHOLDER_DEFAULT;
    var sel = el('select', 'lab-widget__select lab-widget__select--single');
    sel.id = ctx.uid;
    sel.setAttribute('aria-label', 'Choix de réponse');
    var empty = el('option', null, placeholder);
    empty.value = '';
    sel.appendChild(empty);
    options.forEach(function (text, j) {
      var opt = el('option', null, text);
      opt.value = String(j + 1);
      sel.appendChild(opt);
    });
    var idx = ctx.state === null ? -1 : options.indexOf(ctx.state);
    sel.value = idx < 0 ? '' : String(idx + 1);
    sel.addEventListener('change', function () {
      ctx.state = sel.value === '' ? null : options[Number(sel.value) - 1];
      ctx.update();
    });
    root.appendChild(sel);
  }

  var BUILDERS = { order: buildOrder, assoc: buildAssoc, select: buildSelect };

  /**
   * Monte le composant dans container (avant textarea), le textarea reste dans le DOM mais est
   * masqué visuellement (classe lab-widget--active sur le conteneur). Renvoie { destroy() }.
   * Spécification invalide : rien n'est inséré, le textarea reste seul.
   */
  function mount(container, textarea, type, spec) {
    var noop = { destroy: function () {} };
    var errors = validateSpec(type, spec);
    if (errors.length > 0) {
      console.warn('[LabWidgets] ' + String(type) + ' : spécification invalide (' + errors.join(' ; ') + ')');
      return noop;
    }
    if (!container || !textarea || typeof document === 'undefined') return noop;
    // Idempotent : deux rendus rapprochés ne doivent jamais empiler deux composants sur le même champ.
    if (container.classList.contains('lab-widget--active')) return noop;

    ensureStyles();
    counter += 1;
    var ctx = {
      spec: spec,
      uid: 'lab-widget-' + counter,
      state: deserialize(type, spec, textarea.value),
      announce: function () {},
      update: function () {
        textarea.value = serialize(type, spec, ctx.state);
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
      }
    };

    var root = el('div', 'lab-widget lab-widget--' + type);
    BUILDERS[type](root, ctx);

    var prevTabIndex = textarea.getAttribute('tabindex');
    textarea.setAttribute('tabindex', '-1');
    container.classList.add('lab-widget--active');
    container.insertBefore(root, textarea.parentNode === container ? textarea : null);
    // Ordre : la permutation affichée EST la réponse ; le champ ne doit pas rester vide tant que l'élève n'a rien touché.
    // Idem pour les autres types : un brouillon invalide ou périmé (spécification changée) ne doit pas rester caché dans le champ.
    var canonical = serialize(type, spec, ctx.state);
    if (textarea.value !== canonical && (type === 'order' || textarea.value.trim() !== '')) ctx.update();

    var destroyed = false;
    return {
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        if (root.parentNode) root.parentNode.removeChild(root);
        container.classList.remove('lab-widget--active');
        if (prevTabIndex === null) {
          textarea.removeAttribute('tabindex');
        } else {
          textarea.setAttribute('tabindex', prevTabIndex);
        }
      }
    };
  }

  return {
    parseDirective: parseDirective,
    validateSpec: validateSpec,
    initialState: initialState,
    serialize: serialize,
    deserialize: deserialize,
    mount: mount
  };
});

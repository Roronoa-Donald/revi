/**
 * Atelier de code — éditeur Monaco + exécution + tuteur IA.
 *
 * Contrat DOM attendu (produit par scripts/generate-code-labs.js) :
 *
 *   <div class="lab" data-lab data-language="python" data-height="300"
 *        data-exercise="py-c1-e1" data-title="…" data-stdin="…"
 *        data-languages="1">        <!-- 1 = sélecteur de langage (atelier libre) -->
 *     <script type="text/plain" data-lab-starter>…</script>
 *   </div>
 *
 * Le script remplit lui-même la coquille (éditeur, barre d'actions, console) :
 * une page peut ainsi n'embarquer qu'un marqueur, et tout le reste vient d'ici.
 *
 * Règles suivies :
 *   - aucun appel réseau à la frappe (le quota du fournisseur est partagé) ;
 *   - un seul appel par clic, boutons verrouillés pendant l'exécution ;
 *   - l'élève n'a jamais la clé du fournisseur : tout passe par le serveur ;
 *   - aucune icône en emoji : uniquement le sprite SVG partagé.
 */
(function () {
  'use strict';

  var SPRITE = '/assets/img/ui-icons.svg';
  var MONACO_BASE = '/assets/vendor/monaco/vs';
  var MONACO_TIMEOUT_MS = 12000;
  var ANALYSE_FORMAT = '# Format REVI-ANALYSE:1';
  var ANALYSE_ESCAPE = '\\=';
  var ANALYSE_RESERVED_HEADER = /^\[(?:cas\s*\d+|question\s*\d+|exemple)\b.*\]$/i;

  // La sauvegarde locale est cloisonnée par cours : le premier segment du
  // chemin sert de clé (`/b1-c-cpp/chapitres/…` → `b1-c-cpp:lab:`). Le même
  // script sert à plusieurs cours sans que leurs brouillons se mélangent.
  var COURSE_KEY = (function () {
    var first = (location.pathname || '').split('/').filter(Boolean)[0];
    return first || 'cours';
  })();
  var STORAGE_PREFIX = COURSE_KEY + ':lab:';

  // ========================
  // Utilitaires
  // ========================

  function icon(name, extraClass) {
    return '<svg class="ic ' + (extraClass || '') + '" aria-hidden="true" focusable="false">' +
      '<use href="' + SPRITE + '#i-' + name + '"></use></svg>';
  }

  function esc(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTutorText(text) {
    if (!text) return '';
    var escaped = esc(text);
    var formatted = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    formatted = formatted.replace(/`([^`]+)`/g, '<code>$1</code>');

    var lines = formatted.split('\n');
    var html = [];
    var inList = false;

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        continue;
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) {
          html.push('<ul>');
          inList = true;
        }
        html.push('<li>' + line.slice(2).trim() + '</li>');
      } else {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        html.push('<p>' + line + '</p>');
      }
    }
    if (inList) html.push('</ul>');
    return html.join('');
  }

  var STATUS_ICON = {
    idle: 'dot',
    running: 'hourglass',
    success: 'check-circle',
    compile_error: 'x',
    runtime_error: 'warning',
    api_error: 'cloud',
    rate_limited: 'hourglass',
    timeout: 'hourglass',
    cancelled: 'x',
    unknown_error: 'search'
  };

  var STATUS_LABEL = {
    idle: 'Prêt',
    running: 'Exécution en cours…',
    success: 'Exécution terminée',
    compile_error: 'Le programme ne compile pas',
    runtime_error: 'Le programme s’est arrêté sur une erreur',
    api_error: 'Service d’exécution indisponible',
    rate_limited: 'Trop de demandes d’exécution',
    timeout: 'Délai d’exécution dépassé (boucle infinie)',
    cancelled: 'Exécution interrompue',
    unknown_error: 'Réponse d’exécution non reconnue'
  };

  /** Message lisible pour un échec de requête, sans détail technique. */
  function httpMessage(status, data) {
    if (data && typeof data.error === 'string' && data.error) return data.error;
    if (status === 401) return 'Votre session a expiré. Rechargez la page et reconnectez-vous.';
    if (status === 429) return 'Trop de demandes d’exécution. Réessayez dans quelques instants.';
    if (status === 400) return 'La demande a été refusée.';
    if (status >= 500) return 'Le service d’exécution est momentanément indisponible.';
    return 'Une erreur est survenue pendant la requête.';
  }

  function analyseIsComplete(report) {
    return report.total > 0 && report.passed === report.total && !report.stop &&
      Array.isArray(report.results) && report.results.length === report.total &&
      report.results.every(function (item) { return item && item.ok === true; });
  }

  function analyseSummary(report) {
    if (analyseIsComplete(report)) {
      return 'Vérification formative : réponses reconnues par l’outil pour les cas vérifiés. Ce retour ne donne pas de note.';
    }
    if (report.stop && report.stop.reason === 'wrong_output') {
      return 'Vérification formative : une réponse est à revoir. Ce retour ne donne pas de note.';
    }
    return 'Vérification formative incomplète. Réessayez.';
  }

  function postJSON(url, payload) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (response) {
      return response.json().catch(function () { return null; }).then(function (data) {
        return { ok: response.ok, status: response.status, data: data };
      });
    });
  }

  // ========================
  // Routeur d'exécution (Navigateur / Serveur)
  // ========================

  var routerInstance = null;
  var routerPromise = null;

  function isPseudoLanguage(lang) {
    var key = String(lang || '').toLowerCase().trim();
    return key === 'algo' || key === 'pseudocode' || key === 'pseudo-code' || key === 'pseudo_code';
  }

  function runPseudoInBrowser(code, stdin, opts) {
    var ready = window.PseudoCodeEngine
      ? Promise.resolve()
      : loadScript('/assets/js/engines/pseudo-code-engine.js');
    return ready.then(function () {
      if (!window.PseudoCodeEngine || typeof window.PseudoCodeEngine.execute !== 'function') {
        throw new Error('Moteur de pseudo-code indisponible.');
      }
      return window.PseudoCodeEngine.execute(code, stdin, opts || {});
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.getAttribute('data-loaded') === '1') return resolve();
        existing.addEventListener('load', resolve);
        existing.addEventListener('error', reject);
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () {
        s.setAttribute('data-loaded', '1');
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function loadRouter() {
    if (routerPromise) return routerPromise;

    routerPromise = new Promise(function (resolve) {
      if (window.ExecutionRouter) {
        routerInstance = new window.ExecutionRouter();
        return resolve(routerInstance);
      }

      loadScript('/assets/js/engines/engine-interface.js')
        .then(function () { return loadScript('/assets/js/engines/worker-runner.js'); })
        .then(function () { return loadScript('/assets/js/engines/pseudo-code-engine.js'); })
        .then(function () { return loadScript('/assets/js/engines/sql-wasm-engine.js'); })
        .then(function () { return loadScript('/assets/js/engines/server-engine.js'); })
        // Le terminal simulé est facultatif : son absence ne doit jamais faire tomber les autres moteurs (le routeur gère ShellSimEngine absent).
        .then(function () { return loadScript('/assets/js/engines/shell-sim-engine.js').catch(function () { return null; }); })
        .then(function () { return loadScript('/assets/js/execution-router.js'); })
        .then(function () {
          routerInstance = new window.ExecutionRouter();
          resolve(routerInstance);
        })
        .catch(function (err) {
          console.warn('[CodeLab] Routeur indisponible ; repli serveur pour les autres langages :', err);
          routerInstance = {
            supportsBrowser: function (lang) { return isPseudoLanguage(lang); },
            getProvenanceInfo: function (lang) {
              if (isPseudoLanguage(lang)) {
                return {
                  mode: 'browser',
                  label: 'Navigateur (local)',
                  title: 'Exécution immédiate du pseudo-code dans votre navigateur sans quota serveur.',
                  icon: 'code'
                };
              }
              if (String(lang || '').toLowerCase().trim() === 'sql') {
                return { mode: 'browser', label: 'Navigateur indisponible', title: 'Moteur SQL local indisponible.', icon: 'warning' };
              }
              return { mode: 'server', label: 'Serveur', title: 'Serveur distant', icon: 'cloud' };
            },
            execute: function (lang, code, stdin, opts) {
              if (isPseudoLanguage(lang)) {
                return runPseudoInBrowser(code, stdin, opts);
              }
              if (String(lang || '').toLowerCase().trim() === 'sql') {
                return Promise.resolve({
                  status: 'runtime_error',
                  stdout: '',
                  stderr: 'Impossible de charger le moteur SQL local.',
                  compileError: '',
                  exitCode: 1,
                  provenance: 'browser',
                  provider: 'SQLite 3 (WebAssembly)',
                  userMessage: 'L’environnement SQL local est indisponible.'
                });
              }
              return postJSON('/api/execute', { language: lang, code: code, stdin: stdin })
                .then(function (res) {
                  if (!res.ok) {
                    var kind = res.status === 429 ? 'rate_limited' : 'api_error';
                    return {
                      status: kind,
                      stdout: '',
                      stderr: httpMessage(res.status, res.data),
                      compileError: '',
                      exitCode: 1,
                      provenance: 'server',
                      provider: 'Serveur',
                      userMessage: httpMessage(res.status, res.data)
                    };
                  }
                  var p = res.data || {};
                  p.provenance = 'server';
                  return p;
                });
            },
            cancel: function () {}
          };
          resolve(routerInstance);
        });
    });

    return routerPromise;
  }

  // ========================
  // Monaco
  // ========================

  var GRAMMAR_SRC = '/assets/js/pseudo-grammar.js';
  var monacoPromise = null;
  var grammarPromise = null;
  var pseudoCodeRegistered = false;
  var themesDefined = false;
  var themeWatcher = null;
  var staticLabs = []; // labs en lecture seule, repeints au changement de thème

  /** Identifiant Monaco d'un langage de l'atelier (table dans pseudo-grammar.js). */
  function monacoLanguage(language) {
    var PG = window.PseudoGrammar;
    if (PG && PG.monacoLanguageId) return PG.monacoLanguageId(language);
    // Repli sans grammaire partagée : seuls les alias utilisés par les cours.
    var norm = String(language || '').toLowerCase().trim();
    if (norm === 'algo' || norm === 'pseudocode' || norm === 'pseudo-code') return 'pseudocode';
    if (norm === 'bash' || norm === 'sh' || norm === 'zsh') return 'shell';
    if (norm === 'analyse') return 'plaintext';
    return norm;
  }

  var LANGUAGE_LABELS = {
    python: 'Python', javascript: 'JavaScript', c: 'C', cpp: 'C++', csharp: 'C#', java: 'Java',
    php: 'PHP', shell: 'Bash', bash: 'Bash', powershell: 'PowerShell', sql: 'SQL',
    pseudocode: 'Pseudo-code', algo: 'Pseudo-code', 'pseudo-code': 'Pseudo-code', analyse: 'texte'
  };

  /** Libellé du langage pour l'aria-label de l'éditeur (« Éditeur de code Bash »…). */
  function languageLabel(language) {
    var norm = String(language || '').toLowerCase().trim();
    return Object.prototype.hasOwnProperty.call(LANGUAGE_LABELS, norm) ? LANGUAGE_LABELS[norm] : norm;
  }

  /** Charge pseudo-grammar.js une seule fois. Échec : résout null (repli ASCII, avertissement). */
  function loadPseudoGrammar() {
    if (window.PseudoGrammar) return Promise.resolve(window.PseudoGrammar);
    if (grammarPromise) return grammarPromise;
    grammarPromise = new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = GRAMMAR_SRC;
      script.async = true;
      script.onload = function () {
        if (window.PseudoGrammar) return resolve(window.PseudoGrammar);
        console.warn('[code-lab] grammaire pseudo-code absente : coloration minimale.');
        resolve(null);
      };
      script.onerror = function () {
        console.warn('[code-lab] pseudo-grammar.js indisponible : coloration minimale.');
        resolve(null);
      };
      document.head.appendChild(script);
    });
    return grammarPromise;
  }

  /** Repli sans grammaire partagée : coloration ASCII minimale (sans contexte Début/Fin). */
  function registerFallbackLanguage(monaco) {
    monaco.languages.setMonarchTokensProvider('pseudocode', {
      ignoreCase: true,
      keywords: ['algorithme', 'variable', 'variables', 'debut', 'fin', 'si', 'alors', 'sinon', 'finsi',
        'pour', 'de', 'faire', 'finpour', 'tant', 'que', 'fintantque', 'lire', 'ecrire', 'afficher',
        'entier', 'reel', 'chaine', 'booleen', 'tableau', 'fonction', 'procedure', 'retourner'],
      tokenizer: {
        root: [
          [/\/\/.*/, 'comment'],
          [/"[^"]*"/, 'string'],
          [/[A-Za-z_][A-Za-z0-9_]*/, { cases: { '@keywords': 'keyword', '@default': 'identifier' } }],
          [/[0-9]+(\.[0-9]+)?/, 'number'],
          [/<-|:=|==|!=|<>|<=|>=|\.\.|[=<>+\-*\/%&]/, 'operator']
        ]
      }
    });
  }

  /** État de ligne du tokenizer Monaco (commentaire /* *\/ ouvert ou non). */
  function PseudoLineState(inBlockComment) {
    this.inBlockComment = !!inBlockComment;
  }
  PseudoLineState.prototype.clone = function () { return new PseudoLineState(this.inBlockComment); };
  PseudoLineState.prototype.equals = function (other) {
    return !!other && other.inBlockComment === this.inBlockComment;
  };

  /** Coloration du pseudo-code : même lexer que le cours (PseudoGrammar.tokenizeLine). */
  function registerPseudoCodeLanguage(monaco, PG) {
    if (pseudoCodeRegistered) return;
    if (!monaco || !monaco.languages || !monaco.languages.register ||
        !monaco.languages.setTokensProvider || !monaco.languages.setMonarchTokensProvider) return;
    pseudoCodeRegistered = true;
    monaco.languages.register({ id: 'pseudocode' });
    if (!PG) {
      registerFallbackLanguage(monaco);
      return;
    }
    monaco.languages.setTokensProvider('pseudocode', {
      getInitialState: function () { return new PseudoLineState(false); },
      tokenize: function (line, state) {
        var inner = { inBlockComment: state.inBlockComment };
        var parts = PG.tokenizeLine(line, inner);
        var tokens = [];
        var pos = 0;
        parts.forEach(function (part) {
          tokens.push({ startIndex: pos, scopes: PG.MONACO_TOKEN[part.type] || '' });
          pos += part.text.length;
        });
        if (!tokens.length) tokens.push({ startIndex: 0, scopes: '' });
        return { tokens: tokens, endState: new PseudoLineState(inner.inBlockComment) };
      }
    });
  }

  function currentThemeName() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'latte-dark' : 'latte-light';
  }

  /** Deux thèmes : latte-light et latte-dark (définitions dans pseudo-grammar.js). */
  function defineThemes(monaco, PG) {
    if (themesDefined) return;
    themesDefined = true;
    ['light', 'dark'].forEach(function (key) {
      var def = PG && PG.THEMES ? PG.THEMES[key] : null;
      monaco.editor.defineTheme('latte-' + key, def
        ? { base: def.base, inherit: true, rules: def.rules, colors: def.colors }
        : { base: key === 'dark' ? 'vs-dark' : 'vs', inherit: true, rules: [], colors: {} });
    });
  }

  /** Suit data-theme de <html> : Monaco et les blocs statiques changent avec la page. */
  function watchTheme() {
    if (themeWatcher || typeof MutationObserver === 'undefined') return;
    themeWatcher = new MutationObserver(function () {
      if (window.monaco && window.monaco.editor) window.monaco.editor.setTheme(currentThemeName());
      staticLabs.forEach(function (lab) { lab.paintStatic(); });
    });
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function prepareMonaco(monaco) {
    return loadPseudoGrammar().then(function (PG) {
      defineThemes(monaco, PG);
      registerPseudoCodeLanguage(monaco, PG);
      watchTheme();
      return monaco;
    });
  }

  /** Charge Monaco une seule fois par page, quel que soit le nombre d'ateliers. */
  function loadMonaco() {
    if (monacoPromise) return monacoPromise;

    monacoPromise = new Promise(function (resolve, reject) {
      if (window.monaco && window.monaco.editor) return resolve(window.monaco);

      function boot() {
        if (!window.require || !window.require.config) {
          return reject(new Error('chargeur AMD indisponible'));
        }
        window.require.config({ paths: { vs: MONACO_BASE } });
        window.require(['vs/editor/editor.main'], function () {
          if (!window.monaco || !window.monaco.editor) return reject(new Error('éditeur absent'));
          resolve(window.monaco);
        }, function (error) {
          reject(error || new Error('module éditeur introuvable'));
        });
      }

      if (window.require && window.require.config) return boot();

      var script = document.createElement('script');
      script.src = MONACO_BASE + '/loader.js';
      script.async = true;
      script.onload = boot;
      script.onerror = function () { reject(new Error('loader.js introuvable')); };
      document.head.appendChild(script);
    }).then(prepareMonaco);

    return monacoPromise;
  }

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise(function (_, reject) {
        setTimeout(function () { reject(new Error('délai dépassé')); }, ms);
      })
    ]);
  }

  // ========================
  // Atelier
  // ========================

  function parseAnalyseStarter(starter) {
    var lines = String(starter || '').replace(/\r\n?/g, '\n').split('\n');
    var escapedFormat = lines[0] === ANALYSE_FORMAT;
    if (escapedFormat) lines.shift();
    var headerRe = /^\[(?:(cas|question)\s*(\d+)|exemple)\b\s*(?:[—–:\-]\s*(.*?))?\]$/i;
    var cases = [];
    var currentCase = null;
    var preamble = [];
    var pendingBlankLines = [];

    function finishCase() {
      if (!currentCase) return;
      if (pendingBlankLines.length && pendingBlankLines[pendingBlankLines.length - 1] === '') pendingBlankLines.pop();
      if (pendingBlankLines.length) {
        currentCase.value += (currentCase.value ? '\n' : '') + pendingBlankLines.join('\n');
      }
      pendingBlankLines = [];
    }

    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i];
      var escapedAnswer = escapedFormat && raw.startsWith(ANALYSE_ESCAPE);
      if (escapedAnswer) raw = raw.slice(ANALYSE_ESCAPE.length);
      var trimmed = raw.trim();
      var match = escapedAnswer ? null : headerRe.exec(trimmed);
      if (match) {
        finishCase();
        var kindRaw = (match[1] || 'Cas').toLowerCase();
        currentCase = {
          index: match[2] ? parseInt(match[2], 10) : (cases.length + 1),
          kind: kindRaw === 'question' ? 'Question' : 'Cas',
          label: (match[3] || '').trim(),
          dataLines: [],
          value: ''
        };
        cases.push(currentCase);
        pendingBlankLines = [];
        continue;
      }
      if (!currentCase) {
        preamble.push(raw);
        continue;
      }
      if (!escapedAnswer && /^#\s*@widget:/.test(trimmed)) {
        // Directive de composant (W0.7) : conserve `# @widget:...` pour LabWidgets.parseDirective.
        currentCase.widgetLine = trimmed;
      } else if (!escapedAnswer && trimmed.startsWith('#')) {
        var d = trimmed.replace(/^#\s*(?:donn[eé]es?\s*:\s*)?/i, '').trim();
        if (d && !d.toLowerCase().startsWith('complétez') && !d.toLowerCase().startsWith('grille')) {
          currentCase.dataLines.push(d);
        }
        if (!currentCase.value) pendingBlankLines = [];
      } else if (!escapedAnswer && !trimmed) {
        pendingBlankLines.push(raw);
      } else if (!escapedAnswer && trimmed === 'A_COMPLETER') {
        pendingBlankLines = [];
      } else {
        var blankPrefix = pendingBlankLines.length ? pendingBlankLines.join('\n') + '\n' : '';
        currentCase.value += (currentCase.value ? '\n' : '') + blankPrefix + raw;
        pendingBlankLines = [];
      }
    }
    finishCase();
    return { preamble: preamble, cases: cases };
  }

  function Lab(root) {
    this.root = root;
    this.exerciseId = root.getAttribute('data-exercise') || '';
    this.gradingSuspended = root.getAttribute('data-grading-suspended') === '1';
    this.previewMode = root.getAttribute('data-preview') || '';
    this.language = root.getAttribute('data-language') || 'python';
    this.isAnalyse = this.language === 'analyse';
    this.isComplement = Boolean(
      root.getAttribute('data-complement') === '1'
      || (typeof root.closest === 'function' && root.closest('[data-complement="1"]'))
      || (typeof document !== 'undefined' && typeof document.querySelector === 'function' && document.querySelector('.tpl-complement'))
    );
    // Machine du terminal simulé propre à l'exercice (JSON dans data-machine) ; absente = machine par défaut du moteur.
    this.machine = null;
    try {
      var machineAttr = root.getAttribute('data-machine');
      if (machineAttr) this.machine = JSON.parse(machineAttr);
    } catch (machineError) { this.machine = null; }
    // Jamais d'éditeur Monaco en lecture seule : un lab data-readonly affiche son code statiquement.
    this.readonly = root.hasAttribute('data-readonly');
    this.staticEl = null;
    this.nohlBadge = null;
    this.height = parseInt(root.getAttribute('data-height'), 10) || 300;
    this.withPicker = root.getAttribute('data-languages') === '1';
    this.starter = readStarter(root);
    this.editor = null;
    this.fallback = null;
    this.analyseCases = null;
    this.analysePreamble = null;
    this.rawMode = false;
    this.rawTextarea = null;
    this.rawFormatRequired = false;
    this.running = false;
    this.activeRun = null;
    this.lastOutcome = null;
    this.activeTab = 'out';
    this.revealMinFailures = 3;
    var att = this.loadAttemptState();
    this.failuresCount = att.failuresCount;
    this.solved = att.solved;
    this.solutionRevealed = false;
    this.revealEl = null;
    this.revealBtn = null;
    this.revealHintEl = null;
    this.revealPanelEl = null;
  }

  function readStarter(root) {
    var node = root.querySelector('[data-lab-starter]');
    var text = node ? node.textContent : '';
    return text.replace(/^\n/, '').replace(/\s+$/, '\n');
  }

  Lab.prototype.storageKey = function () {
    return STORAGE_PREFIX + (this.exerciseId || 'libre') + ':' + this.language;
  };

  Lab.prototype.attemptStorageKey = function () {
    return STORAGE_PREFIX + 'attempts:' + (this.exerciseId || 'libre');
  };

  Lab.prototype.loadAttemptState = function () {
    if (!this.exerciseId) return { failuresCount: 0, solved: false };
    try {
      var raw = localStorage.getItem(this.attemptStorageKey());
      if (!raw) return { failuresCount: 0, solved: false };
      var parsed = JSON.parse(raw);
      return {
        failuresCount: parsed && typeof parsed.failuresCount === 'number' && parsed.failuresCount >= 0
          ? parsed.failuresCount : 0,
        solved: Boolean(parsed && parsed.solved)
      };
    } catch (_) {
      return { failuresCount: 0, solved: false };
    }
  };

  Lab.prototype.saveAttemptState = function () {
    if (!this.exerciseId) return;
    try {
      localStorage.setItem(this.attemptStorageKey(), JSON.stringify({
        failuresCount: this.failuresCount,
        solved: this.solved
      }));
    } catch (_) {}
  };

  Lab.prototype.getCode = function () {
    if (this.isAnalyse && this.analyseCases) {
      if (this.rawMode && this.rawTextarea) {
        return this.rawTextarea.value;
      }
      return this.formatAnalyseCode();
    }
    if (this.readonly) return this.starter;
    if (this.editor) return this.editor.getValue();
    if (this.fallback) return this.fallback.value;
    return '';
  };

  Lab.prototype.setCode = function (code) {
    if (this.isAnalyse && this.analyseCases) {
      var parsed = parseAnalyseStarter(code);
      if (parsed.cases.length === this.analyseCases.length) {
        for (var i = 0; i < this.analyseCases.length; i++) {
          if (parsed.cases[i]) this.analyseCases[i].value = parsed.cases[i].value;
        }
      }
      if (this.rawMode && this.rawTextarea) {
        this.rawTextarea.value = code;
        this.rawFormatRequired = String(code || '').split(/\r?\n/, 1)[0] === ANALYSE_FORMAT;
      } else {
        this.renderAnalyseCases();
      }
      return;
    }
    if (this.editor) this.editor.setValue(code);
    else if (this.fallback) this.fallback.value = code;
  };

  // ── Construction de l'interface ────────────────────────────────────────

  Lab.prototype.mount = function () {
    this.editorWrap = document.createElement('div');
    this.editorWrap.className = 'lab__editor-wrap';
    if (!this.isAnalyse) {
      this.editorWrap.innerHTML =
        '<div class="lab__loading">' + icon('code') + '<span>Préparation de l’éditeur…</span></div>';
    }

    this.bar = this.buildBar();
    this.stdinBlock = this.buildStdin();
    this.consoleEl = this.buildConsole();
    this.reportEl = document.createElement('div');
    this.reportEl.className = 'lab__report';
    this.reportEl.setAttribute('role', 'region');
    this.reportEl.setAttribute('aria-label', 'Résultat de la correction');
    this.reportEl.hidden = true;
    this.tutorEl = this.buildTutor();
    this.revealEl = this.exerciseId ? this.buildReveal() : null;

    // Terminal simulé : on tape des commandes, il n'y a pas d'« entrée standard du programme » à saisir (panneau sans objet).
    if (this.language === 'shell-sim') this.stdinBlock.hidden = true;

    if (this.isAnalyse) {
      this.stdinBlock.hidden = true;
      this.consoleEl.hidden = true;

      var modeBadge = this.root.querySelector('.lab__mode-badge');
      if (!modeBadge) {
        modeBadge = document.createElement('div');
        modeBadge.className = 'lab__mode-badge';
        modeBadge.setAttribute('data-lab-mode-badge', '');
        modeBadge.innerHTML = icon('layers') +
          '<div><strong>Étude de cas structurée · Réponses par question</strong> — ' +
          'Rédigez chaque réponse sous son repère (<code>[Question 1]</code>, <code>[Cas 1]</code>, etc.) sans compilateur.</div>';
        var badgeHost = this.root.querySelector('.lab__body');
        if (badgeHost) badgeHost.insertBefore(modeBadge, badgeHost.firstChild);
        else this.root.appendChild(modeBadge);
      }
      this.modeBadgeEl = modeBadge;

      var notice = this.root.querySelector('.lab__formative-notice');
      if (!notice) {
        notice = document.createElement('p');
        notice.className = 'lab__formative-notice';
        notice.textContent = this.exerciseId
          ? 'Cette vérification est une aide à l’apprentissage : elle ne donne pas de note et ne valide pas les acquis.'
          : 'Brouillon personnel : ni exécuté ni corrigé automatiquement.';
        var body = this.root.querySelector('.lab__body');
        if (body) body.insertBefore(notice, body.firstChild);
        else this.root.appendChild(notice);
      }
      if (!notice.id) notice.id = this.uid + '-formative-notice';

      if (!this.root.querySelector('.lab__formative')) {
        var badge = document.createElement('span');
        badge.className = 'lab__formative';
        badge.textContent = 'Formative';
        var meta = this.root.querySelector('.lab__meta');
        if (meta) meta.appendChild(badge);
        else {
          notice.insertBefore(document.createTextNode(' '), notice.firstChild);
          notice.insertBefore(badge, notice.firstChild);
        }
      }
      if (this.controls.submit) {
        var description = this.controls.submit.getAttribute('aria-describedby');
        this.controls.submit.setAttribute('aria-describedby', (description ? description + ' ' : '') + notice.id);
      }
      this.reportEl.setAttribute('aria-describedby', notice.id);
    }

    this.root.appendChild(this.editorWrap);
    this.root.appendChild(this.bar);
    this.root.appendChild(this.stdinBlock);
    this.root.appendChild(this.consoleEl);
    this.root.appendChild(this.reportEl);
    this.root.appendChild(this.tutorEl);
    if (this.revealEl) {
      this.root.appendChild(this.revealEl);
      this.refreshRevealState();
    }
  };

  Lab.prototype.getRunLabel = function () {
    return this.isAnalyse ? 'Tester mes réponses' : 'Exécuter';
  };

  Lab.prototype.getSubmitLabel = function () {
    if (this.gradingSuspended) return 'Validation suspendue';
    return this.isAnalyse ? "Valider l'étude de cas" : 'Valider';
  };

  Lab.prototype.buildBar = function () {
    var bar = document.createElement('div');
    bar.className = 'lab__bar';

    var picker = '';
    if (this.withPicker) {
      picker = '<label class="lab__picker">' + icon('code') +
        '<span>Langage</span>' +
        '<select data-lab-picker aria-label="Langage d’exécution">' +
        '<option value="' + esc(this.language) + '">Chargement…</option>' +
        '</select></label>';
    }

    var runLabel = this.getRunLabel();
    var runBtn = this.isAnalyse ? '' : (
      '<button type="button" class="lab__btn lab__btn--run lab__run" data-lab-run>' +
      icon('play') + '<span>' + esc(runLabel) + '</span></button>' +
      '<button type="button" class="lab__btn lab__btn--stop" data-lab-stop hidden>' +
      icon('x') + '<span>Arrêter</span></button>'
    );

    var submitLabel = this.getSubmitLabel();
    var submitAria = (this.isAnalyse && !this.gradingSuspended)
      ? ' aria-label="Vérifier mes réponses — Valider l&#39;étude de cas"'
      : '';
    var templateBtn = this.isAnalyse
      ? '<button type="button" class="lab__btn lab__btn--ghost lab__insert-template" data-lab-insert-template title="Pré-remplir ou restaurer les repères [Question N]">' +
        icon('layers') + '<span>Pré-remplir la trame [Question N]</span></button>'
      : '';
    var modeBtn = this.isAnalyse
      ? '<button type="button" class="lab__btn lab__btn--ghost" data-lab-mode title="Basculer entre formulaire et texte brut">' +
        icon('code') + '<span>Mode texte</span></button>'
      : '';

    bar.innerHTML =
      picker +
      runBtn +
      (this.exerciseId
        ? '<button type="button" class="lab__btn ' + (this.isAnalyse ? 'lab__btn--primary ' : '') + 'lab__btn--submit lab__submit" data-lab-submit' +
          submitAria +
          (this.gradingSuspended ? ' disabled aria-describedby="' + esc(this.exerciseId + '-grading-notice') + '"' : '') + '>' +
          icon('check') + '<span>' + esc(submitLabel) + '</span></button>'
        : '') +
      '<button type="button" class="lab__btn lab__btn--help" data-lab-help disabled>' +
      icon('brain') + '<span>Expliquer mon erreur</span></button>' +
      templateBtn +
      '<button type="button" class="lab__btn lab__btn--ghost" data-lab-reset>' +
      icon('refresh') + '<span>Réinitialiser</span></button>' +
      modeBtn +
      '<span class="lab__badge-provenance" data-lab-provenance></span>' +
      '<span class="lab__status" data-lab-status role="status" aria-live="polite"></span>';

    this.controls = {
      run: bar.querySelector('[data-lab-run]'),
      stop: bar.querySelector('[data-lab-stop]'),
      submit: bar.querySelector('[data-lab-submit]'),
      help: bar.querySelector('[data-lab-help]'),
      insertTemplate: bar.querySelector('[data-lab-insert-template]'),
      reset: bar.querySelector('[data-lab-reset]'),
      mode: bar.querySelector('[data-lab-mode]'),
      provenance: bar.querySelector('[data-lab-provenance]'),
      status: bar.querySelector('[data-lab-status]'),
      picker: bar.querySelector('[data-lab-picker]')
    };
    return bar;
  };

  Lab.prototype.buildStdin = function () {
    var details = document.createElement('details');
    details.className = 'lab__stdin';
    details.innerHTML =
      '<summary>' + icon('keyboard') + '<span>Entrée du programme (ce que le programme lira)</span></summary>' +
      '<textarea data-lab-stdin spellcheck="false" aria-label="Entrée standard du programme"></textarea>';

    var initialStdin = this.root.getAttribute('data-stdin') || '';
    if (!initialStdin.trim()) {
      var sampleParts = this.root.querySelectorAll('.lab__sample-part');
      for (var i = 0; i < sampleParts.length; i++) {
        var part = sampleParts[i];
        var title = part.querySelector('b');
        if (title && /entr[eé]e/i.test(title.textContent)) {
          var pre = part.querySelector('pre');
          if (pre && pre.textContent.trim()) {
            initialStdin = pre.textContent.trim();
            break;
          }
        }
      }
    }
    this.initialStdin = initialStdin;

    var area = details.querySelector('[data-lab-stdin]');
    area.value = initialStdin;
    this.stdinEl = area;

    // Une entrée prévue par l'énoncé change la donne : on la déplie d'emblée.
    if (area.value.trim()) details.open = true;

    this.stdinBlock = details;
    return details;
  };

  Lab.prototype.buildConsole = function () {
    var consoleEl = document.createElement('div');
    consoleEl.className = 'lab__console';
    var uid = 'lab-' + Math.random().toString(36).slice(2, 9);
    this.uid = uid;

    var hasPreview = this.previewMode === 'html';
    consoleEl.innerHTML =
      '<div class="lab__tabs" role="tablist" aria-label="Console d’exécution">' +
      '<button type="button" class="lab__tab" role="tab" id="' + uid + '-tab-out" ' +
      'aria-controls="' + uid + '-out" aria-selected="true" data-lab-tab="out">' +
      icon('terminal') + 'Sortie<b data-lab-count="out" hidden>0</b></button>' +
      (hasPreview
        ? '<button type="button" class="lab__tab" role="tab" id="' + uid + '-tab-preview" ' +
          'aria-controls="' + uid + '-preview" aria-selected="false" data-lab-tab="preview">' +
          icon('book') + 'Aperçu Web</button>'
        : '') +
      '<button type="button" class="lab__tab" role="tab" id="' + uid + '-tab-err" ' +
      'aria-controls="' + uid + '-err" aria-selected="false" data-lab-tab="err">' +
      icon('warning') + 'Erreurs<b data-lab-count="err" hidden>0</b></button>' +
      '<button type="button" class="lab__tab" role="tab" id="' + uid + '-tab-detail" ' +
      'aria-controls="' + uid + '-detail" aria-selected="false" data-lab-tab="detail">' +
      icon('search') + 'Détails</button>' +
      '</div>' +
      '<div class="lab__panes">' +
      '<pre class="lab__pane" role="tabpanel" id="' + uid + '-out" ' +
      'aria-labelledby="' + uid + '-tab-out" data-lab-pane="out" tabindex="0" ' +
      'data-empty="1" data-empty-text="Rien à afficher pour l’instant. Lancez l’exécution."></pre>' +
      (hasPreview
        ? '<div class="lab__pane lab__pane--preview" role="tabpanel" id="' + uid + '-preview" hidden ' +
          'aria-labelledby="' + uid + '-tab-preview" data-lab-pane="preview" tabindex="0" ' +
          'data-empty="1" data-empty-text="Exécutez le code pour afficher le rendu HTML/CSS/JS isolé.">' +
          '<iframe class="lab__preview-frame" data-lab-preview sandbox="allow-scripts" ' +
          'title="Aperçu HTML/CSS/JS isolé"></iframe></div>'
        : '') +
      '<pre class="lab__pane lab__pane--err" role="tabpanel" id="' + uid + '-err" hidden ' +
      'aria-labelledby="' + uid + '-tab-err" data-lab-pane="err" tabindex="0" ' +
      'data-empty="1" data-empty-text="Aucune erreur signalée."></pre>' +
      '<pre class="lab__pane lab__pane--detail" role="tabpanel" id="' + uid + '-detail" hidden ' +
      'aria-labelledby="' + uid + '-tab-detail" data-lab-pane="detail" tabindex="0" ' +
      'data-empty="1" data-empty-text="Les détails de la dernière exécution apparaîtront ici."></pre>' +
      '</div>' +
      '<div class="lab__console-help" data-lab-console-help hidden>' +
      '<button type="button" class="lab__btn lab__btn--inline-help" data-lab-inline-help>' +
      icon('brain') + '<span>Demander une explication au tuteur IA</span></button>' +
      '</div>';

    this.panes = {
      out: consoleEl.querySelector('[data-lab-pane="out"]'),
      err: consoleEl.querySelector('[data-lab-pane="err"]'),
      detail: consoleEl.querySelector('[data-lab-pane="detail"]')
    };
    this.consoleHelp = consoleEl.querySelector('[data-lab-console-help]');
    this.tabs = {
      out: consoleEl.querySelector('[data-lab-tab="out"]'),
      err: consoleEl.querySelector('[data-lab-tab="err"]'),
      detail: consoleEl.querySelector('[data-lab-tab="detail"]')
    };
    if (hasPreview) {
      this.panes.preview = consoleEl.querySelector('[data-lab-pane="preview"]');
      this.tabs.preview = consoleEl.querySelector('[data-lab-tab="preview"]');
      this.previewIframe = consoleEl.querySelector('[data-lab-preview]');
    } else {
      this.previewIframe = null;
    }
    this.counts = {
      out: consoleEl.querySelector('[data-lab-count="out"]'),
      err: consoleEl.querySelector('[data-lab-count="err"]')
    };

    var self = this;
    var inlineHelpBtn = consoleEl.querySelector('[data-lab-inline-help]');
    if (inlineHelpBtn) {
      inlineHelpBtn.addEventListener('click', function () {
        self.explain();
      });
    }

    var tabOrder = hasPreview ? ['out', 'preview', 'err', 'detail'] : ['out', 'err', 'detail'];
    tabOrder.forEach(function (name) {
      self.tabs[name].addEventListener('click', function () { self.showTab(name); });
      self.tabs[name].addEventListener('keydown', function (event) {
        var index = tabOrder.indexOf(name);
        if (event.key === 'ArrowRight') { event.preventDefault(); self.focusTab(tabOrder[(index + 1) % tabOrder.length]); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); self.focusTab(tabOrder[(index + tabOrder.length - 1) % tabOrder.length]); }
      });
    });

    return consoleEl;
  };

  Lab.prototype.buildTutor = function () {
    var tutor = document.createElement('div');
    tutor.className = 'lab__tutor';
    tutor.hidden = true;
    tutor.innerHTML =
      '<div class="lab__tutor-title">' + icon('brain') + '<span>' + (this.isAnalyse ? 'Aide formative générale' : 'Tuteur IA') + '</span></div>' +
      (this.isAnalyse ? '' : '<label class="lab__question">' +
      '<span>Précisez votre question (facultatif)</span>' +
      '<input type="text" data-lab-question maxlength="300" spellcheck="false" ' +
      'placeholder="Par exemple : pourquoi mon accumulateur reste à zéro ?">' +
      '</label>') +
      '<div class="lab__tutor-text" data-lab-tutor></div>' +
      '<div class="lab__tutor-notice" data-lab-tutor-notice hidden></div>';

    this.questionEl = tutor.querySelector('[data-lab-question]');
    this.tutorText = tutor.querySelector('[data-lab-tutor]');
    this.tutorNotice = tutor.querySelector('[data-lab-tutor-notice]');

    var self = this;
    tutor.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && event.target === self.questionEl) {
        event.preventDefault();
        if (self.canExplain()) self.explain();
      }
    });

    return tutor;
  };

  Lab.prototype.buildReveal = function () {
    var wrap = document.createElement('div');
    wrap.className = 'lab__reveal';
    wrap.innerHTML =
      '<div class="lab__reveal-head">' +
      '<button type="button" class="lab__btn lab__reveal-btn" data-lab-reveal disabled>' +
      icon('lock') + '<span>Corrigé commenté &amp; À retenir</span></button>' +
      '<span class="lab__reveal-hint" data-lab-reveal-hint></span>' +
      '</div>' +
      '<div class="lab__reveal-panel" data-lab-reveal-panel hidden></div>';

    this.revealBtn = wrap.querySelector('[data-lab-reveal]');
    this.revealHintEl = wrap.querySelector('[data-lab-reveal-hint]');
    this.revealPanelEl = wrap.querySelector('[data-lab-reveal-panel]');

    var self = this;
    this.revealBtn.addEventListener('click', function () {
      self.revealSolution();
    });

    return wrap;
  };

  Lab.prototype.refreshRevealState = function () {
    if (!this.revealEl || !this.revealBtn) return;
    var unlocked = Boolean(this.solved || this.failuresCount >= this.revealMinFailures);
    var remaining = this.solved ? 0 : Math.max(0, this.revealMinFailures - this.failuresCount);
    this.revealBtn.disabled = this.running || !unlocked;
    this.revealBtn.setAttribute('data-unlocked', unlocked ? '1' : '0');

    var panelOpen = this.solutionRevealed && this.revealPanelEl && !this.revealPanelEl.hidden;
    this.revealBtn.innerHTML = icon(unlocked ? 'key' : 'lock') +
      '<span>' + (panelOpen ? 'Masquer le corrigé commenté' : 'Corrigé commenté & À retenir') + '</span>';

    if (this.revealHintEl) {
      if (this.solved) {
        this.revealHintEl.textContent = 'Débloqué (exercice validé)';
      } else if (unlocked) {
        this.revealHintEl.textContent = 'Débloqué (3 essais effectués)';
      } else {
        this.revealHintEl.textContent = 'Débloqué après réussite ou 3 essais — ' + remaining + ' restant' + (remaining > 1 ? 's' : '');
      }
    }
  };

  Lab.prototype.revealSolution = function () {
    var self = this;
    if (this.running || !this.exerciseId || !this.revealPanelEl) return;
    if (this.solutionRevealed) {
      this.revealPanelEl.hidden = !this.revealPanelEl.hidden;
      this.refreshRevealState();
      return;
    }

    this.setBusy(true, 'Chargement du corrigé…');
    postJSON('/api/exercise/reveal', { exerciseId: this.exerciseId })
      .then(function (result) {
        if (!result.ok) {
          if (result.status === 403 && result.data && typeof result.data.attemptsRemaining === 'number') {
            self.failuresCount = Math.max(0, self.revealMinFailures - result.data.attemptsRemaining);
            self.saveAttemptState();
            self.refreshRevealState();
          }
          self.revealPanelEl.hidden = false;
          self.revealPanelEl.innerHTML = '<p class="lab__note">' + icon('warning') + ' ' +
            esc(httpMessage(result.status, result.data)) + '</p>';
          return;
        }
        var data = result.data || {};
        self.solutionRevealed = true;
        self.revealPanelEl.innerHTML =
          '<div class="lab__reveal-section">' +
          '<h5>' + icon('code') + '<span>Corrigé de référence</span></h5>' +
          '<pre class="lab__reveal-code">' + esc(data.solution || '(aucun corrigé disponible)') + '</pre>' +
          '</div>' +
          '<div class="lab__reveal-takeaway">' +
          '<h5>' + icon('lightbulb') + '<span>Ce qu’il faut retenir</span></h5>' +
          '<p>' + esc(data.takeaway || '') + '</p>' +
          '</div>';
        self.revealPanelEl.hidden = false;
        self.refreshRevealState();
      })
      .catch(function () {
        self.revealPanelEl.hidden = false;
        self.revealPanelEl.innerHTML = '<p class="lab__note">' + icon('warning') +
          ' Impossible de récupérer le corrigé pour le moment.</p>';
      })
      .then(function () {
        self.setBusy(false);
      });
  };

  Lab.prototype.focusTab = function (name) {
    this.showTab(name);
    this.tabs[name].focus();
  };

  // Le changement d'onglet est programmatique (après un run) : il ne doit
  // jamais voler le focus de l'élève, qui est dans l'éditeur.
  Lab.prototype.showTab = function (name) {
    this.activeTab = name;
    var self = this;
    Object.keys(this.tabs).forEach(function (key) {
      self.tabs[key].setAttribute('aria-selected', key === name ? 'true' : 'false');
    });
    Object.keys(this.panes).forEach(function (key) {
      self.panes[key].hidden = key !== name;
    });
  };

  // ── Affichage ──────────────────────────────────────────────────────────

  Lab.prototype.setStatus = function (kind, text) {
    var el = this.controls.status;
    el.setAttribute('data-kind', kind);
    var spinning = kind === 'running';
    el.innerHTML = (spinning
      ? '<span class="lab__spinner" aria-hidden="true"></span>'
      : icon(STATUS_ICON[kind] || 'dot')) +
      '<span>' + esc(text || STATUS_LABEL[kind] || '') + '</span>';
  };

  Lab.prototype.setPane = function (name, text, count) {
    var pane = this.panes[name];
    var value = String(text === undefined || text === null ? '' : text);
    pane.textContent = value;
    if (value.trim()) {
      pane.removeAttribute('data-empty');
    } else {
      pane.setAttribute('data-empty', '1');
    }
    if (count !== undefined && this.counts[name]) {
      if (count > 0) {
        this.counts[name].textContent = String(count);
        this.counts[name].hidden = false;
      } else {
        this.counts[name].hidden = true;
      }
    }
  };

  Lab.prototype.setBusy = function (busy, label) {
    this.running = busy;
    if (this.controls.run) this.controls.run.disabled = busy;
    if (this.controls.stop) {
      this.controls.stop.hidden = !busy;
      this.controls.stop.disabled = !busy;
    }
    if (this.controls.submit) this.controls.submit.disabled = busy || this.gradingSuspended;
    if (this.controls.insertTemplate) this.controls.insertTemplate.disabled = busy;
    this.controls.reset.disabled = busy;
    if (this.controls.run) {
      this.controls.run.innerHTML = busy
        ? '<span class="lab__spinner" aria-hidden="true"></span><span>' + esc(label || (this.isAnalyse ? 'Vérification…' : 'Exécution…')) + '</span>'
        : icon('play') + '<span>' + esc(this.getRunLabel()) + '</span>';
    }
    this.refreshHelpState();
    this.refreshRevealState();
  };

  Lab.prototype.stop = function () {
    if (this.running) {
      var activeRun = this.activeRun;
      this.activeRun = null;
      if (activeRun && activeRun.router) {
        activeRun.router.cancel();
      } else if (!activeRun && this.router) {
        this.router.cancel();
      }
      if (activeRun) {
        this.lastOutcome = {
          status: 'cancelled',
          stdout: '',
          stderr: 'Exécution interrompue à la demande de l’utilisateur.',
          compileError: '',
          exitCode: 130,
          userMessage: 'Exécution arrêtée.'
        };
        this.setPane('out', '');
        this.setPane('err', this.lastOutcome.stderr, 1);
        this.renderDetails(this.lastOutcome);
        this.showTab('err');
      }
      this.setStatus('cancelled', 'Exécution interrompue par l’utilisateur.');
      this.setBusy(false);
    }
  };

  Lab.prototype.updateProvenanceBadge = function () {
    if (!this.controls.provenance) return;
    var self = this;
    loadRouter().then(function (router) {
      self.router = router;
      var info = router.getProvenanceInfo(self.language);
      self.controls.provenance.setAttribute('data-mode', info.mode);
      self.controls.provenance.title = info.title;
      self.controls.provenance.innerHTML = icon(info.icon) + '<span>' + esc(info.label) + '</span>';
    });
  };

  Lab.prototype.refreshHelpState = function () {
    var usable = this.canExplain() && !this.running;
    this.controls.help.disabled = !usable;
    this.controls.help.setAttribute('data-ready', usable ? '1' : '0');
    if (this.consoleHelp) {
      this.consoleHelp.hidden = !usable;
    }
  };

  Lab.prototype.canExplain = function () {
    var outcome = this.lastOutcome;
    if (!outcome) return false;
    return Boolean((outcome.stderr && outcome.stderr.trim()) ||
      (outcome.compileError && outcome.compileError.trim()) ||
      (outcome.stop && (outcome.stop.stderr || outcome.stop.compileError || outcome.stop.reason === 'wrong_output' ||
        ((outcome.stop.hidden || outcome.stop.example) &&
          ['compile_error', 'runtime_error', 'timeout'].indexOf(outcome.stop.reason) !== -1))));
  };

  // ── Éditeur ────────────────────────────────────────────────────────────

  Lab.prototype.paintFallback = function (message) {
    this.editorWrap.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'lab__fallback-note';
    if (message) {
      wrap.innerHTML = '<p class="lab__note">' + icon('warning') + ' ' + esc(message) + '</p>';
    }
    this.fallback = document.createElement('textarea');
    this.fallback.className = 'lab__fallback';
    this.fallback.spellcheck = false;
    this.fallback.setAttribute('aria-label', 'Éditeur de code');
    this.fallback.value = this.loadDraft();
    this.fallback.style.height = this.height + 'px';
    wrap.appendChild(this.fallback);
    this.editorWrap.appendChild(wrap);

    var self = this;
    var timer = null;
    this.fallback.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { self.saveDraft(); }, 500);
    });
  };

  Lab.prototype.loadDraft = function () {
    try {
      var stored = window.localStorage.getItem(this.storageKey());
      if (typeof stored === 'string' && stored.length) return stored;
    } catch (error) {
      // localStorage indisponible (mode privé, quota) : on continue sans.
    }
    return this.starter;
  };

  Lab.prototype.saveDraft = function () {
    try {
      window.localStorage.setItem(this.storageKey(), this.getCode());
    } catch (error) {
      // Sans persistance locale, l'atelier reste utilisable.
    }
  };

  Lab.prototype.clearDraft = function () {
    try {
      window.localStorage.removeItem(this.storageKey());
    } catch (error) {
      // rien à faire
    }
  };

  Lab.prototype.initAnalyseForm = function () {
    var parsed = parseAnalyseStarter(this.starter);
    this.analysePreamble = parsed.preamble;
    this.analyseCases = parsed.cases;
    this.rawMode = false;

    // Charger le brouillon si disponible
    var draft = this.loadDraft();
    if (draft && draft !== this.starter) {
      var draftParsed = this.parseAnalyseDraft(draft, false);
      if (!draftParsed) {
        this.renderAnalyseCases();
        this.toggleMode();
        this.rawTextarea.value = draft;
        this.rawFormatRequired = draft.split(/\r?\n/, 1)[0] === ANALYSE_FORMAT;
        return false;
      }
      for (var draftIndex = 0; draftIndex < this.analyseCases.length; draftIndex++) {
        if (draftParsed.cases[draftIndex] && draftParsed.cases[draftIndex].value) {
          this.analyseCases[draftIndex].value = draftParsed.cases[draftIndex].value;
        }
      }
    }

    this.renderAnalyseCases();
    return true;
  };

  Lab.prototype.parseAnalyseDraft = function (code, requireFormat) {
    var text = String(code || '');
    var lines = text.replace(/\r\n?/g, '\n').split('\n');
    if (requireFormat && lines[0] !== ANALYSE_FORMAT && lines.some(function (line) {
      return line.startsWith(ANALYSE_ESCAPE);
    })) return null;
    var parsed = parseAnalyseStarter(text);
    if (parsed.cases.length !== this.analyseCases.length) return null;
    for (var caseIndex = 0; caseIndex < parsed.cases.length; caseIndex++) {
      if (parsed.cases[caseIndex].index !== this.analyseCases[caseIndex].index) return null;
    }
    return parsed;
  };

  Lab.prototype.renderAnalyseCases = function () {
    var self = this;
    var uid = this.uid || ('lab-' + Math.random().toString(36).slice(2, 9));
    this.uid = uid;

    var helpId = uid + '-case-help';
    var hasMultilineTextarea = this.analyseCases.some(function (c) {
      return !c.widgetLine || /^#\s*@widget:text(?:\s|$)/i.test(c.widgetLine);
    });
    var helpText = hasMultilineTextarea
      ? 'Entrée ajoute une ligne ; Ctrl+Entrée (ou Cmd+Entrée) vérifie les réponses.'
      : 'Ctrl+Entrée (ou Cmd+Entrée) vérifie les réponses.';
    var html = '<div class="lab__analyse-grid" role="region" aria-label="Étude de cas et exercices d’application">' +
      '<p id="' + helpId + '" class="lab__case-context">' + helpText + '</p>';
    html += '<div class="lab__cases">';

    for (var i = 0; i < this.analyseCases.length; i++) {
      var c = this.analyseCases[i];
      var inputId = uid + '-case-' + c.index;
      var indicatorId = uid + '-case-indicator-' + i;
      var feedbackId = uid + '-case-feedback-' + i;
      var dataHtml = '';
      if (c.dataLines && c.dataLines.length > 0) {
        dataHtml = '<div class="lab__case-context">' +
          '<span class="lab__case-context-tag">Données :</span> ' +
          c.dataLines.map(function (d) { return '<code>' + esc(d) + '</code>'; }).join(' ') +
          '</div>';
      }

      var isNumberWidget = Boolean(c.widgetLine && /^#\s*@widget:number(?:\s|$)/i.test(c.widgetLine));
      var inputField = isNumberWidget
        ? '<input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" id="' + inputId + '" class="lab__case-input lab__case-input--number" data-case-idx="' + i + '" ' +
          'aria-describedby="' + helpId + '" placeholder="Le nombre seul…" value="' + esc(c.value || '') + '">'
        : '<textarea id="' + inputId + '" class="lab__case-input lab__case-input--multi" data-case-idx="' + i + '" ' +
          'aria-describedby="' + helpId + '" placeholder="Votre réponse…" rows="3" spellcheck="false">' +
          '\n' + esc(c.value || '') + '</textarea>';

      html +=
        '<div class="lab__case" data-case-index="' + c.index + '">' +
          '<div class="lab__case-header">' +
            '<span class="badge badge--case">Cas ' + c.index + '</span>' +
            '<h4 class="lab__case-title">' + esc(c.label || ('Cas ' + c.index)) + '</h4>' +
            '<span id="' + indicatorId + '" class="lab__case-indicator" data-case-indicator="' + i + '"></span>' +
          '</div>' +
          dataHtml +
          '<div class="lab__case-input-row">' +
            '<label for="' + inputId + '" class="sr-only">Votre réponse pour le Cas ' + c.index + '</label>' +
            inputField +
          '</div>' +
          '<div id="' + feedbackId + '" class="lab__case-feedback" data-case-feedback="' + i + '" hidden></div>' +
        '</div>';
    }

    html += '</div></div>';
    this.editorWrap.innerHTML = html;

    var inputs = this.editorWrap.querySelectorAll('.lab__case-input');
    inputs.forEach(function (inp) {
      inp.addEventListener('input', function () {
        var idx = parseInt(this.getAttribute('data-case-idx'), 10);
        self.analyseCases[idx].value = this.value;
        self.invalidateAnalyseFeedback();
        self.saveDraft();
      });
      inp.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey &&
            !event.isComposing && event.keyCode !== 229) {
          event.preventDefault();
          self.submit();
        }
      });
    });

    // Composants sans code (W0.7) : ordre, association, menu fermé. Le champ texte reste la source de vérité
    // (repli si le script est absent) ; la correction serveur est inchangée.
    if (this.analyseCases.some(function (c) { return c.widgetLine && !/^#\s*@widget:(?:number|text)(?:\s|$)/i.test(c.widgetLine); })) {
      loadScript('/assets/js/lab-widgets.js').then(function () {
        if (!window.LabWidgets) return;
        self.analyseCases.forEach(function (c, idx) {
          if (!c.widgetLine || /^#\s*@widget:(?:number|text)(?:\s|$)/i.test(c.widgetLine)) return;
          var directive = window.LabWidgets.parseDirective(c.widgetLine);
          var field = self.editorWrap.querySelector('.lab__case-input[data-case-idx="' + idx + '"]');
          if (!directive || directive.error || !field) return;
          window.LabWidgets.mount(field.parentNode, field, directive.type, directive.spec);
        });
      }).catch(function () { /* le champ texte reste utilisable */ });
    }

    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(this.editorWrap, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (_) {}
    }
  };

  Lab.prototype.toggleMode = function () {
    if (!this.isAnalyse) return;
    var parsed = null;
    if (this.rawMode) {
      parsed = this.rawTextarea && this.parseAnalyseDraft(this.rawTextarea.value, this.rawFormatRequired);
      if (!parsed) {
        this.setStatus('api_error', 'Conservez le format et les en-têtes des cas ; votre brouillon reste disponible en mode texte.');
        if (this.rawTextarea) this.rawTextarea.focus();
        return;
      }
    }
    this.rawMode = !this.rawMode;

    if (this.rawMode) {
      var currentCode = this.formatAnalyseCode();
      this.editorWrap.innerHTML =
        '<div class="lab__raw-wrap">' +
        '<p class="lab__note">Les lignes de réponse commençant par #, [Cas …], A_COMPLETER ou \\= sont précédées de \\=. Si vous ajoutez une telle ligne ici, précédez-la aussi de \\= et conservez la première ligne.</p>' +
        '<label for="' + this.uid + '-raw" class="sr-only">Grille d’analyse brute</label>' +
        '<textarea id="' + this.uid + '-raw" class="lab__raw-textarea" spellcheck="false">' +
        esc(currentCode) +
        '</textarea></div>';

      var textarea = this.editorWrap.querySelector('.lab__raw-textarea');
      this.rawTextarea = textarea;
      this.rawFormatRequired = true;
      var self = this;
      textarea.addEventListener('input', function () {
        self.invalidateAnalyseFeedback();
        self.saveDraft();
      });
      if (this.controls.mode) {
        this.controls.mode.querySelector('span').textContent = 'Mode formulaire';
      }
    } else {
      for (var i = 0; i < this.analyseCases.length; i++) {
        if (parsed.cases[i]) this.analyseCases[i].value = parsed.cases[i].value;
      }
      this.rawTextarea = null;
      this.rawFormatRequired = false;
      this.renderAnalyseCases();
      if (this.controls.mode) {
        this.controls.mode.querySelector('span').textContent = 'Mode texte';
      }
      this.setStatus('idle', 'Prêt — Renseignez vos réponses et cliquez sur Vérifier');
    }
  };

  Lab.prototype.formatAnalyseCode = function () {
    var out = ANALYSE_FORMAT + '\n';
    if (this.analysePreamble && this.analysePreamble.length > 0) {
      out += this.analysePreamble.join('\n') + '\n\n';
    }
    for (var i = 0; i < this.analyseCases.length; i++) {
      var c = this.analyseCases[i];
      var kindPrefix = c.kind === 'Question' ? 'Question ' : 'Cas ';
      out += '[' + kindPrefix + c.index + (c.label ? ' — ' + c.label : '') + ']\n';
      for (var d = 0; d < c.dataLines.length; d++) {
        out += '# Données : ' + c.dataLines[d] + '\n';
      }
      var val = c.value || '';
      var formatted = val.split('\n').map(function (line) {
        var trimmed = line.trim();
        return line.startsWith(ANALYSE_ESCAPE) || trimmed.startsWith('#') ||
          trimmed === 'A_COMPLETER' || ANALYSE_RESERVED_HEADER.test(trimmed)
          ? ANALYSE_ESCAPE + line : line;
      }).join('\n');
      out += (val ? formatted : 'A_COMPLETER') + '\n';
      if (i < this.analyseCases.length - 1) out += '\n';
    }
    return out;
  };

  Lab.prototype.buildDefaultQuestionTemplate = function (count) {
    var total = count && count > 0 ? count : (this.analyseCases && this.analyseCases.length ? this.analyseCases.length : 3);
    var blocks = [ANALYSE_FORMAT];
    if (this.analysePreamble && this.analysePreamble.length > 0) {
      blocks.push(this.analysePreamble.join('\n'));
    }
    for (var i = 1; i <= total; i++) {
      var existing = this.analyseCases && this.analyseCases[i - 1];
      var headerLabel = existing && existing.label ? ' — ' + existing.label : '';
      var answer = existing && existing.value && existing.value.trim() ? existing.value.trim() : 'Votre réponse structurée ici...';
      blocks.push('[Question ' + i + headerLabel + ']\n' + answer);
    }
    return blocks.join('\n\n') + '\n';
  };

  Lab.prototype.insertTemplate = function () {
    if (!this.isAnalyse || this.running) return;
    if (!this.analyseCases || !this.analyseCases.length) {
      var parsedStarter = parseAnalyseStarter(this.starter);
      if (parsedStarter.cases.length) {
        this.analysePreamble = parsedStarter.preamble;
        this.analyseCases = parsedStarter.cases;
      } else {
        this.analysePreamble = [];
        this.analyseCases = [
          { index: 1, kind: 'Question', label: 'Analyse de la situation', dataLines: [], value: '' },
          { index: 2, kind: 'Question', label: 'Diagnostic et justification', dataLines: [], value: '' },
          { index: 3, kind: 'Question', label: 'Recommandation opérationnelle', dataLines: [], value: '' }
        ];
      }
    }

    if (this.rawMode && this.rawTextarea) {
      var rawVal = String(this.rawTextarea.value || '');
      var hasMarkers = /\[(?:question|cas)\s*\d+/i.test(rawVal);
      if (!hasMarkers) {
        var preserved = rawVal.replace(/^#\s*Format\s+REVI-ANALYSE:1\s*/i, '').trim();
        if (preserved && this.analyseCases[0] && !this.analyseCases[0].value) {
          this.analyseCases[0].value = preserved;
        }
        this.rawTextarea.value = this.buildDefaultQuestionTemplate(this.analyseCases.length);
        this.rawFormatRequired = true;
      } else {
        for (var m = 0; m < this.analyseCases.length; m++) {
          var cItem = this.analyseCases[m];
          var markerRe = new RegExp('\\[(?:question|cas)\\s*' + cItem.index + '\\b', 'i');
          if (!markerRe.test(rawVal)) {
            rawVal = rawVal.replace(/\s*$/, '\n\n[Question ' + cItem.index + (cItem.label ? ' — ' + cItem.label : '') + ']\nVotre réponse structurée ici...\n');
          }
        }
        this.rawTextarea.value = rawVal;
      }
      this.invalidateAnalyseFeedback();
      this.saveDraft();
      this.setStatus('idle', 'Trame [Question N] pré-remplie dans l’éditeur.');
      return;
    }

    for (var i = 0; i < this.analyseCases.length; i++) {
      var c = this.analyseCases[i];
      if (c.widgetLine && !/^#\s*@widget:text(?:\s|$)/i.test(c.widgetLine)) continue;
      if (!c.value || !c.value.trim()) {
        c.value = '[Question ' + c.index + (c.label ? ' — ' + c.label : '') + '] ';
      } else if (!/\[(?:question|cas)\s*\d+/i.test(c.value)) {
        c.value = '[Question ' + c.index + (c.label ? ' — ' + c.label : '') + ']\n' + c.value;
      }
    }
    this.renderAnalyseCases();
    this.invalidateAnalyseFeedback();
    this.saveDraft();
    this.setStatus('idle', 'Trame [Question N] restaurée.');
  };

  Lab.prototype.updateAnalyseFeedback = function (report) {
    var results = report.results || [];
    var casesEls = this.editorWrap.querySelectorAll('.lab__case');
    for (var i = 0; i < casesEls.length; i++) {
      var el = casesEls[i];
      var indicator = el.querySelector('[data-case-indicator]');
      var feedback = el.querySelector('[data-case-feedback]');
      var res = results[i];

      el.classList.remove('lab__case--ok', 'lab__case--ko');
      if (indicator) indicator.innerHTML = '';
      if (feedback) { feedback.hidden = true; feedback.innerHTML = ''; }

      if (res && res.ok) {
        el.classList.add('lab__case--ok');
        if (indicator) {
          indicator.innerHTML = '<span class="lab__tag lab__tag--ok">' + icon('check') + ' Repères reconnus</span>';
        }
      } else if ((res && !res.ok) || (report.stop && report.stop.testIndex === i && report.stop.reason === 'wrong_output')) {
        el.classList.add('lab__case--ko');
        if (indicator) {
          indicator.innerHTML = '<span class="lab__tag lab__tag--ko">' + icon('x') + ' À revoir</span>';
        }
        if (feedback) {
          feedback.hidden = false;
          var msg = (report.stop && report.stop.testIndex === i && report.stop.userMessage)
            ? esc(report.stop.userMessage)
            : 'Réponse incorrecte. Vérifiez vos calculs ou votre raisonnement.';
          feedback.innerHTML = '<p class="lab__case-hint">' + icon('warning') + ' ' + msg + '</p>';
        }
      } else if (report.stop && report.stop.testIndex === i) {
        if (indicator) {
          indicator.innerHTML = '<span class="lab__tag">' + icon('warning') + ' Vérification interrompue</span>';
        }
        if (feedback) {
          feedback.hidden = false;
          var stopMsg = report.stop.userMessage ? esc(report.stop.userMessage) : 'La vérification n’a pas pu être effectuée. Réessayez.';
          feedback.innerHTML = '<p class="lab__case-hint">' + icon('warning') + ' ' + stopMsg + '</p>';
        }
      }

      var input = el.querySelector('.lab__case-input');
      if (input) {
        var description = this.uid + '-case-help';
        if (indicator && indicator.textContent) description += ' ' + indicator.id;
        if (feedback && !feedback.hidden && feedback.textContent) description += ' ' + feedback.id;
        input.setAttribute('aria-describedby', description);
      }
    }
  };

  Lab.prototype.invalidateAnalyseFeedback = function () {
    if (this.reportEl.hidden) return;
    this.reportEl.hidden = true;
    this.tutorEl.hidden = true;
    this.lastOutcome = null;
    this.updateAnalyseFeedback({ results: [] });
    this.refreshHelpState();
    this.setStatus('idle', 'Réponses modifiées. Relancez la vérification formative.');
  };

  Lab.prototype.initEditor = function () {
    var self = this;

    if (this.isAnalyse) {
      var restored = this.initAnalyseForm();
      var readyMessage = this.exerciseId
        ? 'Prêt — Renseignez vos réponses et cliquez sur Vérifier'
        : 'Prêt — Brouillon sans vérification automatique.';
      this.setStatus(restored ? 'idle' : 'api_error', restored
        ? readyMessage
        : 'Le brouillon ne correspond pas aux en-têtes des cas ; il reste disponible en mode texte.');
      return;
    }

    if (this.readonly) {
      // La grammaire n'est chargée que par le chemin Monaco : l'attendre ici, sinon le code reste monochrome.
      this.paintStatic();
      loadPseudoGrammar().then(function () { self.paintStatic(); });
      this.setStatus('idle', 'Lecture seule : le code est affiché sans éditeur.');
      return;
    }

    withTimeout(loadMonaco(), MONACO_TIMEOUT_MS).then(function (monaco) {
      self.editorWrap.innerHTML = '';
      var host = document.createElement('div');
      host.className = 'lab__editor';
      host.style.height = self.height + 'px';
      self.editorWrap.appendChild(host);

      self.editor = monaco.editor.create(host, {
        value: self.loadDraft(),
        language: monacoLanguage(self.language),
        theme: currentThemeName(),
        automaticLayout: true,
        fontSize: 13,
        lineHeight: 21,
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        tabSize: 4,
        insertSpaces: true,
        renderWhitespace: 'selection',
        lineNumbersMinChars: 3,
        padding: { top: 12, bottom: 12 },
        wordWrap: 'on',
        quickSuggestions: false,
        wordBasedSuggestions: 'off',
        tabCompletion: 'off',
        occurrencesHighlight: 'off',
        scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
        ariaLabel: 'Éditeur de code ' + languageLabel(self.language),
        // L'atelier n'exécute jamais à la frappe : le quota est partagé.
        tabFocusMode: false
      });

      var timer = null;
      self.editor.onDidChangeModelContent(function () {
        clearTimeout(timer);
        timer = setTimeout(function () { self.saveDraft(); }, 600);
      });

      self.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function () {
        if (!self.running) self.run();
      });

      self.refreshHighlightBadge();
      self.setStatus('idle', 'Prêt — Ctrl + Entrée pour exécuter');
    }).catch(function () {
      self.paintFallback('L’éditeur enrichi n’a pas pu être chargé. Vous pouvez coder dans cette zone : tout le reste fonctionne.');
      self.setStatus('idle', 'Prêt');
    });
  };

  function tokenRule(palette, token) {
    if (!palette || !token) return null;
    for (var i = 0; i < palette.rules.length; i++) {
      if (palette.rules[i].token === token) return palette.rules[i];
    }
    return null;
  }

  /** Lab en lecture seule : code colorisé dans un <pre>, sans Monaco (couleurs du thème courant). */
  Lab.prototype.paintStatic = function () {
    if (!this.editorWrap) return;
    var PG = window.PseudoGrammar;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var palette = PG && PG.THEMES ? PG.THEMES[dark ? 'dark' : 'light'] : null;
    var colored = Boolean(palette) && monacoLanguage(this.language) === 'pseudocode';
    var pre = document.createElement('pre');
    pre.className = 'lab__static';
    pre.tabIndex = 0;
    pre.setAttribute('role', 'region');
    pre.setAttribute('aria-label', 'Code en lecture seule, ' + languageLabel(this.language));
    pre.style.height = this.height + 'px';
    if (palette) {
      pre.style.background = palette.colors['editor.background'];
      pre.style.color = palette.colors['editor.foreground'];
    }
    var state = { inBlockComment: false };
    var code = String(this.starter || '').replace(/\n$/, '');
    code.split('\n').forEach(function (line, index) {
      if (index > 0) pre.appendChild(document.createTextNode('\n'));
      var parts = colored ? PG.tokenizeLine(line, state) : [{ type: 'identifier', text: line }];
      parts.forEach(function (part) {
        var rule = colored ? tokenRule(palette, PG.MONACO_TOKEN[part.type]) : null;
        if (!rule) {
          pre.appendChild(document.createTextNode(part.text));
          return;
        }
        var span = document.createElement('span');
        span.textContent = part.text;
        span.style.color = '#' + rule.foreground;
        if (rule.fontStyle) span.style.fontStyle = rule.fontStyle;
        pre.appendChild(span);
      });
    });
    this.editorWrap.innerHTML = '';
    this.editorWrap.appendChild(pre);
    this.staticEl = pre;
    if (staticLabs.indexOf(this) === -1) staticLabs.push(this);
    watchTheme();
  };

  /** Pastille « Sans coloration » quand le langage n'a pas de grammaire Monaco. */
  Lab.prototype.refreshHighlightBadge = function () {
    var monaco = window.monaco;
    if (!monaco || !monaco.languages || !monaco.languages.getLanguages) return;
    var id = monacoLanguage(this.language);
    var known = monaco.languages.getLanguages().some(function (entry) { return entry.id === id; });
    if (!known) console.warn('[code-lab] langage sans coloration : ' + this.language);
    if (!this.nohlBadge) {
      var badge = document.createElement('span');
      badge.className = 'lab__badge-provenance';
      badge.setAttribute('data-mode', 'no-highlight');
      badge.textContent = 'Sans coloration';
      badge.title = 'Ce langage n’a pas de coloration syntaxique dans l’éditeur.';
      if (this.bar && this.controls) this.bar.insertBefore(badge, this.controls.status);
      this.nohlBadge = badge;
    }
    this.nohlBadge.hidden = known;
  };

  Lab.prototype.setEditorLanguage = function (language) {
    this.language = language;
    this.isAnalyse = String(language || '').toLowerCase().trim() === 'analyse';
    if (this.controls) {
      if (this.controls.run) {
        this.controls.run.hidden = this.isAnalyse;
        var runSpan = this.controls.run.querySelector('span');
        if (runSpan) runSpan.textContent = this.getRunLabel();
      }
      if (this.controls.stop && this.isAnalyse) this.controls.stop.hidden = true;
      if (this.controls.insertTemplate) this.controls.insertTemplate.hidden = !this.isAnalyse;
      if (this.controls.mode) this.controls.mode.hidden = !this.isAnalyse;
      if (this.controls.submit) {
        var subSpan = this.controls.submit.querySelector('span');
        if (subSpan) subSpan.textContent = this.getSubmitLabel();
      }
    }
    if (this.stdinBlock) this.stdinBlock.hidden = this.isAnalyse || String(language || '').toLowerCase().trim() === 'shell-sim';
    if (this.consoleEl) this.consoleEl.hidden = this.isAnalyse;
    if (this.modeBadgeEl) this.modeBadgeEl.hidden = !this.isAnalyse;
    this.saveDraft();
    if (this.editor && window.monaco) {
      window.monaco.editor.setModelLanguage(this.editor.getModel(), monacoLanguage(language));
      this.refreshHighlightBadge();
    }
    this.setCode(this.loadDraft());
    this.updateProvenanceBadge();
  };

  Lab.prototype.loadLanguages = function () {
    var self = this;
    fetch('/api/execute/languages', { headers: { Accept: 'application/json' } })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        var list = data && Array.isArray(data.languages) ? data.languages : [];
        if (!list.length) throw new Error('catalogue vide');
        self.controls.picker.innerHTML = list.map(function (lang) {
          return '<option value="' + esc(lang.id) + '"' +
            (lang.id === self.language ? ' selected' : '') + '>' + esc(lang.label) + '</option>';
        }).join('');
        self.controls.picker.addEventListener('change', function () {
          self.setEditorLanguage(self.controls.picker.value);
        });
      })
      .catch(function () {
        // Repli local : on ne bloque jamais l'atelier sur un catalogue indisponible.
        self.controls.picker.innerHTML = '<option value="' + esc(self.language) + '" selected>' +
          esc(self.language === 'python' ? 'Python' : self.language) + '</option>';
      });
  };

  // ── Actions ────────────────────────────────────────────────────────────

  Lab.prototype.run = function () {
    var self = this;
    if (this.running) return;

    var code = this.getCode();
    if (!code.trim()) {
      this.setStatus('idle', 'Écrivez du code avant d’exécuter.');
      return;
    }

    this.setBusy(true, 'Exécution…');
    this.setStatus('running');
    this.setPane('detail', '');
    this.lastOutcome = null;
    this.refreshHelpState();
    var activeRun = {};
    this.activeRun = activeRun;

    loadRouter().then(function (router) {
      if (self.activeRun !== activeRun) return null;
      self.router = router;
      activeRun.router = router;
      if (isPseudoLanguage(self.language) && (!router || !router.supportsBrowser || !router.supportsBrowser(self.language))) {
        return runPseudoInBrowser(code, self.stdinEl.value, { timeoutMs: 6000 });
      }
      var runOptions = { timeoutMs: 6000 };
      if (self.machine && self.language === 'shell-sim') {
        ['user', 'host', 'kernel', 'cwd', 'fs', 'allow', 'tilde', 'redirect', 'permissions', 'sudoers'].forEach(function (key) {
          if (self.machine[key] !== undefined) runOptions[key] = self.machine[key];
        });
      }
      return router.execute(self.language, code, self.stdinEl.value, runOptions);
    }).then(function (payload) {
      if (self.activeRun !== activeRun) return;
      self.lastOutcome = payload;

      var stdout = payload.stdout || '';
      var stderr = payload.stderr || '';
      var compileError = payload.compileError || '';

      self.setPane('out', stdout, stdout.trim() ? String(stdout.trim().split('\n').length) : 0);
      var errText = [compileError, stderr].filter(function (part) { return part && part.trim(); }).join('\n\n');
      self.setPane('err', errText, errText.trim() ? String(errText.trim().split('\n').length) : 0);
      self.renderDetails(payload);
      if (self.previewIframe) self.renderPreview(stdout);

      var statusText = payload.status === 'success'
        ? (stdout.trim() ? 'Exécution terminée' : 'Exécution terminée (aucune sortie)')
        : (payload.userMessage || STATUS_LABEL[payload.status] || '');
      self.setStatus(payload.status, statusText);

      if (compileError.trim() || stderr.trim() || payload.status === 'compile_error' || payload.status === 'runtime_error' || payload.status === 'timeout') {
        self.showTab('err');
      } else if (self.previewIframe && /<[a-z][\s\S]*>/i.test(stdout)) {
        self.showTab('preview');
      } else {
        self.showTab('out');
      }

      if ((compileError.indexOf('EOFError') !== -1 || stderr.indexOf('EOFError') !== -1) && self.stdinBlock) {
        self.stdinBlock.open = true;
        if (self.stdinEl && !self.stdinEl.value.trim()) {
          try { self.stdinEl.focus(); } catch (_) {}
        }
      }
      self.refreshHelpState();
    }).catch(function (err) {
      if (self.activeRun !== activeRun) return;
      var msg = err && err.message ? err.message : 'Impossible de joindre le service d’exécution.';
      self.setStatus('api_error', msg);
      self.renderDetails({ status: 'api_error', userMessage: msg });
      self.showTab('detail');
    }).then(function () {
      if (self.activeRun !== activeRun) return;
      self.activeRun = null;
      self.setBusy(false);
    });
  };

  Lab.prototype.renderDetails = function (payload) {
    var rows = [];
    function row(label, value) {
      if (value === undefined || value === null || value === '') return;
      rows.push('<div class="lab__detail-row"><span>' + esc(label) + '</span><span>' +
        esc(String(value)) + '</span></div>');
    }

    row('État', STATUS_LABEL[payload.status] || payload.status);
    row('Langage', this.language);
    row('Environnement', payload.provenance === 'browser' ? 'Navigateur (local, instantané)' : 'Serveur d’exécution distant');
    row('Code de sortie', payload.exitCode);
    row('Temps d’exécution', payload.executionTime === null || payload.executionTime === undefined
      ? null : payload.executionTime + ' s');
    row('Mémoire', payload.memory === null || payload.memory === undefined
      ? null : payload.memory + ' Ko');
    row('Lien de partage', payload.permalink);
    row('Moteur d’exécution', payload.provider);
    if (payload.quota) {
      row('Exécutions restantes aujourd’hui', payload.quota.remaining + ' / ' + payload.quota.limit);
    }
    if (payload.userMessage) {
      rows.push('<div class="lab__detail-row"><span>Message</span><span>' +
        esc(payload.userMessage) + '</span></div>');
    }

    var warnings = (payload.warnings || []).filter(Boolean);
    var html = rows.join('');
    if (warnings.length) {
      html += '<div class="lab__detail-row"><span>Remarques</span><span>' +
        esc(warnings.join(' · ')) + '</span></div>';
    }
    if (payload.raw) {
      html += '<div class="lab__diag-cell" data-kind="raw"><b>Réponse brute du service</b><pre>' +
        esc(payload.raw) + '</pre></div>';
    }

    this.setPane('detail', '');
    this.panes.detail.innerHTML = html || '';
    if (!html) this.panes.detail.setAttribute('data-empty', '1');
  };

  Lab.prototype.submit = function () {
    var self = this;
    if (this.running || !this.exerciseId || this.gradingSuspended) return;

    var code = this.getCode();
    if (!code.trim()) {
      this.setStatus('idle', 'Écrivez du code avant de valider.');
      return;
    }
    if (this.isAnalyse && this.rawMode && !this.parseAnalyseDraft(code, this.rawFormatRequired)) {
      this.setStatus('api_error', 'Conservez le format et les en-têtes des cas ; votre brouillon reste disponible en mode texte.');
      if (this.rawTextarea) this.rawTextarea.focus();
      return;
    }

    this.setBusy(true, 'Correction…');
    this.setStatus('running', this.isAnalyse ? 'Vérification formative en cours…' : 'Vérification des tests…');
    this.reportEl.hidden = true;
    if (this.isAnalyse) {
      this.lastOutcome = null;
      this.tutorEl.hidden = true;
      this.updateAnalyseFeedback({ results: [] });
    }

    postJSON('/api/exercise/submit', { exerciseId: this.exerciseId, code: code })
      .then(function (result) {
        if (!result.ok) {
          var kind = result.status === 429 ? 'rate_limited' : 'api_error';
          var message = httpMessage(result.status, result.data);
          if (self.isAnalyse) message = 'Vérification formative indisponible : ' + message;
          self.setStatus(kind, message);
          self.reportEl.hidden = false;
          self.reportEl.innerHTML = '<div class="lab__report-head" data-kind="ko">' +
            icon('warning') + '<span>' + esc(message) + '</span></div>';
          return;
        }

        if (self.isAnalyse && self.getCode() !== code) {
          self.setStatus('idle', 'Les réponses ont changé pendant la vérification. Relancez la vérification formative.');
          return;
        }

        var report = result.data || {};
        self.renderReport(report);
        if (self.isAnalyse && self.analyseCases) {
          self.updateAnalyseFeedback(report);
        }

        // L'erreur du premier test en échec alimente le tuteur IA.
        self.lastOutcome = report.stop
          ? {
              stop: report.stop,
              stderr: report.stop.stderr,
              compileError: report.stop.compileError,
              status: report.stop.reason,
              expected: report.stop.expected,
              actual: report.stop.actual
            }
          : null;
        self.refreshHelpState();

        var allPassed = self.isAnalyse ? analyseIsComplete(report) : report.total > 0 && report.passed === report.total;
        var providerStopped = report.stop && ['api_error', 'rate_limited', 'unknown_error', 'cancelled'].indexOf(report.stop.reason) !== -1;
        if (!providerStopped) {
          if (allPassed) {
            self.solved = true;
          } else {
            self.failuresCount += 1;
          }
          self.saveAttemptState();
          // progress-sync.js écoute rd:exercise-attempt (miroir local ; le serveur reste la source de vérité).
          // Les chapitres compléments hors programme (data-complement="1") sont exclus de la maîtrise.
          if (!self.isAnalyse && !self.isComplement) self.emitAttempt(report, allPassed);
        }
        self.refreshRevealState();

        var failedStatus = report.stop && Object.prototype.hasOwnProperty.call(STATUS_LABEL, report.stop.reason)
          ? report.stop.reason : 'runtime_error';
        self.setStatus(allPassed ? 'success' : failedStatus,
          self.isAnalyse ? analyseSummary(report) : (allPassed
            ? 'Exercice validé'
            : 'Exercice à revoir : ' + report.passed + ' / ' + report.total + ' test(s) validé(s)'));
      })
      .catch(function () {
        self.setStatus('api_error', self.isAnalyse
          ? 'Vérification formative indisponible. Impossible de joindre le serveur.'
          : 'Impossible de joindre le serveur de correction.');
      })
      .then(function () { self.setBusy(false); });
  };

  /** Notifie la plateforme d'une tentative corrigée par le serveur (bulle jusqu'à document et window). */
  Lab.prototype.emitAttempt = function (report, solved) {
    if (this.isComplement || !this.exerciseId || typeof CustomEvent !== 'function') return;
    try {
      this.root.dispatchEvent(new CustomEvent('rd:exercise-attempt', {
        bubbles: true,
        detail: {
          exerciseId: this.exerciseId,
          solved: Boolean(solved),
          attemptsCount: this.failuresCount + (this.solved ? 1 : 0),
          bestPassed: Number(report.passed) || 0,
          totalTests: Number(report.total) || 0,
          lastCode: this.getCode()
        }
      }));
    } catch (_) {}
  };

  Lab.prototype.renderReport = function (report) {
    var total = report.total || 0;
    var passed = report.passed || 0;
    var isAnalyse = this.isAnalyse;
    var allPassed = isAnalyse ? analyseIsComplete(report) : total > 0 && passed === total;
    var heading = isAnalyse ? analyseSummary(report) : passed + ' / ' + total + ' test(s) validé(s)' +
      (allPassed ? ' — exercice réussi' : '');

    var html = '<div class="lab__report-head" data-kind="' + (allPassed ? 'ok' : 'ko') + '">' +
      icon(allPassed ? 'check-circle' : 'warning') +
      '<span>' + esc(heading) + '</span></div>';

    if (isAnalyse) {
      html += '<p class="lab__formative-reminder">Ce retour ne donne pas de note et ne valide pas les acquis.</p>';
      if (report.stop && Array.isArray(report.results) && report.results.length < total) {
        html += '<p class="lab__formative-reminder">Les cas restants n’ont pas été vérifiés.</p>';
      }
    }

    if (Array.isArray(report.results) && report.results.length) {
      html += '<ul class="lab__tests">' + report.results.map(function (item) {
        return '<li data-ok="' + (item.ok ? '1' : '0') + '">' +
          icon(item.ok ? 'check' : 'x') + '<span>' + esc(item.label) +
          (isAnalyse ? (item.ok ? ' — repères reconnus' : ' — à revoir') : '') + '</span></li>';
      }).join('') + '</ul>';
    }

    var stop = report.stop;
    if (stop) {
      if (isAnalyse) {
        if (stop.reason === 'wrong_output') {
          html += this.diagBlock((stop.label || 'Ce cas') + ' est à revoir', [
            ['Votre réponse', stop.actual],
            ['Pour avancer', stop.userMessage || 'Vérifiez vos calculs ou votre raisonnement.']
          ]);
        } else {
          html += this.diagBlock('La vérification n’a pas pu être effectuée', [
            ['Information', stop.userMessage || 'Réessayez.']
          ]);
        }
      } else if (stop.reason === 'compile_error') {
        html += this.diagBlock('Le programme ne compile pas', [
          ['Message du compilateur', stop.compileError || stop.userMessage || 'Erreur de syntaxe ou de compilation.'],
          ['Entrée', stop.input]
        ]);
      } else if (stop.reason === 'runtime_error' || stop.reason === 'timeout') {
        html += this.diagBlock(
          stop.reason === 'timeout' ? 'Délai d’exécution dépassé' : 'Le programme s’est arrêté sur une erreur',
          [
            ['Message d’erreur', stop.stderr || stop.userMessage || STATUS_LABEL[stop.reason]],
            ['Code de sortie', stop.exitCode !== undefined && stop.exitCode !== null ? String(stop.exitCode) : ''],
            ['Votre sortie', stop.actual]
          ]
        );
      } else if (stop.reason === 'wrong_output' && stop.example) {
        html += '<div class="lab__diag">' +
          '<div class="lab__diag-title">' + icon('search') +
          '<span>L’exemple affiché n’est pas validé</span></div>' +
          '<div class="lab__diag-grid">' +
          this.diagCell('Entrée', stop.input || '(aucune)', 'input') +
          this.diagCell('Sortie attendue', stop.expected, 'expected') +
          this.diagCell('Votre sortie', stop.actual || '(vide)', 'actual') +
          '</div>' +
          (stop.hint || stop.category
            ? '<p class="lab__diag-hint">' + icon('lightbulb') + '<span>' + esc(stop.hint || stop.category) + '</span></p>'
            : '') +
          '</div>';
      } else if (stop.reason === 'wrong_output' && stop.hidden) {
        var diagMsg = stop.hint || stop.category || stop.userMessage || 'La sortie obtenue diffère du résultat attendu.';
        var hiddenCells = this.diagCell('Indice d’écart', diagMsg, 'hint');
        if (stop.actual !== undefined) {
          hiddenCells += this.diagCell('Votre sortie', stop.actual || '(vide)', 'actual');
        } else if (stop.actualRedacted) {
          hiddenCells += this.diagCell('Votre sortie', '(masquée car identique aux données secrètes du test)', 'actual');
        }
        html += '<div class="lab__diag">' +
          '<div class="lab__diag-title">' + icon('search') +
          '<span>' + esc(stop.label || 'Un test caché') + ' n’est pas validé</span></div>' +
          '<div class="lab__diag-grid">' + hiddenCells + '</div>' +
          '<p class="lab__diag-hint">' + icon('lock') +
          '<span>Les données d’entrée et la sortie attendue des tests cachés restent confidentielles.</span></p>' +
          '</div>';
      } else if (stop.hidden || stop.example) {
        var title = STATUS_LABEL[stop.reason] || 'La vérification n’a pas pu être exécutée';
        var unavailable = ['api_error', 'rate_limited', 'unknown_error'].indexOf(stop.reason) !== -1;
        var guidance = unavailable ? 'Réessayez lorsque le service est disponible.' :
          'Exécutez votre programme avec l’exemple fourni ou vos propres valeurs pour examiner son comportement.';
        if (stop.hidden) guidance = 'Les données des tests sont cachées. ' + guidance;
        html += this.diagBlock(title, [['Pour avancer', guidance]]);
      } else if (stop.reason === 'wrong_output') {
        html += '<div class="lab__diag">' +
          '<div class="lab__diag-title">' + icon('search') +
          '<span>Premier test en échec — ' + esc(stop.label) + '</span></div>' +
          '<div class="lab__diag-grid">' +
          this.diagCell('Entrée', stop.input || '(aucune)', 'input') +
          this.diagCell('Sortie attendue', stop.expected, 'expected') +
          this.diagCell('Votre sortie', stop.actual || '(vide)', 'actual') +
          '</div></div>';
      } else {
        html += this.diagBlock('Le test n’a pas pu être exécuté', [
          ['Information', stop.userMessage || STATUS_LABEL[stop.reason] || stop.reason]
        ]);
      }
    }

    if (!allPassed && report.stop && (!isAnalyse || report.stop.reason === 'wrong_output') &&
        (!(report.stop.hidden || report.stop.example) ||
        ['wrong_output', 'compile_error', 'runtime_error', 'timeout'].indexOf(report.stop.reason) !== -1)) {
      html += '<div class="lab__report-help">' +
        '<button type="button" class="lab__btn lab__btn--inline-help" data-lab-report-help>' +
        icon('brain') + '<span>' + (isAnalyse ? 'Obtenir une aide formative générale' : 'Demander au tuteur IA d’expliquer l’erreur') + '</span></button>' +
        '</div>';
    }

    if (allPassed && report.quota) {
      html += '<p class="lab__note">' + icon('check') + ' Exécutions restantes aujourd’hui : ' +
        report.quota.remaining + ' / ' + report.quota.limit + '.</p>';
    }

    this.reportEl.innerHTML = html;
    this.reportEl.hidden = false;

    var reportHelpBtn = this.reportEl.querySelector('[data-lab-report-help]');
    if (reportHelpBtn) {
      var self = this;
      reportHelpBtn.addEventListener('click', function () {
        self.explain();
      });
    }
  };

  Lab.prototype.diagCell = function (label, value, kind) {
    return '<div class="lab__diag-cell" data-kind="' + esc(kind) + '"><b>' + esc(label) + '</b><pre>' +
      esc(value === undefined || value === null || value === '' ? '(vide)' : value) + '</pre></div>';
  };

  Lab.prototype.diagBlock = function (title, rows) {
    var cells = rows.filter(function (pair) {
      return pair[1] !== undefined && pair[1] !== null && pair[1] !== '';
    }).map(function (pair) {
      return '<div class="lab__diag-cell"><b>' + esc(pair[0]) + '</b><pre>' + esc(pair[1]) + '</pre></div>';
    }).join('');
    return '<div class="lab__diag"><div class="lab__diag-title">' + icon('warning') + '<span>' +
      esc(title) + '</span></div><div class="lab__diag-grid">' + cells + '</div></div>';
  };

  Lab.prototype.explain = function () {
    var self = this;
    if (this.running || !this.canExplain()) return;

    var outcome = this.lastOutcome || {};
    var stop = outcome.stop || {};

    this.setBusy(true, this.isAnalyse ? 'Préparation de l’aide…' : 'Le tuteur rédige…');
    this.setStatus('running', this.isAnalyse ? 'Préparation de l’aide formative générale…' : 'Le tuteur analyse votre code…');
    this.tutorEl.hidden = false;
    this.tutorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    this.tutorText.innerHTML = '<span class="lab__note">' + icon('hourglass') +
      (this.isAnalyse ? ' Préparation de l’aide générale…</span>' : ' Analyse de votre code en cours…</span>');
    this.tutorNotice.hidden = true;

    postJSON('/api/code-help', {
      exerciseId: this.exerciseId || undefined,
      code: this.getCode(),
      stdout: outcome.stdout || '',
      stderr: stop.stderr || outcome.stderr || '',
      compileError: stop.compileError || outcome.compileError || '',
      expected: stop.expected || outcome.expected || '',
      actual: stop.actual || outcome.actual || '',
      status: stop.reason || outcome.status || '',
      failingCaseLabel: stop.label || '',
      question: this.questionEl ? this.questionEl.value || '' : ''
    }).then(function (result) {
      if (!result.ok) {
        self.tutorText.innerHTML = '<span class="lab__note">' + icon('warning') + ' ' +
          esc(httpMessage(result.status, result.data)) + '</span>';
        self.setStatus('api_error', self.isAnalyse ? 'L’aide formative est indisponible' : 'Le tuteur IA est indisponible');
        return;
      }
      var data = result.data || {};
      self.tutorText.innerHTML = formatTutorText(data.explanation || '');
      if (data.notice) {
        self.tutorNotice.hidden = false;
        self.tutorNotice.innerHTML = icon('ban') + '<span>' + esc(data.notice) + '</span>';
      }
      self.setStatus('idle', 'Explications fournies — à vous de corriger');
    }).catch(function () {
      self.tutorText.innerHTML = '<span class="lab__note">' + icon('warning') +
        (self.isAnalyse ? ' Impossible de joindre l’aide formative pour le moment.</span>' : ' Impossible de joindre le tuteur IA pour le moment.</span>');
    }).then(function () {
      self.setBusy(false);
    });
  };

  Lab.prototype.renderPreview = function (stdout) {
    if (!this.previewIframe || !this.panes.preview) return;
    var raw = String(stdout || '').trim();
    if (!raw || !/<[a-z][\s\S]*>/i.test(raw)) {
      this.previewIframe.removeAttribute('srcdoc');
      this.panes.preview.setAttribute('data-empty', '1');
      return;
    }
    this.panes.preview.removeAttribute('data-empty');
    var hasDoc = /^\s*<!doctype\s+html\b|^\s*<html\b/i.test(raw);
    this.previewIframe.srcdoc = hasDoc
      ? raw
      : '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<style>*,*::before,*::after{box-sizing:border-box}body{font-family:system-ui,-apple-system,sans-serif;margin:0;padding:14px;color:#1c1917;background:#fff;line-height:1.5}</style>' +
        '</head><body>' + raw + '</body></html>';
  };

  Lab.prototype.reset = function () {
    if (this.running) return;
    this.clearDraft();

    if (this.isAnalyse && this.analyseCases) {
      for (var i = 0; i < this.analyseCases.length; i++) {
        this.analyseCases[i].value = '';
      }
      var hasClosedWidgets = !this.rawMode && this.analyseCases.some(function (c) {
        return c.widgetLine && !/^#\s*@widget:(?:number|text)(?:\s|$)/i.test(c.widgetLine);
      });
      if (hasClosedWidgets) {
        this.renderAnalyseCases();
      } else {
        var inputs = this.editorWrap.querySelectorAll('.lab__case-input');
        for (var j = 0; j < inputs.length; j++) {
          inputs[j].value = '';
        }
        var casesEls = this.editorWrap.querySelectorAll('.lab__case');
        for (var k = 0; k < casesEls.length; k++) {
          casesEls[k].classList.remove('lab__case--ok', 'lab__case--ko');
          var ind = casesEls[k].querySelector('[data-case-indicator]');
          if (ind) ind.innerHTML = '';
          var fb = casesEls[k].querySelector('[data-case-feedback]');
          if (fb) { fb.hidden = true; fb.innerHTML = ''; }
        }
      }
      if (this.rawTextarea) {
        this.rawTextarea.value = this.formatAnalyseCode();
      }
      this.lastOutcome = null;
      this.reportEl.hidden = true;
      this.tutorEl.hidden = true;
      this.setStatus('idle', 'Prêt — Réponses réinitialisées');
      this.refreshHelpState();
      return;
    }

    this.setCode(this.starter);
    if (this.stdinEl && typeof this.initialStdin === 'string') {
      this.stdinEl.value = this.initialStdin;
      if (this.stdinBlock) {
        this.stdinBlock.open = Boolean(this.initialStdin.trim());
      }
    }
    this.lastOutcome = null;
    this.reportEl.hidden = true;
    this.tutorEl.hidden = true;
    this.setPane('out', '');
    this.setPane('err', '');
    this.setPane('detail', '');
    if (this.previewIframe) this.renderPreview('');
    this.setStatus('idle', 'Code de départ restauré');
    this.refreshHelpState();
  };

  Lab.prototype.wire = function () {
    var self = this;
    if (this.controls.run) this.controls.run.addEventListener('click', function () { self.run(); });
    if (this.controls.stop) this.controls.stop.addEventListener('click', function () { self.stop(); });
    if (this.controls.submit) this.controls.submit.addEventListener('click', function () { self.submit(); });
    if (this.controls.help) this.controls.help.addEventListener('click', function () { self.explain(); });
    if (this.controls.insertTemplate) this.controls.insertTemplate.addEventListener('click', function () { self.insertTemplate(); });
    if (this.controls.reset) this.controls.reset.addEventListener('click', function () { self.reset(); });
    if (this.controls.mode) this.controls.mode.addEventListener('click', function () { self.toggleMode(); });
  };

  // ========================
  // Démarrage
  // ========================

  function start() {
    var labs = Array.prototype.slice.call(document.querySelectorAll('[data-lab]'));
    labs.forEach(function (root) {
      if (root.getAttribute('data-lab-ready') === '1') return;
      root.setAttribute('data-lab-ready', '1');

      var lab = new Lab(root);
      root.__lab = lab;
      lab.mount();
      lab.wire();
      lab.setStatus('idle', 'Prêt');
      lab.initEditor();
      lab.updateProvenanceBadge();
      if (lab.withPicker && lab.controls.picker) lab.loadLanguages();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  window.CodeLab = { start: start };
})();

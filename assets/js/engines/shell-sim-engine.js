/**
 * Terminal simulé à liste blanche (cours Linux) — version 1.
 * Déterministe, sans aucune entrée/sortie réelle : pas de système de fichiers
 * hôte, pas de réseau, pas d'horloge, pas d'évaluation de code.
 * Compatible navigateur (global ShellSimEngine) et Node.js (module.exports).
 *
 * API :
 *   ShellSimEngine.execute(script, stdin, options) -> Promise<résultat>
 *   ShellSimEngine.createSession(options) -> { exec(line), state() }
 *
 * options = { fs, user, host, cwd, allow, maxSteps, timeoutMs, kernel }
 *   - allow : noms de commandes autorisées (défaut : whoami, pwd, echo, uname, ls) ;
 *   - maxSteps : nombre maximal de commandes exécutées ;
 *   - timeoutMs : budget de temps simulé, 1 ms par commande exécutée.
 *
 * Syntaxe prise en charge : une commande par ligne, séparateurs « ; », « && », « || »
 * (un seul niveau, évaluation de gauche à droite), guillemets simples et doubles,
 * commentaires « # » en début de mot. Tout le reste ($, |, >, <, \, `, ( ), *, ?, [ ], { }, &)
 * est refusé sans exécution de la ligne concernée.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./engine-interface'));
  } else {
    root.ShellSimEngine = factory(root.ExecutionInterface);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (ExecutionInterface) {
  'use strict';

  var STATUS = ExecutionInterface.STATUS;
  var createResult = ExecutionInterface.createResult;

  var MAX_LINE_CHARS = 2000;
  var MAX_SCRIPT_LINES = 200;
  var DEFAULT_MAX_STEPS = 5000;
  var DEFAULT_TIMEOUT_MS = 2000;
  var DEFAULT_ALLOW = ['whoami', 'pwd', 'echo', 'uname', 'ls'];
  var PILOT_USER = 'awa';
  var PILOT_HOST = 'debian';
  var PILOT_KERNEL = '6.1.0-18-amd64';
  var PROVIDER = 'Terminal simulé (cours)';
  var HELP_LINE = "Aide : cette commande n'a pas été vue dans ce cours.";
  var FORBIDDEN_CHARS = '$`\\<>()*?[]{}';

  /* ------------------------------------------------------------------ */
  /* Système de fichiers simulé                                          */
  /* ------------------------------------------------------------------ */

  function resolvePath(base, p) {
    var full = p.charAt(0) === '/' ? p : base + '/' + p;
    var parts = full.split('/');
    var stack = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (part === '' || part === '.') continue;
      if (part === '..') stack.pop();
      else stack.push(part);
    }
    return '/' + stack.join('/');
  }

  function dirnameOf(p) {
    var idx = p.lastIndexOf('/');
    return idx <= 0 ? '/' : p.slice(0, idx);
  }

  function basenameOf(p) {
    return p.slice(p.lastIndexOf('/') + 1);
  }

  function normalizeNode(raw) {
    raw = raw || {};
    var type = raw.type === 'dir' || raw.type === 'link' ? raw.type : 'file';
    if (type === 'dir') {
      return { type: 'dir', mode: typeof raw.mode === 'string' ? raw.mode : '755' };
    }
    if (type === 'link') {
      return {
        type: 'link',
        mode: typeof raw.mode === 'string' ? raw.mode : '777',
        linkTo: String(raw.linkTo || '')
      };
    }
    return {
      type: 'file',
      mode: typeof raw.mode === 'string' ? raw.mode : '644',
      content: typeof raw.content === 'string' ? raw.content : ''
    };
  }

  function cloneNode(node) {
    var out = { type: node.type, mode: node.mode };
    if (node.type === 'file') out.content = node.content;
    if (node.type === 'link') out.linkTo = node.linkTo;
    return out;
  }

  /** Copie interne à objet sans prototype, chemins normalisés. */
  function buildFs(source) {
    var fs = Object.create(null);
    var keys = Object.keys(source).sort();
    for (var i = 0; i < keys.length; i++) {
      fs[resolvePath('/', keys[i])] = normalizeNode(source[keys[i]]);
    }
    return fs;
  }

  /** Copie profonde triée, sans référence vers l'état interne. */
  function copyFs(fs) {
    var keys = Object.keys(fs).sort();
    var out = {};
    for (var i = 0; i < keys.length; i++) {
      out[keys[i]] = cloneNode(fs[keys[i]]);
    }
    return out;
  }

  /** Suit les liens symboliques (16 sauts maximum). Renvoie { path, node } ou null. */
  function lookup(fs, path) {
    var p = path;
    for (var hop = 0; hop < 16; hop++) {
      var node = fs[p];
      if (!node) return null;
      if (node.type !== 'link') return { path: p, node: node };
      p = resolvePath(dirnameOf(p), node.linkTo);
    }
    return null;
  }

  /** Entrées visibles (sans les fichiers cachés) d'un dossier, triées. */
  function listChildren(fs, dirPath) {
    var names = [];
    var keys = Object.keys(fs);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === '/') continue;
      if (dirnameOf(k) !== dirPath) continue;
      var name = basenameOf(k);
      if (name.charAt(0) !== '.') names.push(name);
    }
    names.sort(function (a, b) { return a.localeCompare(b, 'en'); });
    return names;
  }

  function defaultFsSource(home) {
    var src = {};
    src['/'] = { type: 'dir', mode: '755' };
    src['/home'] = { type: 'dir', mode: '755' };
    src[home] = { type: 'dir', mode: '755' };
    src[home + '/cours'] = { type: 'dir', mode: '755' };
    src[home + '/notes.txt'] = { type: 'file', mode: '644', content: 'notes du stage\n' };
    src[home + '/photos'] = { type: 'dir', mode: '755' };
    return src;
  }

  /* ------------------------------------------------------------------ */
  /* Analyse d'une ligne                                                 */
  /* ------------------------------------------------------------------ */

  /**
   * Renvoie { error: jeton } si la syntaxe n'est pas prise en charge,
   * sinon { segments: [{ op, words, raw }] } (op = opérateur qui précède le segment).
   */
  function parseLine(line) {
    var segments = [];
    var seg = { op: null, words: [], raw: '' };
    var word = '';
    var inWord = false;
    var segStart = 0;
    var i = 0;
    var n = line.length;

    function pushWord() {
      if (inWord) {
        seg.words.push(word);
        word = '';
        inWord = false;
      }
    }

    while (i < n) {
      var c = line.charAt(i);

      if (c === ' ' || c === '\t') {
        pushWord();
        i++;
        continue;
      }

      if (c === "'") {
        var closeSingle = line.indexOf("'", i + 1);
        if (closeSingle === -1) return { error: "'" };
        word += line.slice(i + 1, closeSingle);
        inWord = true;
        i = closeSingle + 1;
        continue;
      }

      if (c === '"') {
        inWord = true;
        i++;
        var closed = false;
        while (i < n) {
          var d = line.charAt(i);
          if (d === '"') {
            closed = true;
            i++;
            break;
          }
          if (d === '$' || d === '`' || d === '\\') return { error: d };
          word += d;
          i++;
        }
        if (!closed) return { error: '"' };
        continue;
      }

      if (c === '#' && !inWord) break; // commentaire jusqu'à la fin de ligne

      if (c === ';' || c === '&' || c === '|') {
        var op;
        if (c === ';') op = ';';
        else if (line.charAt(i + 1) === c) op = c + c;
        else return { error: c };
        pushWord();
        if (seg.words.length === 0) return { error: op };
        seg.raw = line.slice(segStart, i).trim();
        segments.push(seg);
        seg = { op: op, words: [], raw: '' };
        i += op.length;
        segStart = i;
        continue;
      }

      if (FORBIDDEN_CHARS.indexOf(c) !== -1) return { error: c };

      word += c;
      inWord = true;
      i++;
    }

    pushWord();
    if (seg.words.length > 0) {
      seg.raw = line.slice(segStart, i).trim();
      segments.push(seg);
    } else if (seg.op !== null && seg.op !== ';') {
      return { error: seg.op }; // opérateur ET/OU en fin de ligne
    }
    return { segments: segments };
  }

  /* ------------------------------------------------------------------ */
  /* Commandes V1                                                        */
  /* ------------------------------------------------------------------ */

  function res(out, err, code) {
    return { out: out, err: err, code: code };
  }

  function listing(names) {
    return names.length ? res(names.join(' ') + '\n', '', 0) : res('', '', 0);
  }

  var HANDLERS = Object.create(null);

  HANDLERS.whoami = function (st, args) {
    if (args.length) return res('', 'whoami: opérande superflue : ' + args[0] + '\n', 1);
    return res(st.user + '\n', '', 0);
  };

  HANDLERS.pwd = function (st, args) {
    if (args.length) return res('', 'pwd: option non prise en charge dans ce cours\n', 2);
    return res(st.cwd + '\n', '', 0);
  };

  HANDLERS.echo = function (st, args) {
    if (args.length && /^-[neE]+$/.test(args[0])) {
      return res('', 'echo: option non prise en charge dans ce cours : ' + args[0] + '\n', 2);
    }
    return res(args.join(' ') + '\n', '', 0);
  };

  HANDLERS.uname = function (st, args) {
    if (args.length === 0) return res('Linux\n', '', 0);
    if (args.length === 1 && args[0] === '-r') return res(st.kernel + '\n', '', 0);
    return res('', 'uname: option invalide\n', 1);
  };

  HANDLERS.ls = function (st, args) {
    for (var i = 0; i < args.length; i++) {
      if (args[i].length > 1 && args[i].charAt(0) === '-') {
        return res('', 'ls: option non prise en charge dans ce cours : ' + args[i] + '\n', 2);
      }
    }
    if (args.length > 1) {
      return res('', 'ls: plusieurs chemins non pris en charge dans ce cours\n', 2);
    }
    if (args.length === 0) {
      return listing(listChildren(st.fs, st.cwd));
    }
    var arg = args[0];
    var found = arg === '' ? null : lookup(st.fs, resolvePath(st.cwd, arg));
    if (!found) {
      return res('', "ls: impossible d'accéder à '" + arg + "': Aucun fichier ou dossier de ce type\n", 2);
    }
    if (found.node.type === 'dir') {
      return listing(listChildren(st.fs, found.path));
    }
    return res(arg + '\n', '', 0);
  };

  /* ------------------------------------------------------------------ */
  /* Exécution                                                           */
  /* ------------------------------------------------------------------ */

  function dispatch(st, words) {
    var name = words[0];
    if (st.allow[name] !== true || HANDLERS[name] === undefined) {
      st.err += 'bash: ' + name + ' : commande introuvable\n' + HELP_LINE + '\n';
      return 127;
    }
    var r = HANDLERS[name](st, words.slice(1));
    st.out += r.out;
    st.err += r.err;
    return r.code;
  }

  function runLine(st, line) {
    var parsed = parseLine(line);
    if (parsed.error !== undefined) {
      st.err += 'bash: syntaxe non prise en charge dans ce cours : ' + parsed.error + '\n';
      st.lastExit = 2;
      return;
    }
    var segments = parsed.segments;
    for (var k = 0; k < segments.length; k++) {
      var s = segments[k];
      if (s.op === '&&' && st.lastExit !== 0) continue;
      if (s.op === '||' && st.lastExit === 0) continue;
      if (st.steps >= st.maxSteps) {
        st.stop = 'steps';
        return;
      }
      if (st.vtime + 1 > st.timeoutMs) {
        st.stop = 'timeout';
        return;
      }
      st.steps++;
      st.vtime++;
      st.cmdLog.push(s.raw);
      st.lastExit = dispatch(st, s.words);
    }
  }

  /** Ajoute le message d'interruption si une limite a été atteinte. */
  function settle(st) {
    if (st.stop === 'steps') {
      st.err += "bash: limite d'étapes dépassée (maxSteps=" + st.maxSteps + ") : exécution interrompue\n";
      st.lastExit = 1;
    } else if (st.stop === 'timeout') {
      st.err += 'bash: délai dépassé (timeoutMs=' + st.timeoutMs + ') : exécution interrompue\n';
      st.lastExit = 124;
    }
  }

  function isCount(v) {
    return typeof v === 'number' && v >= 0 && v === Math.floor(v);
  }

  function normalizeOptions(options) {
    var o = options || {};
    var user = typeof o.user === 'string' && o.user ? o.user : PILOT_USER;
    var host = typeof o.host === 'string' && o.host ? o.host : PILOT_HOST;
    var home = '/home/' + user;
    var kernel = typeof o.kernel === 'string' ? o.kernel : PILOT_KERNEL;
    var fsSource = o.fs && typeof o.fs === 'object' ? o.fs : defaultFsSource(home);
    var fs = buildFs(fsSource);
    var startPath = typeof o.cwd === 'string' && o.cwd ? resolvePath('/', o.cwd) : home;
    var cwdFound = lookup(fs, startPath);
    if (!cwdFound || cwdFound.node.type !== 'dir') {
      return { error: 'répertoire de travail absent ou non-dossier : ' + startPath };
    }
    var allowList = Array.isArray(o.allow) ? o.allow : DEFAULT_ALLOW;
    var allow = Object.create(null);
    for (var i = 0; i < allowList.length; i++) {
      if (typeof allowList[i] === 'string') allow[allowList[i]] = true;
    }
    return {
      user: user,
      host: host,
      home: home,
      kernel: kernel,
      cwd: cwdFound.path,
      fs: fs,
      allow: allow,
      maxSteps: isCount(o.maxSteps) ? o.maxSteps : DEFAULT_MAX_STEPS,
      timeoutMs: isCount(o.timeoutMs) ? o.timeoutMs : DEFAULT_TIMEOUT_MS
    };
  }

  function newState(opts) {
    return {
      user: opts.user,
      host: opts.host,
      home: opts.home,
      kernel: opts.kernel,
      cwd: opts.cwd,
      fs: opts.fs,
      allow: opts.allow,
      maxSteps: opts.maxSteps,
      timeoutMs: opts.timeoutMs,
      out: '',
      err: '',
      lastExit: 0,
      cmdLog: [],
      steps: 0,
      vtime: 0,
      stop: null
    };
  }

  function userMessageFor(status) {
    if (status === STATUS.SUCCESS) return '';
    if (status === STATUS.UNSUPPORTED) return 'Script refusé dans le terminal simulé.';
    if (status === STATUS.TIMEOUT) return 'Délai simulé dépassé dans le terminal simulé.';
    return 'Erreur dans le terminal simulé.';
  }

  function finish(st, forcedStatus) {
    var status = forcedStatus;
    if (!status) {
      if (st.stop === 'timeout') status = STATUS.TIMEOUT;
      else status = st.lastExit === 0 ? STATUS.SUCCESS : STATUS.RUNTIME_ERROR;
    }
    var result = createResult({
      status: status,
      stdout: st.out,
      stderr: st.err,
      exitCode: st.lastExit,
      executionTime: 0,
      provenance: 'browser',
      provider: PROVIDER,
      userMessage: userMessageFor(status)
    });
    result.fsState = copyFs(st.fs);
    result.cwd = st.cwd;
    result.cmdLog = st.cmdLog.slice();
    return result;
  }

  function failureResult(message) {
    var result = createResult({
      status: STATUS.UNSUPPORTED,
      stderr: 'bash: ' + message + '\n',
      exitCode: 2,
      executionTime: 0,
      provenance: 'browser',
      provider: PROVIDER,
      userMessage: userMessageFor(STATUS.UNSUPPORTED)
    });
    result.fsState = {};
    result.cwd = '';
    result.cmdLog = [];
    return result;
  }

  /** Découpe un script en lignes (sans les retours chariot, sans le saut final). */
  function splitScript(script) {
    var lines = script.split('\n').map(function (l) {
      return l.charAt(l.length - 1) === '\r' ? l.slice(0, -1) : l;
    });
    if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
    return lines;
  }

  function execute(script, stdin, options) {
    var opts = normalizeOptions(options);
    if (opts.error) return Promise.resolve(failureResult(opts.error));
    if (typeof script !== 'string') {
      return Promise.resolve(failureResult('script attendu sous forme de chaîne'));
    }

    var lines = splitScript(script);
    if (lines.length > MAX_SCRIPT_LINES) {
      return Promise.resolve(failureResult('script trop long (plus de 200 lignes) : exécution refusée'));
    }
    for (var j = 0; j < lines.length; j++) {
      if (lines[j].length > MAX_LINE_CHARS) {
        return Promise.resolve(failureResult('ligne trop longue (plus de 2000 caractères) : exécution refusée'));
      }
    }

    var st = newState(opts);
    for (var i = 0; i < lines.length; i++) {
      runLine(st, lines[i]);
      if (st.stop) break;
    }
    settle(st);
    return Promise.resolve(finish(st));
  }

  function createSession(options) {
    var opts = normalizeOptions(options);
    if (opts.error) throw new TypeError('shell-sim : ' + opts.error);
    var st = newState(opts);

    return {
      exec: function (line) {
        st.out = '';
        st.err = '';
        st.stop = null;
        st.steps = 0;
        st.vtime = 0;
        st.lastExit = 0;
        if (typeof line !== 'string' || /[\n\r]/.test(line)) {
          st.err = 'bash: une seule ligne par saisie\n';
          st.lastExit = 2;
        } else if (line.length > MAX_LINE_CHARS) {
          st.err = 'bash: ligne trop longue (plus de 2000 caractères) : exécution refusée\n';
          st.lastExit = 2;
        } else {
          runLine(st, line);
          settle(st);
        }
        var shown = st.cwd === st.home ? '~'
          : (st.cwd.indexOf(st.home + '/') === 0 ? '~' + st.cwd.slice(st.home.length) : st.cwd);
        return {
          stdout: st.out,
          stderr: st.err,
          exitCode: st.lastExit,
          prompt: st.user + '@' + st.host + ':' + shown + '$ '
        };
      },
      state: function () {
        return { cwd: st.cwd, fs: copyFs(st.fs), cmdLog: st.cmdLog.slice() };
      }
    };
  }

  return {
    execute: execute,
    createSession: createSession,
    DEFAULT_ALLOW: DEFAULT_ALLOW.slice(),
    LIMITS: {
      MAX_LINE_CHARS: MAX_LINE_CHARS,
      MAX_SCRIPT_LINES: MAX_SCRIPT_LINES,
      DEFAULT_MAX_STEPS: DEFAULT_MAX_STEPS,
      DEFAULT_TIMEOUT_MS: DEFAULT_TIMEOUT_MS
    }
  };
});

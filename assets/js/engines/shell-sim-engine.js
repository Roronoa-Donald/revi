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
 * options = { fs, user, host, cwd, allow, maxSteps, timeoutMs, kernel, tilde, redirect, sudoers }
 *   - allow : noms de commandes autorisées (défaut : whoami, pwd, echo, uname, ls) ;
 *   - tilde : true si le cours a enseigné « ~ » (répertoire personnel). Alors « ~ » et « ~/chemin » en début de mot se développent
 *     vers le dossier personnel (« ~utilisateur » reste refusé). Sinon un « ~ » non protégé en début de mot est REFUSÉ : jamais
 *     de « ~ » affiché à la place du répertoire ;
 *   - redirect : true si le cours a enseigné la redirection (b1-linux Ch.3). Alors « > » et « >> » (une seule redirection de la sortie
 *     standard par commande, vers un fichier) sont acceptés ; sinon ils restent refusés. « < », « 2> », « &> » et « | » restent refusés ;
 *   - sudoers : liste des utilisateurs autorisés à utiliser « sudo » (b1-linux Ch.5) ; absente = l'utilisateur de la machine l'est. « sudo » ne
 *     demande AUCUN mot de passe : il exécute la commande qui suit avec les droits d'administrateur (utilisateur effectif root) ;
 *   - permissions : true si le cours a enseigné les droits d'accès (b1-linux Ch.6). Alors chaque entrée de la machine porte un propriétaire
 *     et un groupe (`owner`, `group` ; « root » par défaut) en plus de son `mode` octal à trois chiffres ; les droits r, w, x sont CONTRÔLÉS
 *     pour l'utilisateur effectif (« sudo » = root) par cat, ls, cd, mkdir, touch, rm, cp, mv, ln, find, les redirections et l'exécution d'un
 *     script ; « ls -l », « chmod », « chown » et « chgrp » existent ; « ./script » et « bash fichier » exécutent un script dont les lignes
 *     sont des commandes DU SIMULATEUR (voir la section « Droits d'accès ») ;
 *   - maxSteps : nombre maximal de commandes exécutées ;
 *   - timeoutMs : budget de temps simulé, 1 ms par commande exécutée.
 *
 * Commandes de manipulation (Ch.3 de b1-linux) : mkdir, touch, cp (-r), mv, rm (-r, -f), cat, ln -s, find (-name, -type), ls -a. Elles
 * modifient l'arbre EN MÉMOIRE seulement (aucune E/S réelle) ; messages d'erreur au format de bash, en français ; l'état final est
 * lu par les tests par état (fsState, cwd, cmdLog). Taille limitée : 300 entrées, 20000 caractères par fichier.
 *
 * Comptes et groupes (Ch.5 de b1-linux) : sudo, useradd, usermod, userdel, groupadd, groupdel, passwd (refuse toute saisie de mot de passe), id,
 * groups. Les comptes sont les fichiers /etc/passwd et /etc/group de la machine, réécrits en mémoire (voir la section « Comptes et groupes »).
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
  var MAX_FS_ENTRIES = 300;
  var MAX_FILE_CHARS = 20000;
  var DEFAULT_MAX_STEPS = 5000;
  var DEFAULT_TIMEOUT_MS = 2000;
  var DEFAULT_ALLOW = ['whoami', 'pwd', 'echo', 'uname', 'ls'];
  var PILOT_USER = 'awa';
  var PILOT_HOST = 'debian';
  var PILOT_KERNEL = '6.1.0-18-amd64';
  var PROVIDER = 'Terminal simulé (cours)';
  var HELP_LINE = "Aide : cette commande n'a pas été vue dans ce cours.";
  // Vraies commandes Linux/Unix courantes : si l'élève en tape une qui n'est pas autorisée dans l'exercice, répondre « commande
  // introuvable » serait FAUX (elle existe, ex. rm). Le simulateur dit alors qu'elle n'est pas disponible ou pas encore étudiée.
  // Un nom absent de cette liste (faute de frappe, « uname-r ») reste « commande introuvable », comme dans un vrai bash.
  var REAL_COMMANDS = Object.create(null);
  ('cd ls pwd echo whoami uname id groups hostname uptime date cal clear history exit alias export env printenv read source bash sh ' +
   'type test true false sleep yes printf seq expr bc which whereis man help info stat file basename dirname readlink realpath ' +
   'cat less more head tail tee nl rev sort uniq wc cut tr paste join comm sed awk grep egrep fgrep find locate xargs diff cmp ' +
   'touch mkdir rmdir rm cp mv ln install mktemp chmod chown chgrp umask sudo su passwd useradd usermod userdel groupadd groupdel chage getent ' +
   'apt apt-get dpkg aptitude yum dnf rpm snap pip pip3 npm python python3 node git make gcc g++ java php ' +
   'tar gzip gunzip zip unzip bzip2 xz df du free mount umount lsblk fdisk mkfs fsck lsof ps top htop kill killall pkill nice ' +
   'ping traceroute netstat ss ip ifconfig route nslookup dig curl wget ssh scp rsync ftp telnet nc ' +
   'systemctl service journalctl dmesg crontab at reboot shutdown halt poweroff nano vi vim emacs').split(' ').forEach(function (n) {
    REAL_COMMANDS[n] = true;
  });
  var FORBIDDEN_CHARS = '$`\\<>()*?[]{}';
  var SYNTAX_NEAR = 'bash: erreur de syntaxe près du symbole inattendu « ';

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

  var OWNER_NAME_RE = /^[a-z_][a-z0-9_-]{0,31}$/;

  /** Propriétaire et groupe (Ch.6) : seulement s'ils sont fournis ; une machine sans droits garde exactement l'état d'avant. */
  function withOwner(node, raw) {
    if (typeof raw.owner === 'string' && OWNER_NAME_RE.test(raw.owner)) node.owner = raw.owner;
    if (typeof raw.group === 'string' && OWNER_NAME_RE.test(raw.group)) node.group = raw.group;
    return node;
  }

  function normalizeMode(raw, fallback) {
    if (typeof raw !== 'string' || !/^[0-7]{1,4}$/.test(raw)) return fallback;
    return ('000' + raw).slice(-3);
  }

  function normalizeNode(raw) {
    raw = raw || {};
    var type = raw.type === 'dir' || raw.type === 'link' ? raw.type : 'file';
    if (type === 'dir') {
      return withOwner({ type: 'dir', mode: normalizeMode(raw.mode, '755') }, raw);
    }
    if (type === 'link') {
      return withOwner({
        type: 'link',
        mode: normalizeMode(raw.mode, '777'),
        linkTo: String(raw.linkTo || '')
      }, raw);
    }
    return withOwner({
      type: 'file',
      mode: normalizeMode(raw.mode, '644'),
      content: typeof raw.content === 'string' ? raw.content : ''
    }, raw);
  }

  function cloneNode(node) {
    var out = { type: node.type, mode: node.mode };
    if (node.type === 'file') out.content = node.content;
    if (node.type === 'link') out.linkTo = node.linkTo;
    if (node.owner !== undefined) out.owner = node.owner;
    if (node.group !== undefined) out.group = node.group;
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

  /**
   * Résout un chemin déjà normalisé (sans « . » ni « .. ») en suivant les liens symboliques, y compris intermédiaires (16 sauts
   * maximum). followLast : suivre aussi le dernier élément s'il est un lien. Renvoie { path, node } (chemin réel), null si absent,
   * { loop: true } si la chaîne de liens boucle.
   */
  function walk(fs, path, followLast) {
    var parts = path.split('/');
    var cur = '';
    var hops = 0;
    while (parts.length) {
      var comp = parts.shift();
      if (comp === '' || comp === '.') continue;
      if (comp === '..') {
        cur = cur.slice(0, cur.lastIndexOf('/'));
        continue;
      }
      var cand = cur + '/' + comp;
      var node = fs[cand];
      if (!node) return null;
      if (node.type === 'link' && (parts.length > 0 || followLast)) {
        hops++;
        if (hops > 16) return { loop: true };
        var t = node.linkTo;
        if (t.charAt(0) === '/') cur = '';
        parts = t.split('/').concat(parts);
        continue;
      }
      cur = cand;
    }
    var full = cur === '' ? '/' : cur;
    var last = fs[full];
    return last ? { path: full, node: last } : null;
  }

  /** Suit les liens symboliques (16 sauts maximum). Renvoie { path, node } ou null. */
  function lookup(fs, path) {
    var w = walk(fs, path, true);
    return w && !w.loop ? w : null;
  }

  /** Entrées visibles (sans les fichiers cachés) d'un dossier, triées. */
  function listChildren(fs, dirPath, withHidden) {
    var names = [];
    var keys = Object.keys(fs);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === '/') continue;
      if (dirnameOf(k) !== dirPath) continue;
      var name = basenameOf(k);
      if (withHidden || name.charAt(0) !== '.') names.push(name);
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
  function parseLine(line, tildeHome, redirect) {
    var segments = [];
    var seg = { op: null, words: [], raw: '' };
    var word = '';
    var inWord = false;
    var segStart = 0;
    var i = 0;
    var n = line.length;

    function pushWord() {
      if (inWord) {
        // Le mot qui suit « > » ou « >> » est le fichier de la redirection, pas un argument.
        if (seg.redirect && seg.redirect.target === undefined) seg.redirect.target = word;
        else seg.words.push(word);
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
        if (seg.redirect && seg.redirect.target === undefined) return { error: op, message: SYNTAX_NEAR + op + ' »' };
        seg.raw = line.slice(segStart, i).trim();
        segments.push(seg);
        seg = { op: op, words: [], raw: '' };
        i += op.length;
        segStart = i;
        continue;
      }

      // Développement du tilde non simulé : refusé tant que le cours ne l'a pas enseigné (jamais afficher « ~ » à la place du dossier).
      if (c === '~' && !inWord) {
        if (!tildeHome) return { error: c };
        var after = line.charAt(i + 1);
        if (after !== '' && after !== ' ' && after !== '\t' && after !== '/' && after !== ';' && after !== '&' && after !== '|') return { error: '~' + after }; // ~utilisateur : non simulé
        word += tildeHome;
        inWord = true;
        i++;
        continue;
      }

      if (c === '>' && redirect) {
        if (inWord && /^[0-9]+$/.test(word)) return { error: word + '>' }; // 2> : descripteur non simulé
        pushWord();
        var rop = line.charAt(i + 1) === '>' ? '>>' : '>';
        var nextc = line.charAt(i + rop.length);
        if (nextc === '>' || nextc === '&' || nextc === '|') return { error: rop + nextc };
        if (seg.redirect) return { error: rop }; // une seule redirection par commande
        seg.redirect = { op: rop };
        i += rop.length;
        continue;
      }

      if (FORBIDDEN_CHARS.indexOf(c) !== -1) return { error: c };

      word += c;
      inWord = true;
      i++;
    }

    pushWord();
    if (seg.redirect && seg.redirect.target === undefined) return { error: '>', message: SYNTAX_NEAR + 'newline »' };
    if (seg.redirect && seg.words.length === 0) return { error: '>' }; // « > fichier » seul : non simulé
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
    return res((st.elevated ? 'root' : st.user) + '\n', '', 0);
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

  // Tri de « ls -a » : les points initiaux sont ignorés (ordre des locales UTF-8 de Debian), « . » et « .. » en tête.
  // Les machines des exercices sont écrites pour que cet ordre soit le même avec ou sans cette règle.
  function listAll(fs, dirPath) {
    var names = listChildren(fs, dirPath, true);
    names.sort(function (a, b) {
      var c = a.replace(/^\.+/, '').localeCompare(b.replace(/^\.+/, ''), 'en');
      if (c !== 0) return c;
      return a < b ? -1 : (a > b ? 1 : 0);
    });
    return ['.', '..'].concat(names);
  }

  HANDLERS.ls = function (st, args) {
    if (st.permissions) return lsWithRights(st, args);
    var all = false;
    var operands = [];
    for (var i = 0; i < args.length; i++) {
      if (args[i].length > 1 && args[i].charAt(0) === '-') {
        if (args[i] === '-a') { all = true; continue; }
        return res('', 'ls: option non prise en charge dans ce cours : ' + args[i] + '\n', 2);
      }
      operands.push(args[i]);
    }
    if (operands.length > 1) {
      return res('', 'ls: plusieurs chemins non pris en charge dans ce cours\n', 2);
    }
    if (operands.length === 0) {
      return listing(all ? listAll(st.fs, st.cwd) : listChildren(st.fs, st.cwd));
    }
    var arg = operands[0];
    var found = arg === '' ? null : lookup(st.fs, resolvePath(st.cwd, arg));
    if (!found) {
      return res('', "ls: impossible d'accéder à '" + arg + "': Aucun fichier ou dossier de ce type\n", 2);
    }
    if (found.node.type === 'dir') {
      return listing(all ? listAll(st.fs, found.path) : listChildren(st.fs, found.path));
    }
    return res(arg + '\n', '', 0);
  };

  // cd (Ch.2 de b1-linux) : change le dossier courant. Sans argument : retour au dossier personnel (comme bash). Chemins absolus et
  // relatifs, « . » et « .. » ; « cd - » et les options ne sont pas simulés. Messages au format de bash.
  HANDLERS.cd = function (st, args) {
    if (args.length > 1) return res('', 'bash: cd: trop d\'arguments\n', 1);
    var arg = args.length === 0 ? st.home : args[0];
    if (arg.charAt(0) === '-') {
      return res('', 'bash: cd: option non prise en charge dans ce cours : ' + arg + '\n', 2);
    }
    if (arg === '') return res('', '', 0);
    if (pathBlocked(st, arg) !== null) return res('', 'bash: cd: ' + arg + ': ' + NO_PERM + '\n', 1);
    var found = walk(st.fs, resolvePath(st.cwd, arg), true);
    if (!found || found.loop) return res('', 'bash: cd: ' + arg + ': ' + reasonOf(found) + '\n', 1);
    if (blockedBy(st, found.path) !== null) return res('', 'bash: cd: ' + arg + ': ' + NO_PERM + '\n', 1);
    if (found.node.type !== 'dir') return res('', 'bash: cd: ' + arg + ': N\'est pas un dossier\n', 1);
    if (!allowed(st, found.path, 'x')) return res('', 'bash: cd: ' + arg + ': ' + NO_PERM + '\n', 1);
    st.cwd = found.path;
    return res('', '', 0);
  };

  /* ------------------------------------------------------------------ */
  /* Commandes de manipulation (Ch.3 de b1-linux)                        */
  /* ------------------------------------------------------------------ */

  var NO_ENT = 'Aucun fichier ou dossier de ce type';
  var LOOP = 'Trop de niveaux de liens symboliques';

  function helpLine(cmd) {
    return 'Saisissez « ' + cmd + ' --help » pour plus d\'informations.\n';
  }

  function absOf(st, arg) {
    return resolvePath(st.cwd, arg);
  }

  function reasonOf(w) {
    return w && w.loop ? LOOP : NO_ENT;
  }

  function isInside(path, dir) {
    return path === dir || (dir === '/' ? true : path.indexOf(dir + '/') === 0);
  }

  function joinPath(dir, name) {
    return (dir === '/' ? '' : dir) + '/' + name;
  }

  function childPaths(fs, dir) {
    var out = [];
    var keys = Object.keys(fs);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] !== dir && isInside(keys[i], dir)) out.push(keys[i]);
    }
    return out.sort();
  }

  /** Une option par mot : renvoie { flags, operands } ou { error } si une option n'est pas prise en charge. « -- » et « - » refusés. */
  function parseFlags(cmd, args, accepted) {
    var flags = {};
    var operands = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (a.length > 1 && a.charAt(0) === '-') {
        if (accepted.indexOf(a) === -1) return { error: res('', cmd + ': option non prise en charge dans ce cours : ' + a + '\n', 2) };
        flags[a] = true;
      } else {
        operands.push(a);
      }
    }
    return { flags: flags, operands: operands };
  }

  function entryCount(fs) {
    return Object.keys(fs).length;
  }

  function newDir() {
    return { type: 'dir', mode: '755' };
  }

  function newFile(content) {
    return { type: 'file', mode: '644', content: content || '' };
  }

  /**
   * Où créer / écrire « abs » : chemin réel du fichier (en suivant un lien pendant, comme bash), ou une raison d'échec.
   * Renvoie { path, node } (existe), { path, node: null } (à créer) ou { err }.
   */
  function createTarget(st, abs, depth) {
    if ((depth || 0) > 16) return { err: LOOP };
    var w = walk(st.fs, abs, true);
    if (w && w.loop) return { err: LOOP };
    if (w) return { path: w.path, node: w.node };
    var parent = walk(st.fs, dirnameOf(abs), true);
    if (!parent || parent.loop) return { err: reasonOf(parent) };
    if (parent.node.type !== 'dir') return { err: 'N\'est pas un dossier' };
    var leaf = joinPath(parent.path, basenameOf(abs));
    var raw = st.fs[leaf];
    if (raw && raw.type === 'link') {
      // lien pendant : l'écriture crée la cible
      return createTarget(st, resolvePath(parent.path, raw.linkTo), (depth || 0) + 1);
    }
    return { path: leaf, node: null };
  }

  function addNode(st, path, node) {
    if (st.fs[path] === undefined && entryCount(st.fs) >= MAX_FS_ENTRIES) return false;
    st.fs[path] = stamp(st, node);
    return true;
  }

  var FULL = 'Terminal simulé : limite de ' + MAX_FS_ENTRIES + ' entrées atteinte\n';

  HANDLERS.mkdir = function (st, args) {
    var p = parseFlags('mkdir', args, []);
    if (p.error) return p.error;
    if (p.operands.length === 0) return res('', 'mkdir: opérande manquant\n' + helpLine('mkdir'), 1);
    var err = '';
    var code = 0;
    for (var i = 0; i < p.operands.length; i++) {
      var arg = p.operands[i];
      var abs = absOf(st, arg);
      var where = "mkdir: impossible de créer le répertoire '" + arg + "': ";
      if (pathBlocked(st, arg) !== null) { err += where + NO_PERM + '\n'; code = 1; continue; }
      if (arg === '' || st.fs[abs] !== undefined || walk(st.fs, abs, false)) {
        err += (arg === '' ? where + NO_ENT : where + 'Le fichier existe') + '\n';
        code = 1;
        continue;
      }
      var parent = walk(st.fs, dirnameOf(abs), true);
      if (!parent || parent.loop) { err += where + reasonOf(parent) + '\n'; code = 1; continue; }
      if (parent.node.type !== 'dir') { err += where + 'N\'est pas un dossier\n'; code = 1; continue; }
      if (!dirWritable(st, parent.path)) { err += where + NO_PERM + '\n'; code = 1; continue; }
      if (!addNode(st, joinPath(parent.path, basenameOf(abs)), newDir())) { err += FULL; code = 1; }
    }
    return res('', err, code);
  };

  HANDLERS.touch = function (st, args) {
    var p = parseFlags('touch', args, []);
    if (p.error) return p.error;
    if (p.operands.length === 0) return res('', 'touch: opérande de fichier manquant\n' + helpLine('touch'), 1);
    var err = '';
    var code = 0;
    for (var i = 0; i < p.operands.length; i++) {
      var arg = p.operands[i];
      if (pathBlocked(st, arg) !== null) {
        err += "touch: impossible de faire un touch sur '" + arg + "': " + NO_PERM + '\n';
        code = 1;
        continue;
      }
      var t = arg === '' ? { err: NO_ENT } : createTarget(st, absOf(st, arg));
      if (t.err) { err += "touch: impossible de faire un touch sur '" + arg + "': " + t.err + '\n'; code = 1; continue; }
      // POSIX utimensat(NULL) : le propriétaire peut toujours mettre à jour l'horodatage de son fichier existant (même 444/000).
      var canTouch = !st.permissions || (t.node
        ? (blockedBy(st, t.path) === null && (effectiveUser(st) === ownerOf(t.node) || permits(st, t.node, 'w')))
        : dirWritable(st, dirnameOf(t.path)));
      if (!canTouch) {
        err += "touch: impossible de faire un touch sur '" + arg + "': " + NO_PERM + '\n';
        code = 1;
        continue;
      }
      if (!t.node && !addNode(st, t.path, newFile(''))) { err += FULL; code = 1; }
    }
    return res('', err, code);
  };

  HANDLERS.cat = function (st, args) {
    var p = parseFlags('cat', args, []);
    if (p.error) return p.error;
    if (p.operands.length === 0 || p.operands.indexOf('-') !== -1) {
      return res('', 'cat: lecture de l\'entrée standard non prise en charge dans ce cours : indiquez un fichier\n', 2);
    }
    var out = '';
    var err = '';
    var code = 0;
    for (var i = 0; i < p.operands.length; i++) {
      var arg = p.operands[i];
      if (pathBlocked(st, arg) !== null) { err += 'cat: ' + arg + ': ' + NO_PERM + '\n'; code = 1; continue; }
      var w = arg === '' ? null : walk(st.fs, absOf(st, arg), true);
      if (!w || w.loop) { err += 'cat: ' + arg + ': ' + reasonOf(w) + '\n'; code = 1; continue; }
      if (blockedBy(st, w.path) !== null) { err += 'cat: ' + arg + ': ' + NO_PERM + '\n'; code = 1; continue; }
      if (w.node.type === 'dir') { err += 'cat: ' + arg + ': est un dossier\n'; code = 1; continue; }
      if (!allowed(st, w.path, 'r')) { err += 'cat: ' + arg + ': ' + NO_PERM + '\n'; code = 1; continue; }
      if (st.redirectPath && st.redirectPath === w.path) {
        err += 'cat: ' + arg + ': le fichier d\'entrée est aussi le fichier de sortie\n';
        code = 1;
        continue;
      }
      out += w.node.content;
    }
    return res(out, err, code);
  };

  HANDLERS.ln = function (st, args) {
    var p = parseFlags('ln', args, ['-s']);
    if (p.error) return p.error;
    if (!p.flags['-s']) {
      return res('', 'ln: liens physiques non pris en charge dans ce simulateur : utilisez ln -s pour un lien symbolique\n', 2);
    }
    var ops = p.operands;
    if (ops.length === 0) return res('', 'ln: opérande de fichier manquant\n' + helpLine('ln'), 1);
    var pairs = [];
    var linkDir = ops.length > 1 ? walk(st.fs, absOf(st, ops[ops.length - 1]), true) : null;
    var lastIsDir = Boolean(linkDir && !linkDir.loop && linkDir.node.type === 'dir');
    if (ops.length === 1) {
      pairs.push([ops[0], absOf(st, basenameOf(ops[0].replace(/\/+$/, '')) || ops[0])]);
    } else if (ops.length === 2 && !lastIsDir) {
      pairs.push([ops[0], absOf(st, ops[1])]);
    } else if (lastIsDir) {
      for (var k = 0; k < ops.length - 1; k++) {
        pairs.push([ops[k], joinPath(linkDir.path, basenameOf(ops[k].replace(/\/+$/, '')))]);
      }
    } else {
      return res('', "ln: la cible '" + ops[ops.length - 1] + '\' n\'est pas un répertoire\n', 1);
    }
    var err = '';
    var code = 0;
    for (var i = 0; i < pairs.length; i++) {
      var target = pairs[i][0];
      var abs = pairs[i][1];
      var shown = ops.length === 2 && !lastIsDir ? ops[1] : abs;
      var where = "ln: impossible de créer le lien symbolique '" + shown + "': ";
      if (target === '') { err += where + NO_ENT + '\n'; code = 1; continue; }
      if (st.fs[abs] !== undefined || walk(st.fs, abs, false)) { err += where + 'Le fichier existe\n'; code = 1; continue; }
      var parent = walk(st.fs, dirnameOf(abs), true);
      if (!parent || parent.loop) { err += where + reasonOf(parent) + '\n'; code = 1; continue; }
      if (parent.node.type !== 'dir') { err += where + 'N\'est pas un dossier\n'; code = 1; continue; }
      if (!dirWritable(st, parent.path)) { err += where + NO_PERM + '\n'; code = 1; continue; }
      if (!addNode(st, joinPath(parent.path, basenameOf(abs)), { type: 'link', mode: '777', linkTo: target })) { err += FULL; code = 1; }
    }
    return res('', err, code);
  };

  /** Vérifie les permissions cibles d'une copie récursive avant écriture (P0 #2 : ne pas contourner les droits d'un dossier cible existant). */
  function copyTreeBlocked(st, srcPath, dstPath) {
    if (!st.permissions) return null;
    var paths = [srcPath].concat(childPaths(st.fs, srcPath));
    for (var i = 0; i < paths.length; i++) {
      var rel = paths[i].slice(srcPath.length);
      var dst = (dstPath === '/' ? '' : dstPath) + rel;
      var srcNode = st.fs[paths[i]];
      var cur = st.fs[dst];
      if (!cur) {
        var par = dirnameOf(dst);
        // Si le parent existe déjà dans l'arbre, il doit être accessible en écriture+traversée (sinon il sera créé par un ancêtre déjà validé).
        if (st.fs[par] && !dirWritable(st, par)) return dst;
      } else if (cur.type === 'dir' && srcNode.type === 'dir') {
        if (!permits(st, cur, 'x')) return dst;
      } else if (cur.type === 'file' && srcNode.type === 'file') {
        if (!allowed(st, dst, 'w')) return dst;
      } else if (!dirWritable(st, dirnameOf(dst))) {
        return dst;
      }
    }
    return null;
  }

  /** Copie récursive des entrées de srcPath vers dstPath (liens recopiés comme liens). Renvoie false si la limite est atteinte. */
  function copyTree(st, srcPath, dstPath) {
    var paths = [srcPath].concat(childPaths(st.fs, srcPath));
    var snapshot = paths.map(function (path) { return [path, retarget(st, cloneNode(st.fs[path]))]; });
    for (var i = 0; i < snapshot.length; i++) {
      var rel = snapshot[i][0].slice(srcPath.length);
      var dst = (dstPath === '/' ? '' : dstPath) + rel;
      var existing = st.fs[dst];
      if (st.permissions && existing && existing.type === 'dir' && snapshot[i][1].type === 'dir') continue; // préserve propriétaire/droits du dossier existant
      if (st.permissions && existing && existing.type === 'file' && snapshot[i][1].type === 'file') {
        existing.content = snapshot[i][1].content;
        continue;
      }
      if (!addNode(st, dst, snapshot[i][1])) return false;
    }
    return true;
  }

  HANDLERS.cp = function (st, args) {
    var p = parseFlags('cp', args, ['-r', '-R']);
    if (p.error) return p.error;
    var recursive = Boolean(p.flags['-r'] || p.flags['-R']);
    var ops = p.operands;
    if (ops.length === 0) return res('', 'cp: opérande de fichier manquant\n' + helpLine('cp'), 1);
    if (ops.length === 1) return res('', "cp: opérande de fichier cible manquant après '" + ops[0] + "'\n" + helpLine('cp'), 1);
    var destArg = ops[ops.length - 1];
    if (pathBlocked(st, destArg) !== null) return res('', "cp: impossible d'accéder à '" + destArg + "': " + NO_PERM + '\n', 1);
    var dest = destArg === '' ? null : walk(st.fs, absOf(st, destArg), true);
    var destIsDir = Boolean(dest && !dest.loop && dest.node.type === 'dir');
    if (ops.length > 2 && !destIsDir) return res('', "cp: la cible '" + destArg + '\' n\'est pas un répertoire\n', 1);
    var err = '';
    var code = 0;
    for (var i = 0; i < ops.length - 1; i++) {
      var srcArg = ops[i];
      if (pathBlocked(st, srcArg) !== null) { err += "cp: impossible d'évaluer '" + srcArg + "': " + NO_PERM + '\n'; code = 1; continue; }
      var src = srcArg === '' ? null : walk(st.fs, absOf(st, srcArg), !recursive);
      if (!src || src.loop) { err += "cp: impossible d'évaluer '" + srcArg + "': " + reasonOf(src) + '\n'; code = 1; continue; }
      if (src.node.type === 'dir' && !recursive) { err += "cp: -r non spécifié ; omission du répertoire '" + srcArg + "'\n"; code = 1; continue; }
      var targetShown;
      var targetPath;
      if (destIsDir) {
        var rawTarget = joinPath(dest.path, basenameOf(src.path));
        targetShown = destArg.replace(/\/+$/, '') + '/' + basenameOf(src.path);
        if (destArg === '/') targetShown = '/' + basenameOf(src.path);
        if (src.node.type !== 'dir' && st.fs[rawTarget] && st.fs[rawTarget].type === 'link') {
          var dt = createTarget(st, rawTarget);
          if (dt.err) { err += "cp: impossible de créer le fichier standard '" + targetShown + "': " + dt.err + '\n'; code = 1; continue; }
          targetPath = dt.path;
        } else {
          targetPath = rawTarget;
        }
      } else {
        var t = destArg === '' ? { err: NO_ENT } : createTarget(st, absOf(st, destArg));
        if (t.err) { err += "cp: impossible de créer le fichier standard '" + destArg + "': " + t.err + '\n'; code = 1; continue; }
        targetPath = t.path;
        targetShown = destArg;
      }
      var existing = st.fs[targetPath];
      var targetReal = existing ? walk(st.fs, targetPath, true) : null;
      if (targetReal && !targetReal.loop && src.path === targetReal.path && src.node.type !== 'link') {
        err += "cp: '" + srcArg + "' et '" + targetShown + "' sont le même fichier\n";
        code = 1;
        continue;
      }
      if (src.node.type === 'dir' && isInside(targetPath, src.path)) {
        err += "cp: impossible de copier un répertoire '" + srcArg + "' dans lui-même, '" + targetShown + "'\n";
        code = 1;
        continue;
      }
      if (existing && existing.type === 'dir' && src.node.type !== 'dir') {
        err += "cp: impossible d'écraser le répertoire '" + targetShown + "' avec le non-répertoire '" + srcArg + "'\n";
        code = 1;
        continue;
      }
      if (existing && existing.type !== 'dir' && src.node.type === 'dir') {
        err += "cp: impossible d'écraser le non-répertoire '" + targetShown + "' avec le répertoire '" + srcArg + "'\n";
        code = 1;
        continue;
      }
      if (st.permissions) {
        if (blockedBy(st, src.path) !== null) {
          err += "cp: impossible d'évaluer '" + srcArg + "': " + NO_PERM + '\n';
          code = 1;
          continue;
        }
        var unreadable = [src.path].concat(childPaths(st.fs, src.path)).filter(function (p) {
          var n = st.fs[p];
          return n.type !== 'link' && (!allowed(st, p, 'r') || (n.type === 'dir' && !permits(st, n, 'x')));
        })[0];
        if (unreadable !== undefined) {
          err += "cp: impossible d'ouvrir '" + shownPath(srcArg, src.path, unreadable) + "' en lecture: " + NO_PERM + '\n';
          code = 1;
          continue;
        }
        if (src.node.type === 'dir') {
          var blockedDst = copyTreeBlocked(st, src.path, targetPath);
          if (blockedDst !== null) {
            err += "cp: impossible de créer le répertoire '" + shownPath(targetShown, targetPath, blockedDst) + "': " + NO_PERM + '\n';
            code = 1;
            continue;
          }
        } else {
          var canWriteDst = existing && existing.type === 'file'
            ? allowed(st, targetPath, 'w')
            : dirWritable(st, dirnameOf(targetPath));
          if (!canWriteDst) {
            err += "cp: impossible de créer le fichier standard '" + targetShown + "': " + NO_PERM + '\n';
            code = 1;
            continue;
          }
        }
      }
      if (src.node.type === 'dir') {
        if (!copyTree(st, src.path, targetPath)) { err += FULL; code = 1; }
      } else if (st.permissions && existing && existing.type === 'file' && src.node.type === 'file') {
        existing.content = src.node.content; // écrasement : le fichier garde son propriétaire et ses droits
      } else if (!addNode(st, targetPath, retarget(st, cloneNode(src.node)))) {
        err += FULL;
        code = 1;
      }
    }
    return res('', err, code);
  };

  HANDLERS.mv = function (st, args) {
    var p = parseFlags('mv', args, []);
    if (p.error) return p.error;
    var ops = p.operands;
    if (ops.length === 0) return res('', 'mv: opérande de fichier manquant\n' + helpLine('mv'), 1);
    if (ops.length === 1) return res('', "mv: opérande de fichier cible manquant après '" + ops[0] + "'\n" + helpLine('mv'), 1);
    var destArg = ops[ops.length - 1];
    if (pathBlocked(st, destArg) !== null) return res('', "mv: impossible d'accéder à '" + destArg + "': " + NO_PERM + '\n', 1);
    var dest = destArg === '' ? null : walk(st.fs, absOf(st, destArg), true);
    var destIsDir = Boolean(dest && !dest.loop && dest.node.type === 'dir');
    if (ops.length > 2 && !destIsDir) return res('', "mv: la cible '" + destArg + '\' n\'est pas un répertoire\n', 1);
    var err = '';
    var code = 0;
    for (var i = 0; i < ops.length - 1; i++) {
      var srcArg = ops[i];
      if (pathBlocked(st, srcArg) !== null) { err += "mv: impossible d'évaluer '" + srcArg + "': " + NO_PERM + '\n'; code = 1; continue; }
      var src = srcArg === '' ? null : walk(st.fs, absOf(st, srcArg), false);
      if (!src || src.loop) { err += "mv: impossible d'évaluer '" + srcArg + "': " + reasonOf(src) + '\n'; code = 1; continue; }
      if (isInside(st.cwd, src.path) && src.node.type === 'dir') {
        err += 'mv: Terminal simulé : déplacer le dossier courant ou l\'un de ses parents n\'est pas pris en charge\n';
        code = 1;
        continue;
      }
      var targetPath;
      var targetShown;
      if (destIsDir) {
        targetPath = joinPath(dest.path, basenameOf(src.path));
        targetShown = destArg === '/' ? '/' + basenameOf(src.path) : destArg.replace(/\/+$/, '') + '/' + basenameOf(src.path);
      } else {
        // rename(2) ne déréférence pas un lien symbolique en destination : il le remplace.
        var dstAbs = destArg === '' ? null : absOf(st, destArg);
        var dstPar = dstAbs ? walk(st.fs, dirnameOf(dstAbs), true) : null;
        if (!dstPar || dstPar.loop || dstPar.node.type !== 'dir') {
          var reason = !dstPar || dstPar.loop ? reasonOf(dstPar) : 'N\'est pas un dossier';
          err += "mv: impossible de déplacer '" + srcArg + "' vers '" + destArg + "': " + reason + '\n';
          code = 1;
          continue;
        }
        targetPath = joinPath(dstPar.path, basenameOf(dstAbs));
        targetShown = destArg;
      }
      if (targetPath === src.path) {
        err += "mv: '" + srcArg + "' et '" + targetShown + "' sont le même fichier\n";
        code = 1;
        continue;
      }
      if (src.node.type === 'dir' && isInside(targetPath, src.path)) {
        err += "mv: impossible de déplacer '" + srcArg + "' vers un sous-répertoire de lui-même, '" + targetShown + "'\n";
        code = 1;
        continue;
      }
      if (st.permissions && (!dirWritable(st, dirnameOf(src.path)) || !dirWritable(st, dirnameOf(targetPath)))) {
        err += "mv: impossible de déplacer '" + srcArg + "' vers '" + targetShown + "': " + NO_PERM + '\n';
        code = 1;
        continue;
      }
      var existing = st.fs[targetPath];
      if (existing) {
        if (existing.type === 'dir' && src.node.type !== 'dir') {
          err += "mv: impossible d'écraser le répertoire '" + targetShown + "' avec le non-répertoire '" + srcArg + "'\n";
          code = 1;
          continue;
        }
        if (existing.type !== 'dir' && src.node.type === 'dir') {
          err += "mv: impossible d'écraser le non-répertoire '" + targetShown + "' avec le répertoire '" + srcArg + "'\n";
          code = 1;
          continue;
        }
        if (existing.type === 'dir' && childPaths(st.fs, targetPath).length) {
          err += "mv: impossible de déplacer '" + srcArg + "' vers '" + targetShown + "': Le dossier n'est pas vide\n";
          code = 1;
          continue;
        }
        delete st.fs[targetPath];
      }
      if (src.node.type === 'dir') {
        var moved = [src.path].concat(childPaths(st.fs, src.path)).map(function (path) { return [path, st.fs[path]]; });
        for (var m = 0; m < moved.length; m++) delete st.fs[moved[m][0]];
        for (var n = 0; n < moved.length; n++) st.fs[targetPath + moved[n][0].slice(src.path.length)] = moved[n][1];
      } else {
        st.fs[targetPath] = src.node;
        delete st.fs[src.path];
      }
    }
    return res('', err, code);
  };

  HANDLERS.rm = function (st, args) {
    var p = parseFlags('rm', args, ['-r', '-R', '-f', '-rf', '-fr', '-Rf', '-fR']);
    if (p.error) return p.error;
    var flagNames = Object.keys(p.flags).join('');
    var recursive = /[rR]/.test(flagNames);
    var force = /f/.test(flagNames);
    if (p.operands.length === 0) {
      return force ? res('', '', 0) : res('', 'rm: opérande manquant\n' + helpLine('rm'), 1);
    }
    var err = '';
    var code = 0;
    for (var i = 0; i < p.operands.length; i++) {
      var arg = p.operands[i];
      var last = arg.replace(/\/+$/, '');
      var tail = basenameOf(last);
      if (tail === '.' || tail === '..') {
        err += "rm: refus de supprimer le répertoire '.' ou '..' : '" + arg + "' ignoré\n";
        code = 1;
        continue;
      }
      var abs = absOf(st, arg);
      if (abs === '/' && recursive) {
        err += "rm: il est dangereux d'opérer récursivement sur '/'\nrm: utilisez --no-preserve-root pour passer outre cette sécurité\n";
        code = 1;
        continue;
      }
      // Traversée refusée : EACCES n'est jamais avalé par -f (contrairement à ENOENT).
      if (pathBlocked(st, arg) !== null || blockedBy(st, abs) !== null) {
        err += "rm: impossible de supprimer '" + arg + "': " + NO_PERM + '\n';
        code = 1;
        continue;
      }
      var target = arg === '' ? null : walk(st.fs, abs, false);
      if (!target || target.loop) {
        if (!force) { err += "rm: impossible de supprimer '" + arg + "': " + reasonOf(target) + '\n'; code = 1; }
        continue;
      }
      if (st.permissions && !dirWritable(st, dirnameOf(target.path))) {
        err += "rm: impossible de supprimer '" + arg + "': " + NO_PERM + '\n';
        code = 1;
        continue;
      }
      if (target.node.type === 'dir') {
        if (!recursive) { err += "rm: impossible de supprimer '" + arg + "': est un dossier\n"; code = 1; continue; }
        if (st.permissions) {
          // Un dossier vide n'a pas besoin de w sur lui-même pour être supprimé (seul le parent doit avoir w+x).
          var stuck = [target.path].concat(childPaths(st.fs, target.path)).filter(function (p) {
            var n = st.fs[p];
            return n.type === 'dir' && childPaths(st.fs, p).length > 0 && !(permits(st, n, 'r') && permits(st, n, 'w') && permits(st, n, 'x'));
          })[0];
          if (stuck !== undefined) {
            err += "rm: impossible de supprimer '" + shownPath(arg, target.path, stuck) + "': " + NO_PERM + '\n';
            code = 1;
            continue;
          }
        }
        if (isInside(st.cwd, target.path)) {
          err += 'rm: Terminal simulé : supprimer le dossier courant ou l\'un de ses parents n\'est pas pris en charge\n';
          code = 1;
          continue;
        }
        var gone = [target.path].concat(childPaths(st.fs, target.path));
        for (var g = 0; g < gone.length; g++) delete st.fs[gone[g]];
      } else {
        delete st.fs[target.path];
      }
    }
    return res('', err, code);
  };

  /** Motif de -name : « * » et « ? » seulement (les crochets ne sont pas pris en charge). */
  function nameMatcher(pattern) {
    var re = '';
    for (var i = 0; i < pattern.length; i++) {
      var ch = pattern.charAt(i);
      if (ch === '*') re += '[\\s\\S]*';
      else if (ch === '?') re += '[\\s\\S]';
      else re += ch.replace(/[.+^${}()|[\]\\\/-]/g, '\\$&');
    }
    return new RegExp('^' + re + '$');
  }

  HANDLERS.find = function (st, args) {
    var starts = [];
    var i = 0;
    while (i < args.length && args[i].charAt(0) !== '-') { starts.push(args[i]); i++; }
    if (starts.length === 0) starts.push('.');
    var wantName = null;
    var wantType = null;
    while (i < args.length) {
      var a = args[i];
      if (a === '-name' || a === '-type') {
        if (i + 1 >= args.length) return res('', "find: argument manquant pour « " + a + " »\n", 1);
        var v = args[i + 1];
        if (a === '-name') {
          if (/[\[\]\\]/.test(v)) return res('', 'find: motif non pris en charge dans ce cours (seuls * et ? sont acceptés) : ' + v + '\n', 2);
          wantName = nameMatcher(v);
        } else {
          if (v !== 'f' && v !== 'd' && v !== 'l') return res('', "find: argument invalide pour -type : '" + v + "' (f, d ou l attendus)\n", 1);
          wantType = v;
        }
        i += 2;
        continue;
      }
      return res('', 'find: critère non pris en charge dans ce cours : ' + a + '\n', 2);
    }
    var out = '';
    var err = '';
    var code = 0;
    var TYPE_OF = { file: 'f', dir: 'd', link: 'l' };

    function visit(shown, real, node) {
      var base = basenameOf(shown.replace(/\/+$/, '')) || shown;
      if ((!wantName || wantName.test(base)) && (!wantType || wantType === TYPE_OF[node.type])) out += shown + '\n';
      if (node.type !== 'dir') return;
      if (st.permissions && !(permits(st, node, 'r') && permits(st, node, 'x'))) {
        err += "find: '" + shown + "': " + NO_PERM + '\n';
        code = 1;
        return;
      }
      var names = listChildren(st.fs, real, true);
      for (var k = 0; k < names.length; k++) {
        var childReal = joinPath(real, names[k]);
        visit((shown.charAt(shown.length - 1) === '/' ? shown : shown + '/') + names[k], childReal, st.fs[childReal]);
      }
    }

    for (var s = 0; s < starts.length; s++) {
      var start = starts[s];
      if (pathBlocked(st, start) !== null) { err += "find: '" + start + "': " + NO_PERM + '\n'; code = 1; continue; }
      var w = start === '' ? null : walk(st.fs, absOf(st, start), false);
      if (!w || w.loop) { err += "find: '" + start + "': " + reasonOf(w) + '\n'; code = 1; continue; }
      if (blockedBy(st, w.path) !== null) { err += "find: '" + start + "': " + NO_PERM + '\n'; code = 1; continue; }
      visit(start, w.path, w.node);
    }
    return res(out, err, code);
  };

  /* ------------------------------------------------------------------ */
  /* Comptes et groupes (Ch.5 de b1-linux) : sudo, useradd, usermod,    */
  /* userdel, groupadd, groupdel, passwd, id, groups                    */
  /* ------------------------------------------------------------------ */
  // Les comptes vivent dans les fichiers /etc/passwd et /etc/group DE LA MACHINE (états en mémoire, comme tout l'arbre) : les commandes les
  // lisent et les réécrivent ; cat les affiche, les tests par état les lisent (fsState). Aucune E/S réelle. Simplifications assumées :
  //  - aucun mot de passe : passwd refuse la saisie (rien n'est demandé ni enregistré) ; /etc/shadow n'est pas maintenu ; sudo ne demande
  //    aucun mot de passe et n'a pas de fichier sudoers (option de machine « sudoers » : liste des utilisateurs autorisés, tous par défaut) ;
  //  - identifiants : UID et GID attribués comme shadow-utils (plus petit nombre >= 1000 supérieur à tous ceux de la plage 1000-59999) ;
  //    useradd crée un groupe de même nom (convention de Debian) en préférant un GID égal à l'UID ;
  //  - useradd -m crée le dossier personnel VIDE (le contenu de /etc/skel n'est pas copié) ; usermod -l ne renomme ni le dossier personnel
  //    ni le groupe principal ; userdel ne cherche pas de boîte aux lettres ; les options non listées sont refusées « non prises en charge ».
  var PASSWD_PATH = '/etc/passwd';
  var GROUP_PATH = '/etc/group';
  var SHADOW_PATH = '/etc/shadow';
  var ID_MIN = 1000;
  var ID_MAX = 59999;
  var NAME_RE = /^[a-z_][a-z0-9_-]{0,31}\$?$/;

  function tableOf(st, path) {
    var node = st.fs[path];
    if (!node || node.type !== 'file') return null;
    return node.content.split('\n').filter(function (l) { return l !== ''; }).map(function (l) { return l.split(':'); });
  }

  function accountsOf(st) {
    var pw = tableOf(st, PASSWD_PATH);
    var gr = tableOf(st, GROUP_PATH);
    return pw && gr ? { pw: pw, gr: gr } : null;
  }

  function shadowOf(st) {
    return tableOf(st, SHADOW_PATH);
  }

  function shadowIndex(rows, login) {
    for (var i = 0; i < rows.length; i++) if (rows[i].length >= 2 && rows[i][0] === login) return i;
    return -1;
  }

  function ensureShadowRow(rows, login) {
    var idx = shadowIndex(rows, login);
    if (idx === -1) {
      var row = [login, '!', '19800', '0', '99999', '7', '', '', ''];
      rows.push(row);
      return row;
    }
    while (rows[idx].length < 9) rows[idx].push('');
    return rows[idx];
  }

  /** Convertit une date YYYY-MM-DD en nombre de jours depuis le 1970-01-01 (format champ 8 de /etc/shadow) ; null si invalide. */
  function parseShadowExpireDate(raw) {
    if (raw === '' || raw === '-1') return '';
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
    if (!m) return null;
    var y = Number(m[1]);
    var mo = Number(m[2]);
    var d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    var dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return String(Math.floor(dt.getTime() / 86400000));
  }

  function saveTable(st, path, rows) {
    var content = rows.map(function (r) { return r.join(':'); }).join('\n');
    if (content) content += '\n';
    if (content.length > MAX_FILE_CHARS) return false;
    st.fs[path].content = content;
    return true;
  }

  function saveAccounts(st, acc) {
    return saveTable(st, PASSWD_PATH, acc.pw) && saveTable(st, GROUP_PATH, acc.gr);
  }

  function userIndex(acc, login) {
    for (var i = 0; i < acc.pw.length; i++) if (acc.pw[i].length === 7 && acc.pw[i][0] === login) return i;
    return -1;
  }

  function groupIndex(acc, name) {
    for (var i = 0; i < acc.gr.length; i++) if (acc.gr[i].length === 4 && acc.gr[i][0] === name) return i;
    return -1;
  }

  function groupIndexById(acc, gid) {
    for (var i = 0; i < acc.gr.length; i++) if (acc.gr[i].length === 4 && acc.gr[i][2] === String(gid)) return i;
    return -1;
  }

  /** Groupe désigné par son nom, ou par son GID s'il existe (comme -g de shadow-utils). Renvoie un indice ou -1. */
  function groupRef(acc, ref) {
    var byName = groupIndex(acc, ref);
    if (byName !== -1) return byName;
    return /^[0-9]+$/.test(ref) ? groupIndexById(acc, Number(ref)) : -1;
  }

  function membersOf(row) {
    return row[3] === '' ? [] : row[3].split(',');
  }

  /** Plus petit identifiant >= 1000 supérieur à tous ceux déjà utilisés dans la plage 1000-59999 (UID : colonne 2 de passwd ; GID : colonne 2 de group). */
  function nextId(rows) {
    var max = ID_MIN - 1;
    for (var i = 0; i < rows.length; i++) {
      var raw = rows[i][2];
      var n = /^[0-9]+$/.test(raw) ? Number(raw) : -1;
      if (n >= ID_MIN && n <= ID_MAX && n > max) max = n;
    }
    return max + 1;
  }

  function effectiveUser(st) {
    return st.elevated ? 'root' : st.user;
  }

  function permissionDenied(cmd) {
    return res('', cmd + ': Permission non accordée.\n', 1);
  }

  function lockFailed(cmd) {
    return res('', cmd + ': impossible de verrouiller ' + PASSWD_PATH + ' ; veuillez réessayer plus tard.\n', 1);
  }

  /**
   * Analyse des options à la manière de getopt : lettres groupées (-mG), valeur collée ou à part, options et opérandes mélangés.
   * spec : { lettre: true (prend une valeur) | false }. Les options longues ne sont pas prises en charge. Renvoie { opts: {lettre: valeur|true},
   * operands } ou { error }.
   */
  function getopt(cmd, args, spec) {
    var opts = {};
    var operands = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (a.length < 2 || a.charAt(0) !== '-') { operands.push(a); continue; }
      if (a.charAt(1) === '-') return { error: res('', cmd + ': option non prise en charge dans ce cours : ' + a + '\n', 2) };
      for (var k = 1; k < a.length; k++) {
        var letter = a.charAt(k);
        if (spec[letter] === undefined) return { error: res('', cmd + ': option non prise en charge dans ce cours : -' + letter + '\n', 2) };
        if (spec[letter] === false) { opts[letter] = true; continue; }
        var value = a.slice(k + 1);
        if (value === '') {
          if (i + 1 >= args.length) return { error: res('', cmd + ': l\'option requiert un argument -- « ' + letter + ' »\n' + helpLine(cmd), 2) };
          value = args[++i];
        }
        opts[letter] = value;
        break;
      }
    }
    return { opts: opts, operands: operands };
  }

  /** Un seul opérande exigé. */
  function oneOperand(cmd, p) {
    if (p.operands.length === 0) return res('', cmd + ': opérande manquant\n' + helpLine(cmd), 2);
    if (p.operands.length > 1) return res('', cmd + ': opérande superflue : ' + p.operands[1] + '\n' + helpLine(cmd), 2);
    return null;
  }

  /** Dossiers à créer (parents manquants compris) pour que « path » existe ; null si un élément du chemin est un fichier. */
  function missingDirs(st, path) {
    var out = [];
    var cur = path;
    while (cur !== '/' && st.fs[cur] === undefined) { out.unshift(cur); cur = dirnameOf(cur); }
    if (cur !== '/' && st.fs[cur].type !== 'dir') return null;
    return out;
  }

  function checkShell(cmd, shell) {
    return shell === '' || (shell.charAt(0) === '/' && shell.indexOf(':') === -1 && shell.indexOf('\n') === -1) ? null : res('', cmd + ': shell invalide « ' + shell + ' »\n', 3);
  }

  function checkHome(cmd, home) {
    return home.charAt(0) === '/' && home.indexOf(':') === -1 && home.indexOf('\n') === -1 ? null : res('', cmd + ': répertoire personnel invalide « ' + home + ' »\n', 3);
  }

  function checkComment(cmd, comment) {
    return comment.indexOf(':') === -1 && comment.indexOf('\n') === -1 ? null : res('', cmd + ': commentaire invalide « ' + comment + ' »\n', 3);
  }

  /** Résout une liste de groupes « a,b » en indices ; renvoie { idx } ou { error }. */
  function groupList(cmd, acc, list) {
    var idx = [];
    var names = list === '' ? [] : list.split(',');
    for (var i = 0; i < names.length; i++) {
      var g = groupRef(acc, names[i]);
      if (g === -1) return { error: res('', cmd + ': le groupe « ' + names[i] + ' » n\'existe pas\n', 6) };
      if (idx.indexOf(g) === -1) idx.push(g);
    }
    return { idx: idx };
  }

  HANDLERS.sudo = function (st, args) {
    if (args.length && args[0].charAt(0) === '-') return res('', 'sudo: option non prise en charge dans ce cours : ' + args[0] + '\n', 2);
    if (args.length === 0) return res('', 'sudo: aucune commande indiquée\n' + helpLine('sudo'), 1);
    if (!st.elevated && st.sudoers !== null && st.sudoers.indexOf(st.user) === -1) {
      return res('', 'sudo: ' + st.user + ' n\'est pas dans le fichier sudoers. Cet incident sera signalé.\n', 1);
    }
    var keepOut = st.out;
    var keepErr = st.err;
    var wasElevated = st.elevated;
    st.out = '';
    st.err = '';
    st.elevated = true;
    var code;
    try {
      code = dispatch(st, { words: args, redirect: null });
    } finally {
      st.elevated = wasElevated;
    }
    var out = st.out;
    var err = st.err;
    st.out = keepOut;
    st.err = keepErr;
    return res(out, err, code);
  };

  HANDLERS.useradd = function (st, args) {
    var p = getopt('useradd', args, { m: false, d: true, s: true, g: true, G: true, c: true, u: true });
    if (p.error) return p.error;
    var bad = oneOperand('useradd', p);
    if (bad) return bad;
    if (!st.elevated) return permissionDenied('useradd');
    var acc = accountsOf(st);
    if (!acc) return lockFailed('useradd');
    var login = p.operands[0];
    if (!NAME_RE.test(login)) return res('', 'useradd: nom d\'utilisateur « ' + login + ' » incorrect\n', 3);
    if (userIndex(acc, login) !== -1) return res('', 'useradd: l\'utilisateur « ' + login + ' » existe déjà\n', 9);
    var o = p.opts;
    var comment = typeof o.c === 'string' ? o.c : '';
    var shell = typeof o.s === 'string' ? o.s : '/bin/sh';
    var home = typeof o.d === 'string' ? resolvePath('/', o.d) : '/home/' + login;
    var check = (typeof o.c === 'string' && checkComment('useradd', comment)) || (typeof o.s === 'string' && checkShell('useradd', shell)) ||
      (typeof o.d === 'string' && checkHome('useradd', o.d));
    if (check) return check;
    var uid;
    if (typeof o.u === 'string') {
      if (!/^[0-9]{1,9}$/.test(o.u)) return res('', 'useradd: ID utilisateur « ' + o.u + ' » incorrect\n', 3);
      uid = Number(o.u);
      for (var u = 0; u < acc.pw.length; u++) {
        if (acc.pw[u][2] === String(uid)) return res('', 'useradd: UID « ' + uid + ' » existe déjà\n', 4);
      }
    } else {
      uid = nextId(acc.pw);
    }
    var primary = -1;
    if (typeof o.g === 'string') {
      primary = groupRef(acc, o.g);
      if (primary === -1) return res('', 'useradd: le groupe « ' + o.g + ' » n\'existe pas\n', 6);
    } else if (groupIndex(acc, login) !== -1) {
      return res('', 'useradd: le groupe « ' + login + ' » existe déjà - si vous voulez ajouter cet utilisateur à ce groupe, utilisez -g.\n', 9);
    }
    var secondary = { idx: [] };
    if (typeof o.G === 'string') {
      secondary = groupList('useradd', acc, o.G);
      if (secondary.error) return secondary.error;
    }
    var warning = '';
    var toCreate = [];
    if (o.m === true) {
      var existing = st.fs[home];
      if (existing) {
        if (existing.type !== 'dir') return res('', 'useradd: impossible de créer le répertoire « ' + home + ' »\n', 12);
        warning = 'useradd: attention : le répertoire personnel « ' + home + ' » existe déjà.\nuseradd: aucun fichier du répertoire skel n\'est copié.\n';
      } else {
        toCreate = missingDirs(st, home);
        if (toCreate === null) return res('', 'useradd: impossible de créer le répertoire « ' + home + ' »\n', 12);
        if (entryCount(st.fs) + toCreate.length > MAX_FS_ENTRIES) return res('', FULL, 1);
      }
    }
    var gid;
    if (primary !== -1) {
      gid = Number(acc.gr[primary][2]);
    } else {
      gid = groupIndexById(acc, uid) === -1 ? uid : nextId(acc.gr);
      acc.gr.push([login, 'x', String(gid), '']);
    }
    for (var s = 0; s < secondary.idx.length; s++) {
      var row = acc.gr[secondary.idx[s]];
      var list = membersOf(row);
      if (list.indexOf(login) === -1) { list.push(login); row[3] = list.join(','); }
    }
    acc.pw.push([login, 'x', String(uid), String(gid), comment, home, shell]);
    if (!saveAccounts(st, acc)) return res('', 'useradd: Terminal simulé : fichiers de comptes trop grands\n', 1);
    var shAdd = shadowOf(st);
    if (shAdd) {
      ensureShadowRow(shAdd, login);
      saveTable(st, SHADOW_PATH, shAdd);
    }
    for (var d = 0; d < toCreate.length; d++) {
      st.fs[toCreate[d]] = newDir();
      // Machines à droits : le dossier personnel créé appartient au nouveau compte et à son groupe principal ; les dossiers parents créés, à root.
      if (st.permissions && d === toCreate.length - 1) {
        var made = st.fs[toCreate[d]];
        made.owner = login;
        made.group = acc.gr[groupIndexById(acc, gid)][0];
      }
    }
    return res('', warning, 0);
  };

  HANDLERS.usermod = function (st, args) {
    var p = getopt('usermod', args, { a: false, G: true, g: true, s: true, d: true, m: false, l: true, c: true, e: true });
    if (p.error) return p.error;
    var bad = oneOperand('usermod', p);
    if (bad) return bad;
    var o = p.opts;
    if (Object.keys(o).length === 0) return res('', 'usermod: aucune option indiquée\n' + helpLine('usermod'), 2);
    if (o.a === true && typeof o.G !== 'string') return res('', 'usermod: l\'option -a ne peut être utilisée qu\'avec -G\n' + helpLine('usermod'), 2);
    if (o.m === true && typeof o.d !== 'string') return res('', 'usermod: l\'option -m ne peut être utilisée qu\'avec -d\n' + helpLine('usermod'), 2);
    var expireDays = null;
    if (typeof o.e === 'string') {
      expireDays = parseShadowExpireDate(o.e);
      if (expireDays === null) return res('', 'usermod: date d\'expiration invalide « ' + o.e + ' » (format attendu : AAAA-MM-JJ)\n', 3);
    }
    if (!st.elevated) return permissionDenied('usermod');
    var acc = accountsOf(st);
    if (!acc) return lockFailed('usermod');
    var login = p.operands[0];
    var at = userIndex(acc, login);
    if (at === -1) return res('', 'usermod: l\'utilisateur « ' + login + ' » n\'existe pas\n', 6);
    var user = acc.pw[at];
    var check = (typeof o.c === 'string' && checkComment('usermod', o.c)) || (typeof o.s === 'string' && checkShell('usermod', o.s)) ||
      (typeof o.d === 'string' && checkHome('usermod', o.d));
    if (check) return check;
    if ((typeof o.l === 'string' || (typeof o.d === 'string' && o.m === true)) && login === st.user) {
      return res('', 'usermod: l\'utilisateur « ' + login + ' » est actuellement utilisé par un processus\n', 8);
    }
    if (typeof o.l === 'string') {
      if (!NAME_RE.test(o.l)) return res('', 'usermod: nom d\'utilisateur « ' + o.l + ' » incorrect\n', 3);
      if (userIndex(acc, o.l) !== -1) return res('', 'usermod: l\'utilisateur « ' + o.l + ' » existe déjà\n', 9);
    }
    var primary = -1;
    if (typeof o.g === 'string') {
      primary = groupRef(acc, o.g);
      if (primary === -1) return res('', 'usermod: le groupe « ' + o.g + ' » n\'existe pas\n', 6);
    }
    var secondary = null;
    if (typeof o.G === 'string') {
      secondary = groupList('usermod', acc, o.G);
      if (secondary.error) return secondary.error;
    }
    var moves = null;
    if (typeof o.d === 'string' && o.m === true) {
      var oldHome = resolvePath('/', user[5]);
      var newHome = resolvePath('/', o.d);
      if (oldHome !== newHome && st.fs[oldHome] !== undefined) {
        if (st.fs[oldHome].type !== 'dir') return res('', 'usermod: impossible de déplacer le répertoire « ' + oldHome + ' »\n', 12);
        if (st.fs[newHome] !== undefined) return res('', 'usermod: le répertoire « ' + newHome + ' » existe déjà\n', 12);
        if (isInside(newHome, oldHome) || isInside(st.cwd, oldHome)) return res('', 'usermod: Terminal simulé : ce déplacement de dossier n\'est pas pris en charge\n', 12);
        var parents = missingDirs(st, dirnameOf(newHome));
        if (parents === null) return res('', 'usermod: impossible de créer le répertoire « ' + newHome + ' »\n', 12);
        if (entryCount(st.fs) + parents.length > MAX_FS_ENTRIES) return res('', FULL, 1);
        moves = { from: oldHome, to: newHome, parents: parents };
      }
    }
    if (secondary) {
      for (var g = 0; g < acc.gr.length; g++) {
        if (acc.gr[g].length !== 4) continue;
        var list = membersOf(acc.gr[g]);
        var has = list.indexOf(login) !== -1;
        var wanted = secondary.idx.indexOf(g) !== -1;
        if (wanted && !has) list.push(login);
        else if (!wanted && has && o.a !== true) list = list.filter(function (m) { return m !== login; });
        else continue;
        acc.gr[g][3] = list.join(',');
      }
    }
    if (primary !== -1) user[3] = acc.gr[primary][2];
    if (typeof o.c === 'string') user[4] = o.c;
    if (typeof o.s === 'string') user[6] = o.s;
    if (typeof o.d === 'string') user[5] = resolvePath('/', o.d);
    if (typeof o.l === 'string') {
      for (var r = 0; r < acc.gr.length; r++) {
        if (acc.gr[r].length !== 4) continue;
        var renamed = membersOf(acc.gr[r]).map(function (m) { return m === login ? o.l : m; });
        acc.gr[r][3] = renamed.join(',');
      }
      user[0] = o.l;
    }
    if (!saveAccounts(st, acc)) return res('', 'usermod: Terminal simulé : fichiers de comptes trop grands\n', 1);
    if (typeof o.e === 'string') {
      var shMod = shadowOf(st);
      if (!shMod) return res('', 'usermod: impossible de verrouiller ' + SHADOW_PATH + ' ; veuillez réessayer plus tard.\n', 1);
      var shRow = ensureShadowRow(shMod, typeof o.l === 'string' ? o.l : login);
      shRow[7] = expireDays;
      if (!saveTable(st, SHADOW_PATH, shMod)) return res('', 'usermod: Terminal simulé : fichiers de comptes trop grands\n', 1);
    }
    if (moves) {
      for (var q = 0; q < moves.parents.length; q++) st.fs[moves.parents[q]] = newDir();
      var moved = [moves.from].concat(childPaths(st.fs, moves.from)).map(function (path) { return [path, st.fs[path]]; });
      for (var m1 = 0; m1 < moved.length; m1++) delete st.fs[moved[m1][0]];
      for (var m2 = 0; m2 < moved.length; m2++) st.fs[moves.to + moved[m2][0].slice(moves.from.length)] = moved[m2][1];
    }
    return res('', '', 0);
  };

  HANDLERS.userdel = function (st, args) {
    var p = getopt('userdel', args, { r: false });
    if (p.error) return p.error;
    var bad = oneOperand('userdel', p);
    if (bad) return bad;
    if (!st.elevated) return permissionDenied('userdel');
    var acc = accountsOf(st);
    if (!acc) return lockFailed('userdel');
    var login = p.operands[0];
    var at = userIndex(acc, login);
    if (at === -1) return res('', 'userdel: l\'utilisateur « ' + login + ' » n\'existe pas\n', 6);
    if (login === st.user) return res('', 'userdel: l\'utilisateur « ' + login + ' » est actuellement utilisé par un processus\n', 8);
    var user = acc.pw[at];
    var home = resolvePath('/', user[5]);
    var removeHome = p.opts.r === true && home !== '/' && st.fs[home] !== undefined && st.fs[home].type === 'dir';
    if (removeHome && isInside(st.cwd, home)) {
      return res('', 'userdel: Terminal simulé : supprimer le dossier courant ou l\'un de ses parents n\'est pas pris en charge\n', 1);
    }
    acc.pw.splice(at, 1);
    for (var g = 0; g < acc.gr.length; g++) {
      if (acc.gr[g].length !== 4) continue;
      var list = membersOf(acc.gr[g]);
      if (list.indexOf(login) !== -1) acc.gr[g][3] = list.filter(function (m) { return m !== login; }).join(',');
    }
    // Le groupe principal du même nom, devenu orphelin, disparaît avec le compte (USERGROUPS_ENAB de Debian).
    var own = groupIndex(acc, login);
    if (own !== -1 && acc.gr[own][2] === user[3]) {
      var shared = acc.pw.some(function (row) { return row.length === 7 && row[3] === user[3]; });
      if (!shared) acc.gr.splice(own, 1);
    }
    if (!saveAccounts(st, acc)) return res('', 'userdel: Terminal simulé : fichiers de comptes trop grands\n', 1);
    var shDel = shadowOf(st);
    if (shDel) {
      var shIdx = shadowIndex(shDel, login);
      if (shIdx !== -1) {
        shDel.splice(shIdx, 1);
        saveTable(st, SHADOW_PATH, shDel);
      }
    }
    if (removeHome) {
      var gone = [home].concat(childPaths(st.fs, home));
      for (var k = 0; k < gone.length; k++) delete st.fs[gone[k]];
    }
    return res('', '', 0);
  };

  HANDLERS.groupadd = function (st, args) {
    var p = getopt('groupadd', args, { g: true });
    if (p.error) return p.error;
    var bad = oneOperand('groupadd', p);
    if (bad) return bad;
    if (!st.elevated) return permissionDenied('groupadd');
    var acc = accountsOf(st);
    if (!acc) return lockFailed('groupadd');
    var name = p.operands[0];
    if (!NAME_RE.test(name)) return res('', 'groupadd: « ' + name + ' » n\'est pas un nom de groupe valide\n', 3);
    if (groupIndex(acc, name) !== -1) return res('', 'groupadd: le groupe « ' + name + ' » existe déjà\n', 9);
    var gid;
    if (typeof p.opts.g === 'string') {
      if (!/^[0-9]{1,9}$/.test(p.opts.g)) return res('', 'groupadd: ID de groupe « ' + p.opts.g + ' » incorrect\n', 3);
      gid = Number(p.opts.g);
      if (groupIndexById(acc, gid) !== -1) return res('', 'groupadd: GID « ' + gid + ' » existe déjà\n', 4);
    } else {
      gid = nextId(acc.gr);
    }
    acc.gr.push([name, 'x', String(gid), '']);
    if (!saveAccounts(st, acc)) return res('', 'groupadd: Terminal simulé : fichiers de comptes trop grands\n', 1);
    return res('', '', 0);
  };

  HANDLERS.groupdel = function (st, args) {
    var p = getopt('groupdel', args, {});
    if (p.error) return p.error;
    var bad = oneOperand('groupdel', p);
    if (bad) return bad;
    if (!st.elevated) return permissionDenied('groupdel');
    var acc = accountsOf(st);
    if (!acc) return lockFailed('groupdel');
    var name = p.operands[0];
    var at = groupIndex(acc, name);
    if (at === -1) return res('', 'groupdel: le groupe « ' + name + ' » n\'existe pas\n', 6);
    for (var i = 0; i < acc.pw.length; i++) {
      if (acc.pw[i].length === 7 && acc.pw[i][3] === acc.gr[at][2]) {
        return res('', 'groupdel: impossible de supprimer le groupe primaire de l\'utilisateur « ' + acc.pw[i][0] + ' »\n', 8);
      }
    }
    acc.gr.splice(at, 1);
    if (!saveAccounts(st, acc)) return res('', 'groupdel: Terminal simulé : fichiers de comptes trop grands\n', 1);
    return res('', '', 0);
  };

  HANDLERS.passwd = function (st, args) {
    var hasShadow = shadowOf(st) !== null;
    var p = getopt('passwd', args, hasShadow ? { l: false, e: false } : {});
    if (p.error) return p.error;
    if (p.operands.length > 1) return res('', 'passwd: opérande superflue : ' + p.operands[1] + '\n' + helpLine('passwd'), 2);
    var target = p.operands.length ? p.operands[0] : effectiveUser(st);
    var hasFlag = p.opts.l === true || p.opts.e === true;
    if (hasFlag && !st.elevated) {
      return res('', 'passwd: Vous ne pouvez pas voir ni modifier les informations de mot de passe de ' + target + '.\n', 1);
    }
    if (!st.elevated && target !== st.user) {
      return res('', 'passwd: Vous ne pouvez pas voir ni modifier les informations de mot de passe de ' + target + '.\n', 1);
    }
    var acc = accountsOf(st);
    if (!acc || userIndex(acc, target) === -1) return res('', 'passwd: l\'utilisateur « ' + target + ' » n\'existe pas\n', 1);
    if (!hasFlag) {
      return res('', 'passwd: Terminal simulé : la saisie d\'un mot de passe n\'est pas prise en charge (aucun mot de passe n\'est demandé ni enregistré)\n', 2);
    }
    if (p.opts.l === true && p.opts.e === true) {
      return res('', 'passwd: les options -l et -e ne peuvent pas être combinées ensemble dans ce cours\n', 2);
    }
    var sh = shadowOf(st);
    if (!sh) return res('', 'passwd: impossible de verrouiller ' + SHADOW_PATH + ' ; veuillez réessayer plus tard.\n', 1);
    var row = ensureShadowRow(sh, target);
    if (p.opts.l === true) {
      if (row[1].charAt(0) !== '!') row[1] = '!' + row[1];
    } else if (p.opts.e === true) {
      row[2] = '0';
    }
    if (!saveTable(st, SHADOW_PATH, sh)) return res('', 'passwd: Terminal simulé : fichiers de comptes trop grands\n', 1);
    return res('passwd: informations d\'expiration du mot de passe modifiées.\n', '', 0);
  };

  HANDLERS.chage = function (st, args) {
    var p = getopt('chage', args, { M: true, E: true });
    if (p.error) return p.error;
    var bad = oneOperand('chage', p);
    if (bad) return bad;
    var o = p.opts;
    if (Object.keys(o).length === 0) {
      return res('', 'chage: mode interactif non pris en charge (précisez -M ou -E)\n' + helpLine('chage'), 2);
    }
    if (!st.elevated) return permissionDenied('chage');
    var acc = accountsOf(st);
    if (!acc) return lockFailed('chage');
    var login = p.operands[0];
    if (userIndex(acc, login) === -1) return res('', 'chage: l\'utilisateur « ' + login + ' » n\'existe pas\n', 1);
    var maxDays = null;
    if (typeof o.M === 'string') {
      if (!/^(?:-1|[0-9]{1,6})$/.test(o.M)) return res('', 'chage: valeur invalide pour -M : « ' + o.M + ' »\n', 2);
      maxDays = o.M;
    }
    var expDays = null;
    if (typeof o.E === 'string') {
      expDays = parseShadowExpireDate(o.E);
      if (expDays === null) return res('', 'chage: date d\'expiration invalide « ' + o.E + ' » (format attendu : AAAA-MM-JJ ou -1)\n', 2);
    }
    var sh = shadowOf(st);
    if (!sh) return res('', 'chage: impossible de verrouiller ' + SHADOW_PATH + ' ; veuillez réessayer plus tard.\n', 1);
    var row = ensureShadowRow(sh, login);
    if (maxDays !== null) row[4] = maxDays;
    if (expDays !== null) row[7] = expDays;
    if (!saveTable(st, SHADOW_PATH, sh)) return res('', 'chage: Terminal simulé : fichiers de comptes trop grands\n', 1);
    return res('', '', 0);
  };

  HANDLERS.getent = function (st, args) {
    if (args.length === 0) return res('', 'getent: base manquante (utilisez « getent passwd »)\n', 2);
    if (args[0].charAt(0) === '-') return res('', 'getent: option non prise en charge dans ce cours : ' + args[0] + '\n', 2);
    if (args[0] !== 'passwd') return res('', 'getent: base non prise en charge dans ce cours : ' + args[0] + ' (seule « passwd » est simulée)\n', 2);
    var pw = tableOf(st, PASSWD_PATH);
    if (!pw) return res('', '', 2);
    if (args.length === 1) {
      return res(pw.map(function (r) { return r.join(':'); }).join('\n') + (pw.length ? '\n' : ''), '', 0);
    }
    var out = [];
    var code = 0;
    for (var i = 1; i < args.length; i++) {
      var key = args[i];
      var found = null;
      for (var k = 0; k < pw.length; k++) {
        if (pw[k].length === 7 && (pw[k][0] === key || pw[k][2] === key)) { found = pw[k].join(':'); break; }
      }
      if (found !== null) out.push(found);
      else code = 2;
    }
    return res(out.length ? out.join('\n') + '\n' : '', '', code);
  };

  /** Groupes d'un utilisateur : le principal d'abord, puis les secondaires dans l'ordre de /etc/group. Renvoie des lignes de group. */
  function groupsOfUser(acc, at) {
    var user = acc.pw[at];
    var out = [];
    var primary = groupIndexById(acc, user[3]);
    if (primary !== -1) out.push(acc.gr[primary]);
    for (var i = 0; i < acc.gr.length; i++) {
      if (acc.gr[i].length === 4 && i !== primary && membersOf(acc.gr[i]).indexOf(user[0]) !== -1) out.push(acc.gr[i]);
    }
    return out;
  }

  HANDLERS.id = function (st, args) {
    var p = getopt('id', args, {});
    if (p.error) return p.error;
    if (p.operands.length > 1) return res('', 'id: opérande superflue : ' + p.operands[1] + '\n' + helpLine('id'), 1);
    var login = p.operands.length ? p.operands[0] : effectiveUser(st);
    var acc = accountsOf(st);
    var at = acc ? userIndex(acc, login) : -1;
    if (at === -1) return res('', 'id: « ' + login + ' » : utilisateur inexistant\n', 1);
    var user = acc.pw[at];
    var primary = groupIndexById(acc, user[3]);
    var named = function (id, name) { return id + '(' + name + ')'; };
    var line = 'uid=' + named(user[2], user[0]) + ' gid=' + (primary === -1 ? user[3] : named(user[3], acc.gr[primary][0])) + ' groupes=' +
      (primary === -1 ? [user[3]] : []).concat(groupsOfUser(acc, at).map(function (row) { return named(row[2], row[0]); })).join(',');
    return res(line + '\n', '', 0);
  };

  HANDLERS.groups = function (st, args) {
    var p = getopt('groups', args, {});
    if (p.error) return p.error;
    var acc = accountsOf(st);
    var logins = p.operands.length ? p.operands : [effectiveUser(st)];
    var out = '';
    var err = '';
    var code = 0;
    for (var i = 0; i < logins.length; i++) {
      var at = acc ? userIndex(acc, logins[i]) : -1;
      if (at === -1) { err += 'groups: « ' + logins[i] + ' » : utilisateur inexistant\n'; code = 1; continue; }
      var names = groupsOfUser(acc, at).map(function (row) { return row[0]; });
      out += (p.operands.length ? logins[i] + ' : ' : '') + names.join(' ') + '\n';
    }
    return res(out, err, code);
  };

  /* ------------------------------------------------------------------ */
  /* Droits d'accès (Ch.6 de b1-linux) : option de machine « permissions », */
  /* ls -l, chmod, chown, chgrp, ./script, bash fichier                 */
  /* ------------------------------------------------------------------ */
  // Chaque entrée porte `mode` (trois chiffres octaux : propriétaire, groupe, autres), `owner` et `group` (« root » si absents). Les droits sont
  // contrôlés pour l'utilisateur effectif (root, ou l'utilisateur de la machine) ; une seule classe s'applique : propriétaire d'abord, sinon
  // groupe (principal ou secondaire, lus dans /etc/passwd et /etc/group de la machine), sinon autres. Simplifications assumées :
  //  - root passe outre r et w ; pour x, il lui faut au moins un bit x sur un fichier (un dossier se traverse toujours) ;
  //  - bits spéciaux (setuid, setgid, sticky), ACL, umask, attributs : ignorés ; le masque de création est 022 (Debian) : un fichier
  //    créé par cp ou par une redirection a 644 (6xx -> 644), un dossier 755 ;
  //  - date de « ls -l » : valeur FIGÉE (le simulateur n'a pas d'horloge) ; taille d'un dossier : 4096 ; « total » compté en blocs de 4 Ko ;
  //  - « ls -l » sur un dossier lisible mais non traversable (r sans x) est refusé (la vraie commande afficherait des « ? ») ;
  //  - un script exécuté (« ./nom », « bash nom ») ne contient que des commandes DU SIMULATEUR : ni variable, ni boucle, ni test ;
  //  - options non prises en charge, refusées par un message : chmod -c -f -v --reference, chown -h -v -c --from, ls -R -h -t, bits spéciaux.
  var FIXED_DATE = '12 nov. 09:30';
  var UMASK = [0, 2, 2];
  var NO_PERM = 'Permission non accordée';
  var NOT_PERMITTED = 'Opération non permise';

  function permDigits(node) {
    var m = String(node.mode);
    m = m.slice(-3);
    while (m.length < 3) m = '0' + m;
    return [Number(m.charAt(0)), Number(m.charAt(1)), Number(m.charAt(2))];
  }

  function ownerOf(node) {
    return node.owner || 'root';
  }

  function groupOfNode(node) {
    return node.group || 'root';
  }

  function groupNamesOf(st, user) {
    var acc = accountsOf(st);
    var at = acc ? userIndex(acc, user) : -1;
    if (at === -1) return [user];
    return groupsOfUser(acc, at).map(function (row) { return row[0]; });
  }

  function primaryGroupOf(st, user) {
    return groupNamesOf(st, user)[0];
  }

  /** L'utilisateur effectif a-t-il le droit « r », « w » ou « x » sur cette entrée (sans regarder les dossiers qui la contiennent) ? */
  function permits(st, node, bit) {
    var user = effectiveUser(st);
    var value = bit === 'r' ? 4 : (bit === 'w' ? 2 : 1);
    var d = permDigits(node);
    if (user === 'root') {
      if (bit !== 'x') return true;
      return node.type === 'dir' || ((d[0] | d[1] | d[2]) & 1) === 1;
    }
    var digit;
    if (user === ownerOf(node)) digit = d[0];
    else if (groupNamesOf(st, user).indexOf(groupOfNode(node)) !== -1) digit = d[1];
    else digit = d[2];
    return (digit & value) !== 0;
  }

  /** Premier dossier (parmi ceux qui contiennent « path ») que l'utilisateur ne peut pas traverser, ou null. */
  function blockedBy(st, path) {
    if (!st.permissions) return null;
    var cur = dirnameOf(path);
    for (;;) {
      var n = st.fs[cur];
      if (n && n.type === 'dir' && !permits(st, n, 'x')) return cur;
      if (cur === '/') return null;
      cur = dirnameOf(cur);
    }
  }

  /** Vérifie le droit de traversée (x) sur chaque répertoire traversé par un chemin brut (avant « .. » et liens symboliques). */
  function pathBlocked(st, rawPath) {
    if (!st.permissions) return null;
    var p = String(rawPath == null ? '' : rawPath);
    if (p === '') return null;
    var cur = p.charAt(0) === '/' ? '' : (st.cwd === '/' ? '' : st.cwd);
    var parts = p.split('/');
    var hops = 0;
    while (parts.length) {
      var comp = parts.shift();
      if (comp === '' || comp === '.') continue;
      var curPath = cur === '' ? '/' : cur;
      var curNode = st.fs[curPath];
      if (curNode && curNode.type === 'dir' && !permits(st, curNode, 'x')) return curPath;
      if (comp === '..') {
        cur = cur.slice(0, cur.lastIndexOf('/'));
        continue;
      }
      var cand = cur + '/' + comp;
      var node = st.fs[cand];
      if (!node) return null;
      if (node.type === 'link' && parts.length > 0) {
        hops++;
        if (hops > 16) return null;
        var t = node.linkTo;
        if (t.charAt(0) === '/') cur = '';
        parts = t.split('/').concat(parts);
        continue;
      }
      cur = cand;
    }
    return null;
  }

  /** Lire (« r »), écrire (« w ») ou exécuter (« x ») l'entrée réelle « path » : droit sur l'entrée ET dossiers traversables. */
  function allowed(st, path, bit) {
    if (!st.permissions) return true;
    var node = st.fs[path];
    return !node || (blockedBy(st, path) === null && permits(st, node, bit));
  }

  /** Créer ou supprimer une entrée dans le dossier « dirPath » : w et x sur ce dossier, et chemin traversable. */
  function dirWritable(st, dirPath) {
    if (!st.permissions) return true;
    var node = st.fs[dirPath];
    if (!node || node.type !== 'dir') return true;
    return permits(st, node, 'w') && permits(st, node, 'x') && blockedBy(st, joinPath(dirPath, '_')) === null;
  }

  /** Propriétaire et groupe d'une entrée créée par l'utilisateur effectif (machines à droits seulement). */
  function stamp(st, node) {
    if (st.permissions && node.owner === undefined) {
      node.owner = effectiveUser(st);
      node.group = primaryGroupOf(st, node.owner);
    }
    return node;
  }

  /** Entrée copiée : appartient à celui qui copie, droits de la source filtrés par le masque 022 (comme cp sans -p). */
  function retarget(st, node) {
    if (!st.permissions) return node;
    delete node.owner;
    delete node.group;
    stamp(st, node);
    if (node.type !== 'link') {
      var d = permDigits(node);
      node.mode = String(d[0] & ~UMASK[0]) + String(d[1] & ~UMASK[1]) + String(d[2] & ~UMASK[2]);
    }
    return node;
  }

  function modeString(node) {
    var d = permDigits(node);
    var out = node.type === 'dir' ? 'd' : (node.type === 'link' ? 'l' : '-');
    for (var i = 0; i < 3; i++) out += ((d[i] & 4) ? 'r' : '-') + ((d[i] & 2) ? 'w' : '-') + ((d[i] & 1) ? 'x' : '-');
    return out;
  }

  function byteLength(text) {
    var n = 0;
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      if (c < 0x80) n += 1;
      else if (c < 0x800) n += 2;
      else if (c >= 0xd800 && c <= 0xdbff) { n += 4; i++; } else n += 3;
    }
    return n;
  }

  function blocksOf(node) {
    if (node.type === 'dir') return 4;
    if (node.type === 'link') return 0;
    var size = byteLength(node.content);
    return size === 0 ? 0 : Math.ceil(size / 4096) * 4;
  }

  function sizeOf(node) {
    if (node.type === 'dir') return 4096;
    if (node.type === 'link') return byteLength(node.linkTo);
    return byteLength(node.content);
  }

  function linkCountOf(st, path, node) {
    if (node.type !== 'dir') return 1;
    var n = 2;
    var names = listChildren(st.fs, path, true);
    for (var i = 0; i < names.length; i++) if (st.fs[joinPath(path, names[i])].type === 'dir') n++;
    return n;
  }

  function pad(text, width, right) {
    text = String(text);
    while (text.length < width) text = right ? ' ' + text : text + ' ';
    return text;
  }

  /** Lignes de « ls -l » pour des entrées { name, path, node } : colonnes alignées comme GNU ls. */
  function longLines(st, entries) {
    var rows = entries.map(function (e) {
      return {
        mode: modeString(e.node), links: String(linkCountOf(st, e.path, e.node)), owner: ownerOf(e.node), group: groupOfNode(e.node),
        size: String(sizeOf(e.node)), name: e.name + (e.node.type === 'link' ? ' -> ' + e.node.linkTo : '')
      };
    });
    var w = { links: 0, owner: 0, group: 0, size: 0 };
    rows.forEach(function (r) { Object.keys(w).forEach(function (k) { w[k] = Math.max(w[k], r[k].length); }); });
    return rows.map(function (r) {
      return r.mode + ' ' + pad(r.links, w.links, true) + ' ' + pad(r.owner, w.owner) + ' ' + pad(r.group, w.group) + ' ' + pad(r.size, w.size, true) +
        ' ' + FIXED_DATE + ' ' + r.name;
    }).join('\n') + '\n';
  }

  /** Options de ls avec droits : lettres l, a, d groupées ; tout le reste est refusé. Renvoie { flags, operands } ou { error }. */
  function lsFlags(args) {
    var flags = {};
    var operands = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (a.length > 1 && a.charAt(0) === '-') {
        if (!/^-[lad]+$/.test(a)) return { error: res('', 'ls: option non prise en charge dans ce cours : ' + a + '\n', 2) };
        for (var k = 1; k < a.length; k++) flags[a.charAt(k)] = true;
      } else {
        operands.push(a);
      }
    }
    return { flags: flags, operands: operands };
  }

  /** ls avec droits : -l (format long), -a, -d (le dossier lui-même) ; r pour lister, x pour lire les attributs des entrées. */
  function lsWithRights(st, args) {
    var p = lsFlags(args);
    if (p.error) return p.error;
    if (p.operands.length > 1) return res('', 'ls: plusieurs chemins non pris en charge dans ce cours\n', 2);
    var arg = p.operands.length ? p.operands[0] : '.';
    if (pathBlocked(st, arg) !== null) return res('', "ls: impossible d'accéder à '" + arg + "': " + NO_PERM + '\n', 2);
    var abs = arg === '' ? null : resolvePath(st.cwd, arg);
    var trailingSlash = arg.length > 1 && arg.charAt(arg.length - 1) === '/';
    // GNU ls : -l ou -d sans barre finale affiche le lien symbolique lui-même (lstat), même s'il est cassé.
    var follow = !(p.flags.l || p.flags.d) || trailingSlash;
    var found = abs === null ? null : walk(st.fs, abs, follow);
    if (!found || found.loop) return res('', "ls: impossible d'accéder à '" + arg + "': " + reasonOf(found) + '\n', 2);
    if (blockedBy(st, found.path) !== null) return res('', "ls: impossible d'accéder à '" + arg + "': " + NO_PERM + '\n', 2);
    if (found.node.type !== 'dir' || p.flags.d) {
      return p.flags.l ? res(longLines(st, [{ name: arg, path: found.path, node: found.node }]), '', 0) : res(arg + '\n', '', 0);
    }
    if (!permits(st, found.node, 'r')) return res('', "ls: impossible d'ouvrir le répertoire '" + arg + "': " + NO_PERM + '\n', 2);
    var names = p.flags.a ? listAll(st.fs, found.path) : listChildren(st.fs, found.path);
    if (!p.flags.l) return listing(names);
    if (!permits(st, found.node, 'x')) {
      return res('', "ls: Terminal simulé : « ls -l » sur le dossier '" + arg + "', lisible mais non traversable (r sans x), n'est pas pris en charge\n", 2);
    }
    var parentPath = st.fs[dirnameOf(found.path)] ? dirnameOf(found.path) : found.path;
    var entries = names.map(function (name) {
      var path = name === '.' ? found.path : (name === '..' ? parentPath : joinPath(found.path, name));
      return { name: name, path: path, node: st.fs[path] };
    });
    var total = entries.reduce(function (sum, e) { return sum + blocksOf(e.node); }, 0);
    return res('total ' + total + '\n' + (entries.length ? longLines(st, entries) : ''), '', 0);
  }

  /* ---------- chmod ---------- */

  var CLASS_INDEX = { u: 0, g: 1, o: 2 };

  /**
   * Calcule les nouveaux droits. spec : mode octal (zéros de tête acceptés, 3 chiffres effectifs) ou symbolique [ugoa]*([-+=][rwxugo]*)+ séparé par des
   * virgules. Sans classe, « + », « - » et « = » respectent le masque 022 (comme GNU chmod). Renvoie { digits } ou { error, unsupported }.
   */
  function applyMode(spec, current) {
    if (/^[0-7]+$/.test(spec)) {
      var trimmed = spec.replace(/^0+/, '') || '0';
      if (trimmed.length > 3) return { unsupported: 'les bits spéciaux (setuid, setgid, sticky) ne sont pas pris en charge' };
      var o = ('000' + trimmed).slice(-3);
      return { digits: [Number(o.charAt(0)), Number(o.charAt(1)), Number(o.charAt(2))] };
    }
    var digits = current.slice();
    var clauses = spec.split(',');
    for (var c = 0; c < clauses.length; c++) {
      var m = /^([ugoa]*)((?:[-+=][rwxXstugo]*)+)$/.exec(clauses[c]);
      if (!m) return { error: true };
      var who = m[1] === '' || m[1].indexOf('a') !== -1 ? ['u', 'g', 'o'] : m[1].split('');
      var masked = m[1] === '';
      var ops = m[2].match(/[-+=][rwxXstugo]*/g);
      for (var k = 0; k < ops.length; k++) {
        var op = ops[k].charAt(0);
        var letters = ops[k].slice(1);
        if (/[Xst]/.test(letters)) return { unsupported: 'les lettres X, s et t (bits spéciaux) ne sont pas prises en charge' };
        var value = 0;
        if (/[ugo]/.test(letters)) {
          if (letters.length !== 1) return { error: true };
          value = digits[CLASS_INDEX[letters]];
        } else {
          for (var q = 0; q < letters.length; q++) value |= letters.charAt(q) === 'r' ? 4 : (letters.charAt(q) === 'w' ? 2 : 1);
        }
        for (var w = 0; w < who.length; w++) {
          var idx = CLASS_INDEX[who[w]];
          var allowedMask = masked ? (~UMASK[idx] & 7) : 7;
          if (op === '+') digits[idx] |= (value & allowedMask);
          else if (op === '-') digits[idx] &= ~(value & allowedMask);
          else digits[idx] = (digits[idx] & ~allowedMask) | (value & allowedMask);
        }
      }
    }
    return { digits: digits };
  }

  function needsRights(cmd, st) {
    return st.permissions ? null : res('', cmd + ': Terminal simulé : les droits d\'accès ne sont pas simulés sur cette machine\n', 2);
  }

  /** Cibles d'une commande récursive : descente contrôlée (r+x sur chaque sous-dossier), liens symboliques exclus. */
  function collectTargets(st, found, recursive) {
    var out = [found.path];
    var denied = [];
    if (recursive && found.node.type === 'dir') {
      (function descend(dirPath) {
        var dirNode = st.fs[dirPath];
        if (!permits(st, dirNode, 'r') || !permits(st, dirNode, 'x')) {
          denied.push(dirPath);
          return;
        }
        var names = listChildren(st.fs, dirPath, true);
        for (var i = 0; i < names.length; i++) {
          var child = joinPath(dirPath, names[i]);
          var node = st.fs[child];
          if (!node || node.type === 'link') continue;
          out.push(child);
          if (node.type === 'dir') descend(child);
        }
      })(found.path);
    }
    return { paths: out, denied: denied };
  }

  function shownPath(arg, base, path) {
    if (path === base) return arg;
    return base === '/' ? path : arg.replace(/\/+$/, '') + path.slice(base.length);
  }

  HANDLERS.chmod = function (st, args) {
    var guard = needsRights('chmod', st);
    if (guard) return guard;
    var recursive = false;
    var spec = null;
    var files = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (a === '-R') { recursive = true; continue; }
      if (spec === null && /^-(?:[rwxXstugo]+(?:[-+=][rwxXstugo]*)*)(?:,[ugoa]*(?:[-+=][rwxXstugo]*)+)*$/.test(a)) { spec = a; continue; }
      if (a.length > 1 && a.charAt(0) === '-') return res('', 'chmod: option non prise en charge dans ce cours : ' + a + '\n', 2);
      if (spec === null) spec = a; else files.push(a);
    }
    if (spec === null) return res('', 'chmod: opérande manquant\n' + helpLine('chmod'), 1);
    var probe = applyMode(spec, [0, 0, 0]);
    if (probe.error) return res('', 'chmod: mode incorrect : « ' + spec + ' »\n' + helpLine('chmod'), 1);
    if (probe.unsupported) return res('', 'chmod: Terminal simulé : ' + probe.unsupported + '\n', 2);
    if (files.length === 0) return res('', 'chmod: opérande manquant après « ' + spec + ' »\n' + helpLine('chmod'), 1);
    var err = '';
    var code = 0;
    for (var f = 0; f < files.length; f++) {
      var arg = files[f];
      if (pathBlocked(st, arg) !== null) { err += "chmod: impossible d'accéder à '" + arg + "': " + NO_PERM + '\n'; code = 1; continue; }
      var w = arg === '' ? null : walk(st.fs, absOf(st, arg), true);
      if (!w || w.loop) { err += "chmod: impossible d'accéder à '" + arg + "': " + reasonOf(w) + '\n'; code = 1; continue; }
      if (blockedBy(st, w.path) !== null) { err += "chmod: impossible d'accéder à '" + arg + "': " + NO_PERM + '\n'; code = 1; continue; }
      var collected = collectTargets(st, w, recursive);
      for (var d = 0; d < collected.denied.length; d++) {
        err += "chmod: impossible de lire le répertoire '" + shownPath(arg, w.path, collected.denied[d]) + "': " + NO_PERM + '\n';
        code = 1;
      }
      var paths = collected.paths;
      for (var t = 0; t < paths.length; t++) {
        var node = st.fs[paths[t]];
        if (effectiveUser(st) !== 'root' && effectiveUser(st) !== ownerOf(node)) {
          err += "chmod: modification des permissions de '" + shownPath(arg, w.path, paths[t]) + "': " + NOT_PERMITTED + '\n';
          code = 1;
          continue;
        }
        var next = applyMode(spec, permDigits(node));
        node.mode = String(next.digits[0]) + String(next.digits[1]) + String(next.digits[2]);
      }
    }
    return res('', err, code);
  };

  /** Propriétaire et groupe voulus pour « chown spec » (utilisateur, utilisateur:groupe, utilisateur: ou :groupe) ; { owner?, group? } ou { error, unsupported }. */
  function ownerSpec(st, spec) {
    var acc = accountsOf(st);
    var at = spec.indexOf(':');
    var user = at === -1 ? spec : spec.slice(0, at);
    var group = at === -1 ? '' : spec.slice(at + 1);
    var out = {};
    if (/^[0-9]+$/.test(user) || /^[0-9]+$/.test(group)) return { unsupported: 'les identifiants numériques ne sont pas pris en charge' };
    if (user !== '') {
      if (!acc || userIndex(acc, user) === -1) return { error: 'utilisateur incorrect : « ' + spec + ' »' };
      out.owner = user;
      if (at !== -1 && group === '') {
        var gi = groupIndexById(acc, acc.pw[userIndex(acc, user)][3]);
        if (gi === -1) return { error: 'groupe incorrect : « ' + spec + ' »' };
        out.group = acc.gr[gi][0];
      }
    }
    if (group !== '') {
      if (!acc || groupIndex(acc, group) === -1) return { error: 'groupe incorrect : « ' + spec + ' »' };
      out.group = group;
    }
    if (out.owner === undefined && out.group === undefined) return { error: 'utilisateur incorrect : « ' + spec + ' »' };
    return out;
  }

  function groupSpec(st, spec) {
    var acc = accountsOf(st);
    if (/^[0-9]+$/.test(spec)) return { unsupported: 'les identifiants numériques ne sont pas pris en charge' };
    return !acc || groupIndex(acc, spec) === -1 ? { error: 'groupe incorrect : « ' + spec + ' »' } : { group: spec };
  }

  /** chown et chgrp : même moteur ; « only » = 'group' pour chgrp. */
  function changeOwner(st, cmd, args, only) {
    var guard = needsRights(cmd, st);
    if (guard) return guard;
    var p = parseFlags(cmd, args, ['-R']);
    if (p.error) return p.error;
    if (p.operands.length === 0) return res('', cmd + ': opérande manquant\n' + helpLine(cmd), 1);
    if (p.operands.length === 1) return res('', cmd + ': opérande manquant après « ' + p.operands[0] + ' »\n' + helpLine(cmd), 1);
    var want = only === 'group' ? groupSpec(st, p.operands[0]) : ownerSpec(st, p.operands[0]);
    if (want.unsupported) return res('', cmd + ': Terminal simulé : ' + want.unsupported + '\n', 2);
    if (want.error) return res('', cmd + ': ' + want.error + '\n', 1);
    var recursive = Boolean(p.flags['-R']);
    var user = effectiveUser(st);
    var what = only === 'group' ? 'du groupe' : 'du propriétaire';
    var err = '';
    var code = 0;
    for (var i = 1; i < p.operands.length; i++) {
      var arg = p.operands[i];
      if (pathBlocked(st, arg) !== null) { err += cmd + ": impossible d'accéder à '" + arg + "': " + NO_PERM + '\n'; code = 1; continue; }
      var w = arg === '' ? null : walk(st.fs, absOf(st, arg), true);
      if (!w || w.loop) { err += cmd + ": impossible d'accéder à '" + arg + "': " + reasonOf(w) + '\n'; code = 1; continue; }
      if (blockedBy(st, w.path) !== null) { err += cmd + ": impossible d'accéder à '" + arg + "': " + NO_PERM + '\n'; code = 1; continue; }
      var collected = collectTargets(st, w, recursive);
      for (var d = 0; d < collected.denied.length; d++) {
        err += cmd + ": impossible de lire le répertoire '" + shownPath(arg, w.path, collected.denied[d]) + "': " + NO_PERM + '\n';
        code = 1;
      }
      var paths = collected.paths;
      for (var t = 0; t < paths.length; t++) {
        var node = st.fs[paths[t]];
        var curOwner = ownerOf(node);
        var curGroup = groupOfNode(node);
        var newOwner = want.owner === undefined ? curOwner : want.owner;
        var newGroup = want.group === undefined ? curGroup : want.group;
        // Hors root : propriétaire du fichier seulement, sans changer de propriétaire, et tout changement de groupe vise un groupe dont on est membre.
        var groupOk = newGroup === curGroup || groupNamesOf(st, user).indexOf(newGroup) !== -1;
        var ok = user === 'root' || (user === curOwner && newOwner === curOwner && groupOk);
        if (!ok) {
          err += cmd + ': modification ' + what + " de '" + shownPath(arg, w.path, paths[t]) + "': " + NOT_PERMITTED + '\n';
          code = 1;
          continue;
        }
        node.owner = newOwner;
        node.group = newGroup;
      }
    }
    return res('', err, code);
  }

  HANDLERS.chown = function (st, args) { return changeOwner(st, 'chown', args, 'both'); };
  HANDLERS.chgrp = function (st, args) { return changeOwner(st, 'chgrp', args, 'group'); };

  /* ---------- scripts ---------- */

  var MAX_SCRIPT_DEPTH = 3;
  var BASH_SHEBANGS = ['#!/bin/bash', '#!/usr/bin/env bash', '#!/bin/sh'];

  /** Exécute le contenu d'un script déjà autorisé : un sous-shell (le dossier courant est rétabli), ligne par ligne, avec le simulateur lui-même. */
  function runScriptNode(st, shown, node) {
    var lines = node.content.replace(/\r\n?/g, '\n').split('\n');
    if (lines.length && lines[lines.length - 1] === '') lines.pop();
    if (lines.length && lines[0].slice(0, 2) === '#!' && BASH_SHEBANGS.indexOf(lines[0].trim()) === -1) {
      st.err += 'bash: ' + shown + ': Terminal simulé : interpréteur « ' + lines[0].slice(2).trim() + ' » non pris en charge (bash seulement)\n';
      return 126;
    }
    if (st.depth >= MAX_SCRIPT_DEPTH) {
      st.err += 'bash: ' + shown + ': Terminal simulé : scripts imbriqués sur plus de ' + MAX_SCRIPT_DEPTH + ' niveaux non pris en charge\n';
      return 126;
    }
    var cwd = st.cwd;
    var last = 0;
    st.depth++;
    try {
      for (var i = 0; i < lines.length && !st.stop; i++) {
        if (!lines[i].trim() || /^\s*#/.test(lines[i])) continue;
        st.lastExit = 0;
        runLine(st, lines[i]);
        last = st.lastExit;
      }
    } finally {
      st.depth--;
      if (st.fs[cwd]) st.cwd = cwd;
    }
    return last;
  }

  /** « ./script », « chemin/script » : exécute un fichier de la machine, qui doit être exécutable (x) et lisible (r). */
  function execFile(st, words) {
    var arg = words[0];
    if (words.length > 1) {
      st.err += 'bash: ' + arg + ' : Terminal simulé : les arguments d\'un script ne sont pas pris en charge\n';
      return 126;
    }
    if (pathBlocked(st, arg) !== null) { st.err += 'bash: ' + arg + ': ' + NO_PERM + '\n'; return 126; }
    var w = walk(st.fs, resolvePath(st.cwd, arg), true);
    if (!w || w.loop) { st.err += 'bash: ' + arg + ': ' + reasonOf(w) + '\n'; return 127; }
    if (blockedBy(st, w.path) !== null) { st.err += 'bash: ' + arg + ': ' + NO_PERM + '\n'; return 126; }
    if (w.node.type === 'dir') { st.err += 'bash: ' + arg + ' : est un dossier\n'; return 126; }
    if (!allowed(st, w.path, 'x') || !allowed(st, w.path, 'r')) { st.err += 'bash: ' + arg + ': ' + NO_PERM + '\n'; return 126; }
    return runScriptNode(st, arg, w.node);
  }

  /** « bash fichier » : lit le fichier comme du texte ; le droit x n'est pas nécessaire, le droit r l'est. */
  HANDLERS.bash = function (st, args) {
    var guard = needsRights('bash', st);
    if (guard) return guard;
    if (args.length && args[0].charAt(0) === '-') return res('', 'bash: option non prise en charge dans ce cours : ' + args[0] + '\n', 2);
    if (args.length === 0) return res('', 'bash: Terminal simulé : indiquez un fichier script (un shell interactif n\'est pas simulé)\n', 2);
    if (args.length > 1) return res('', 'bash: Terminal simulé : les arguments d\'un script ne sont pas pris en charge\n', 2);
    var arg = args[0];
    if (pathBlocked(st, arg) !== null) return res('', 'bash: ' + arg + ': ' + NO_PERM + '\n', 126);
    var w = arg === '' ? null : walk(st.fs, absOf(st, arg), true);
    if (!w || w.loop) return res('', 'bash: ' + arg + ': ' + reasonOf(w) + '\n', 127);
    if (blockedBy(st, w.path) !== null) return res('', 'bash: ' + arg + ': ' + NO_PERM + '\n', 126);
    if (w.node.type === 'dir') return res('', 'bash: ' + arg + ' : est un dossier\n', 126);
    if (!allowed(st, w.path, 'r')) return res('', 'bash: ' + arg + ': ' + NO_PERM + '\n', 126);
    var keepOut = st.out;
    var keepErr = st.err;
    st.out = '';
    st.err = '';
    var code = runScriptNode(st, arg, w.node);
    var r = res(st.out, st.err, code);
    st.out = keepOut;
    st.err = keepErr;
    return r;
  };

  /* ------------------------------------------------------------------ */
  /* Exécution                                                           */
  /* ------------------------------------------------------------------ */

  /** Écrit la sortie d'une commande dans le fichier d'une redirection ( > écrase, >> ajoute). Renvoie un message d'erreur ou ''. */
  function writeRedirect(st, path, op, text) {
    var node = st.fs[path];
    if (!node || node.type !== 'file') return ''; // fichier délié/déplacé pendant la commande (ex. rm f > f) : sortie perdue sans crash
    var content = op === '>>' ? node.content + text : text;
    if (content.length > MAX_FILE_CHARS) return 'Fichier trop grand pour le terminal simulé (limite de ' + MAX_FILE_CHARS + ' caractères)';
    node.content = content;
    return '';
  }

  function dispatch(st, seg) {
    var words = seg.words;
    var name = words[0];
    // Droits d'accès (Ch.6) : un mot qui contient « / » désigne un fichier de la machine à exécuter (./script), si « exec » est autorisé.
    if (st.permissions && name.indexOf('/') !== -1) {
      if (st.allow.exec !== true) {
        st.err += 'Terminal simulé : l\'exécution d\'un script (' + name + ') n\'est pas disponible dans ce simulateur ou pas encore étudiée dans ce cours.\n';
        return 127;
      }
      if (seg.redirect) {
        st.err += 'Terminal simulé : la redirection de la sortie d\'un script n\'est pas prise en charge\n';
        return 2;
      }
      return execFile(st, words);
    }
    if (st.allow[name] !== true || HANDLERS[name] === undefined) {
      if (REAL_COMMANDS[name] === true) {
        st.err += 'Terminal simulé : « ' + name + ' » est une vraie commande Linux, mais elle n\'est pas disponible dans ce simulateur ' +
          'ou pas encore étudiée dans ce cours.\n';
      } else {
        st.err += 'bash: ' + name + ' : commande introuvable\n' + HELP_LINE + '\n';
      }
      return 127;
    }
    if (!seg.redirect) {
      var r0 = HANDLERS[name](st, words.slice(1));
      st.out += r0.out;
      st.err += r0.err;
      return r0.code;
    }
    // Redirection : bash ouvre (crée ou vide) le fichier AVANT de lancer la commande ; la sortie standard y est écrite, l'erreur reste affichée.
    var target = seg.redirect.target;
    var t;
    if (pathBlocked(st, target) !== null) {
      t = { err: NO_PERM };
    } else {
      t = target === '' ? { err: NO_ENT } : createTarget(st, resolvePath(st.cwd, target));
      if (!t.err && st.permissions && (t.node ? !allowed(st, t.path, 'w') : !dirWritable(st, dirnameOf(t.path)))) t = { err: NO_PERM };
      if (!t.err && t.node && t.node.type === 'dir') t = { err: 'est un dossier' };
    }
    if (t.err) {
      st.err += 'bash: ' + target + ': ' + t.err + '\n';
      return 1;
    }
    if (!t.node && !addNode(st, t.path, newFile(''))) {
      st.err += FULL;
      return 1;
    }
    if (seg.redirect.op === '>') st.fs[t.path].content = '';
    var prevRedirect = st.redirectPath;
    st.redirectPath = t.path;
    var r;
    try {
      r = HANDLERS[name](st, words.slice(1));
    } finally {
      st.redirectPath = prevRedirect;
    }
    st.err += r.err;
    var problem = writeRedirect(st, t.path, seg.redirect.op, r.out);
    if (problem) {
      st.err += 'bash: ' + target + ': ' + problem + '\n';
      return 1;
    }
    return r.code;
  }

  function runLine(st, line) {
    var parsed = parseLine(line, st.tilde === true ? st.home : null, st.redirect === true);
    if (parsed.error !== undefined) {
      st.err += parsed.message ? parsed.message + '\n' : 'bash: syntaxe non prise en charge dans ce cours : ' + parsed.error + '\n';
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
      st.lastExit = dispatch(st, s);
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
    if (!/^[a-z_][a-z0-9_-]{0,31}$/.test(user)) return { error: 'nom d\u2019utilisateur de la machine invalide' };
    if (!/^[a-z0-9][a-z0-9.-]{0,62}$/.test(host)) return { error: 'nom de la machine invalide' };
    var home = '/home/' + user;
    var kernel = typeof o.kernel === 'string' ? o.kernel : PILOT_KERNEL;
    var fsSource = o.fs && typeof o.fs === 'object' ? o.fs : defaultFsSource(home);
    if (Object.keys(fsSource).length > MAX_FS_ENTRIES) return { error: 'machine trop grande (plus de ' + MAX_FS_ENTRIES + ' entrées)' };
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
      tilde: o.tilde === true,
      redirect: o.redirect === true,
      permissions: o.permissions === true,
      sudoers: Array.isArray(o.sudoers) ? o.sudoers.filter(function (n) { return typeof n === 'string'; }) : null,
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
      tilde: opts.tilde,
      redirect: opts.redirect,
      permissions: opts.permissions,
      depth: 0,
      redirectPath: null,
      sudoers: opts.sudoers,
      elevated: false,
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

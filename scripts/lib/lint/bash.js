'use strict';

/**
 * Extracteur Bash du linter « le cours dicte l'exercice » (W0.5).
 * Porté de STEP2_PLAN/_work/lint_proto.js (commandsOf, featuresOf, stripComments, FEATURES).
 * Lecture seule : le code de l'élève n'est jamais exécuté, tout est analysé par motifs.
 *
 * Éléments produits : { kind: 'command' | 'option' | 'construct', item, cmd?, flag? }
 *  - command   : nom de commande (« printf »)
 *  - option    : « <cmd> <flag> » (« ls -l »), cmd et flag fournis pour l'expansion des groupes (« -la »)
 *  - construct : « feature:<id> » (« feature:declare-A », « feature:for-in »…)
 */

// Vocabulaire fermé de commandes reconnues (prototype). Sert aux spans de code et à la prose.
const KNOWN_COMMANDS = new Set((
  'ls cd pwd cat echo mkdir rmdir rm cp mv touch ln find grep sed awk cut sort uniq wc head tail tr tee ' +
  'chmod chown chgrp umask useradd userdel usermod groupadd groupdel passwd su sudo id whoami who date df du mount umount man ' +
  'which whereis type file stat basename dirname printf read declare local export unset test shift set eval source alias env ' +
  'expr bc seq xargs less more diff tar gzip ps kill uname hostname tree getent newgrp gpasswd chage locate updatedb nano vi vim ' +
  'info help apropos whatis readlink realpath mktemp ls fdisk lsblk mkfs fsck free uptime history clear sleep'
).split(/\s+/));

// Mots français ambigus : jamais lus en prose (seulement dans les spans <code> / backticks).
const PROSE_AMBIGUOUS = new Set((
  'echo read test type file set date id man info help sort cut head tail more less free which source alias ' +
  'history clear sleep local export env who su tee du'
).split(/\s+/));

// Mots réservés du shell : ignorés comme commandes.
const SHELL_WORDS = new Set(['if', 'then', 'else', 'elif', 'fi', 'for', 'while', 'until', 'do', 'done', 'case', 'esac',
  'in', 'function', 'select', '{', '}', '!', '[[', ']]', '((', ')']);

// Constructions : id (renommé, ASCII) -> motif appliqué au code (chaînes neutralisées).
const FEATURES = [
  ['redirect', /(^|[^<>-])>{1,2}\s*[^\s&]/],
  ['if', /\bif\b/],
  ['while', /\bwhile\b/],
  ['case', /\bcase\b/],
  ['for-arith', /\bfor\s*\(\(/],
  ['for-in', /\bfor\s+\w+\s+in\b/],
  ['test-bracket', /(^|[\s;{(])\[\s/],
  ['arith', /\$?\(\(/],
  ['array', /\b[A-Za-z_]\w*\+?=\(/],
  ['substring', /\$\{[A-Za-z_]\w*:[^}]*:[^}]*\}/],
  ['length', /\$\{#[A-Za-z_@*]/],
  ['pipe', /[^|]\|[^|]/],
  ['function', /\b[A-Za-z_]\w*\s*\(\)\s*\{|\bfunction\s+\w+/],
  ['declare-A', /\bdeclare\s+-A\b/],
  ['IFS', /\bIFS=/],
  ['here-string', /<<</],
  ['pattern-removal', /\$\{[A-Za-z_]\w*(##|%%|#|%)[^}]*\}/],
  ['indices', /\$\{![A-Za-z_]/],
  ['dbl-bracket', /\[\[/],
  ['break-continue', /\b(break|continue)\b/]
];

const FLAG_RE = /^-[A-Za-z][A-Za-z0-9]*$/;
// Commandes dont les drapeaux ne sont pas des options de commande (opérateurs de test, déclarations).
const NO_OPTION_CMDS = new Set(['declare', 'test']);

/** Retire les commentaires `# ...` (hors chaînes, hors `${#`). */
function stripComments(text) {
  return String(text).split('\n').map((l) => {
    let out = '';
    let q = null;
    for (let i = 0; i < l.length; i++) {
      const c = l[i];
      if (q) {
        out += c;
        if (c === q && l[i - 1] !== '\\') q = null;
        continue;
      }
      if (c === '"' || c === "'") { q = c; out += c; continue; }
      if (c === '#' && (i === 0 || /\s/.test(l[i - 1])) && l[i + 1] !== '{') break;
      out += c;
    }
    return out;
  }).join('\n');
}

const EXPANSION_RE = /\$\{[^}]*\}|\$\(\([^)]*\)\)|\$[A-Za-z_]\w*/g;

/** Neutralise les chaînes : « ... » devient "S" (en gardant les expansions), '...' devient 'S'. */
function neutralizeLine(line) {
  return line
    .replace(/"((?:[^"\\]|\\.)*)"/g, (_m, inner) => ' "S" ' + (inner.match(EXPANSION_RE) || []).join(' ') + ' ')
    .replace(/'[^']*'/g, " 'S' ");
}

/** Constructions détectées sur le code (chaînes neutralisées). */
function featuresOf(code) {
  const text = stripComments(String(code || '')).split('\n').map(neutralizeLine).join('\n');
  return FEATURES.filter(([, re]) => re.test(text)).map(([id]) => ({ kind: 'construct', item: 'feature:' + id }));
}

/**
 * Code exécutable (solution, starter) : premier mot de chaque commande simple
 * (après |, ;, &&, ||, $(...)), options « -x » des arguments, constructions.
 */
function extractBashCode(code) {
  const text = stripComments(String(code || ''));
  const userFuncs = new Set([
    ...[...text.matchAll(/\b([A-Za-z_]\w*)\s*\(\)\s*\{/g)].map((m) => m[1]),
    ...[...text.matchAll(/\bfunction\s+([A-Za-z_]\w*)/g)].map((m) => m[1])
  ]);
  // Substitutions $(...) traitées comme commandes supplémentaires (hors arithmétique $((...))).
  const subs = [...text.matchAll(/\$\(([^()]*)\)/g)].filter((m) => !/^\(/.test(m[1])).map((m) => m[1]);
  const body = text.replace(/\$\(([^()]*)\)/g, ' ');
  const lines = body.split('\n').concat(subs);
  const out = [];
  for (const raw of lines) {
    const line = neutralizeLine(raw);
    for (let seg of line.split(/\|\||&&|\||;;|;|\(\(.*?\)\)/)) {
      seg = seg.trim().replace(/^[^\s()]+\)\s*/, ''); // motif de case « pat) »
      let words = seg.split(/\s+/).filter(Boolean);
      while (words.length && !['for', 'case', 'select'].includes(words[0]) &&
        (SHELL_WORDS.has(words[0]) || /^[A-Za-z_]\w*(\[[^\]]*\])?\+?=/.test(words[0]) || /^[0-9]*[<>]/.test(words[0]))) {
        if (/^[A-Za-z_]\w*\+?=/.test(words[0]) && words.length === 1) { words = []; break; }
        words.shift();
      }
      if (!words.length || ['for', 'case', 'select'].includes(words[0])) continue;
      // « sudo commande options » : sudo est une commande à part entière, et la commande qu'il lance est analysée à son tour
      // (sans cela, « sudo useradd -m x » donnerait l'option « sudo -m » et ignorerait useradd).
      // Les options de sudo (-u, -E…), les affectations NOM=valeur, « -- » et un sudo imbriqué sont consommés un à un : chacune de ces
      // formes est enregistrée (option « sudo -u » hors registre = violation), et la commande qui suit reste analysée.
      while (words[0] === 'sudo') {
        out.push({ kind: 'command', item: 'sudo' });
        words = words.slice(1);
        while (words.length && (/^-/.test(words[0]) || /^[A-Za-z_]\w*=/.test(words[0]))) {
          const w = words.shift();
          if (w === '--') break;
          if (/^-/.test(w)) out.push({ kind: 'option', item: 'sudo ' + w, cmd: 'sudo', flag: w });
        }
      }
      if (!words.length) continue;
      const cmd = words[0];
      if (cmd === '[' || cmd === '[[' || SHELL_WORDS.has(cmd) || userFuncs.has(cmd)) continue;
      if (!/^[A-Za-z_][\w.-]*$/.test(cmd)) continue;
      out.push({ kind: 'command', item: cmd });
      if (NO_OPTION_CMDS.has(cmd)) continue;
      for (const w of words.slice(1)) {
        if (FLAG_RE.test(w)) out.push({ kind: 'option', item: cmd + ' ' + w, cmd, flag: w });
      }
    }
  }
  return [...out, ...featuresOf(text)];
}

/** Span de code cité dans la consigne (<code>, backticks) : tout mot du vocabulaire fermé, où qu'il soit. */
function extractBashSpan(text) {
  const str = String(text || '');
  const words = str.split(/[\s|;&()]+/).filter(Boolean);
  const out = [];
  words.forEach((w, i) => {
    if (!KNOWN_COMMANDS.has(w)) return;
    out.push({ kind: 'command', item: w });
    if (NO_OPTION_CMDS.has(w)) return;
    const next = words[i + 1];
    if (next && FLAG_RE.test(next)) out.push({ kind: 'option', item: w + ' ' + next, cmd: w, flag: next });
  });
  return [...out, ...featuresOf(str)];
}

/**
 * Prose de consigne (texte brut) : vocabulaire fermé sans les mots français ambigus.
 * Seuls les mots exacts comptent (sensible à la casse) ; un drapeau « -x » qui suit forme une option.
 */
const PKG_CONTEXT = new Set(['paquet', 'paquets', 'package', 'install', 'installe', 'installer', 'update', 'upgrade', 'full-upgrade']);

function extractBashProse(text) {
  const out = [];
  // Découpage par proposition/ponctuation : PKG_CONTEXT ne s'applique qu'à un mot directement contigu
  // sans ponctuation intermédiaire (« apt full-upgrade tree » OK ; « les paquets. chmod 755 » détecte chmod).
  for (const clause of String(text || '').split(/[,;:.!?()«»"'’`\n]+/)) {
    const words = clause.split(/\s+/).filter(Boolean);
    words.forEach((w, i) => {
      if (!KNOWN_COMMANDS.has(w) || PROSE_AMBIGUOUS.has(w)) return;
      const prev = i > 0 ? words[i - 1].toLowerCase() : '';
      if (PKG_CONTEXT.has(prev)) return;
      out.push({ kind: 'command', item: w });
      const next = words[i + 1];
      if (next && FLAG_RE.test(next)) out.push({ kind: 'option', item: w + ' ' + next, cmd: w, flag: next });
    });
  }
  return out;
}

module.exports = {
  KNOWN_COMMANDS,
  PROSE_AMBIGUOUS,
  FEATURE_IDS: FEATURES.map(([id]) => id),
  stripComments,
  neutralizeLine,
  featuresOf,
  extractBashCode,
  extractBashSpan,
  extractBashProse
};

#!/usr/bin/env node
/**
 * PROTOTYPE JETABLE (lecture seule) : linter « le cours dicte l'exercice », b1-linux uniquement.
 * Extrait les commandes/constructions Bash de la solution de chaque exercice et les compare au
 * vocabulaire de code des sections de leçon des chapitres <= chapitre de l'exercice.
 * Usage : node STEP2_PLAN/_work/lint_proto.js [--vocab] [--json]
 */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const chapters = [
  ...require(path.join(ROOT, 'server/content/b1-linux/chapitres-1-3.js')),
  ...require(path.join(ROOT, 'server/content/b1-linux/chapitres-4-6.js'))
];
const exercises = require(path.join(ROOT, 'server/exercises/b1-linux.js'));

const decode = s => String(s)
  .replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#10;/g, '\n')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

// Dictionnaire de commandes connues (sert UNIQUEMENT aux mentions en prose du cours).
const KNOWN = new Set(('ls cd pwd cat echo mkdir rmdir rm cp mv touch ln find grep sed awk cut sort uniq wc head tail tr tee ' +
  'chmod chown chgrp umask useradd userdel usermod groupadd groupdel passwd su sudo id whoami who date df du mount umount man ' +
  'which whereis type file stat basename dirname printf read declare local export unset test shift set eval source alias env ' +
  'expr bc seq xargs less more diff tar gzip ps kill uname hostname tree getent newgrp gpasswd chage locate updatedb nano vi vim ' +
  'info help apropos whatis readlink realpath mktemp ls fdisk lsblk mkfs fsck free uptime history clear sleep').split(/\s+/));

// Constructions : id -> regex (appliquée au code, entités décodées).
const FEATURES = {
  'declare -A (tableau associatif)': /\bdeclare\s+-A\b/,
  'IFS=':                             /\bIFS=/,
  'here-string <<<':                  /<<</,
  '${v:o:l} sous-chaine':             /\$\{[A-Za-z_]\w*:[^}]*:[^}]*\}/,
  '${v##/%%/#/%} motif':              /\$\{[A-Za-z_]\w*(##|%%|#|%)[^}]*\}/,
  '${#v} longueur':                   /\$\{#[A-Za-z_@*]/,
  '${!t[@]} cles':                    /\$\{![A-Za-z_]/,
  'tableau indexe t=( ) / t+=( )':    /\b[A-Za-z_]\w*\+?=\(/,
  '[[ ]]':                            /\[\[/,
  '((..)) / $((..)) arithmetique':    /\$?\(\(/,
  'for ((;;))':                       /\bfor\s*\(\(/,
  'for x in':                         /\bfor\s+\w+\s+in\b/,
  'while':                            /\bwhile\b/,
  'case':                             /\bcase\b/,
  'if':                               /\bif\b/,
  'break/continue':                   /\b(break|continue)\b/,
  'fonction f() { }':                 /\b[A-Za-z_]\w*\s*\(\)\s*\{|\bfunction\s+\w+/,
  'pipe |':                           /[^|]\|[^|]/,
  'redirection > >>':                 /(^|[^<>-])>{1,2}\s*[^\s&]/,
  'test [ ]':                         /(^|[\s;{(])\[\s/
};

const KEYWORDS = new Set(['if', 'then', 'else', 'elif', 'fi', 'for', 'while', 'until', 'do', 'done', 'case', 'esac', 'in', 'function', 'select', '{', '}', '!', '[[', ']]', '((', ')']);

function stripComments(text) {
  return text.split('\n').map(l => {
    let out = '', q = null;
    for (let i = 0; i < l.length; i++) {
      const c = l[i];
      if (q) { out += c; if (c === q && l[i - 1] !== '\\') q = null; continue; }
      if (c === '"' || c === "'") { q = c; out += c; continue; }
      if (c === '#' && (i === 0 || /\s/.test(l[i - 1])) && l[i + 1] !== '{') break;
      out += c;
    }
    return out;
  }).join('\n');
}

/** Premier mot de chaque commande simple (positions de commande) + options immédiates. */
function commandsOf(code) {
  const text = stripComments(code);
  const userFuncs = new Set([...text.matchAll(/\b([A-Za-z_]\w*)\s*\(\)\s*\{/g)].map(m => m[1]));
  // expansions $(...) -> contenu traité comme commandes supplémentaires
  const subs = [...text.matchAll(/\$\(([^()]*)\)/g)].filter(m => !/^\(/.test(m[1])).map(m => m[1]);
  const body = text.replace(/\$\(([^()]*)\)/g, ' ');
  const lines = body.split('\n').concat(subs);
  const found = [];
  for (let line of lines) {
    // retire contenus de chaînes pour ne pas couper sur | ; dedans
    line = line.replace(/"(?:[^"\\]|\\.)*"/g, '"S"').replace(/'[^']*'/g, "'S'");
    for (let seg of line.split(/\|\||&&|\||;;|;|\(\(.*?\)\)/)) {
      seg = seg.trim();
      // motif de case : "pat)" au début
      seg = seg.replace(/^[^\s()]+\)\s*/, '');
      let words = seg.split(/\s+/).filter(Boolean);
      // saute les mots-clés d'ouverture et les affectations
      while (words.length && !['for', 'case', 'select'].includes(words[0]) && (KEYWORDS.has(words[0]) || /^[A-Za-z_]\w*(\[[^\]]*\])?\+?=/.test(words[0]) || /^[0-9]*[<>]/.test(words[0]))) {
        if (/^[A-Za-z_]\w*\+?=/.test(words[0]) && words.length === 1) { words = []; break; }
        words.shift();
      }
      if (!words.length) continue;
      if (['for', 'case', 'select'].includes(words[0])) continue;
      const cmd = words[0];
      if (!/^[A-Za-z_][\w.-]*$/.test(cmd) && cmd !== '[' && cmd !== 'test') continue;
      if (userFuncs.has(cmd)) continue;
      if (KEYWORDS.has(cmd)) continue;
      const flags = words.slice(1).filter(w => /^-[A-Za-z]+$/.test(w));
      found.push({ cmd: cmd === '[' ? 'test/[ ]' : cmd, flags });
    }
  }
  return found;
}

function featuresOf(code) {
  const text = stripComments(code);
  return Object.keys(FEATURES).filter(k => FEATURES[k].test(text));
}

// ---- Vocabulaire de leçon par chapitre (sections uniquement) ----
const lesson = {};
for (const ch of chapters) {
  const codeStrings = [];
  let prose = '';
  for (const s of ch.sections) {
    const html = s.html || '';
    prose += ' ' + (s.title || '') + ' ' + decode(html.replace(/<pre><code>[\s\S]*?<\/code><\/pre>/g, ' '));
    for (const m of html.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)) codeStrings.push(decode(m[1]));
    for (const m of html.matchAll(/<code>([\s\S]*?)<\/code>/g)) codeStrings.push(decode(m[1]));
  }
  const cmds = new Set(), pairs = new Set(), feats = new Set(), proseCmds = new Set();
  for (const cs of codeStrings) {
    // chaque ligne de bloc : positions de commande + mots connus
    for (const c of commandsOf(cs)) { cmds.add(c.cmd); c.flags.forEach(f => pairs.add(c.cmd + ' ' + f)); }
    const toks = cs.split(/[^\w$@{}#%:!*?./=<>|&()\[\]-]+/);
    for (const t of toks) if (KNOWN.has(t)) cmds.add(t);
    // paires cmd+option vues dans une meme chaine de code (ex. « ls -l », « -l »)
    const words = cs.split(/\s+/);
    for (let i = 0; i < words.length; i++) if (KNOWN.has(words[i])) for (let j = i + 1; j < Math.min(words.length, i + 4); j++) if (/^-[A-Za-z]+$/.test(words[j])) pairs.add(words[i] + ' ' + words[j]);
    featuresOf(cs).forEach(f => feats.add(f));
  }
  for (const w of prose.toLowerCase().split(/[^a-z0-9_]+/)) if (KNOWN.has(w) && w.length > 2 && !['date', 'type', 'file', 'info', 'help', 'test', 'read', 'set', 'which', 'more', 'less', 'free', 'sort', 'cut', 'head', 'tail', 'tee', 'id', 'su', 'who', 'man', 'env', 'source', 'alias', 'history', 'clear', 'sleep', 'local', 'export', 'echo'].includes(w)) proseCmds.add(w);
  lesson[ch.n] = { cmds: [...cmds].sort(), pairs: [...pairs].sort(), feats: [...feats].sort(), proseCmds: [...proseCmds].sort() };
}

const cumul = n => {
  const c = new Set(), p = new Set(), f = new Set(), pr = new Set();
  for (let k = 1; k <= n; k++) { lesson[k].cmds.forEach(x => c.add(x)); lesson[k].pairs.forEach(x => p.add(x)); lesson[k].feats.forEach(x => f.add(x)); lesson[k].proseCmds.forEach(x => pr.add(x)); }
  return { c, p, f, pr };
};
const firstChapter = (kind, name) => { for (let k = 1; k <= 6; k++) { if (lesson[k][kind].includes(name)) return k; } return null; };

if (process.argv.includes('--vocab')) {
  for (let k = 1; k <= 6; k++) console.log('CH' + k, JSON.stringify(lesson[k]));
  process.exit(0);
}

// ---- Analyse des exercices ----
const report = [];
for (const ex of exercises) {
  const sol = ex.solution;
  const cum = cumul(ex.chapter);
  const used = commandsOf(sol), feats = featuresOf(sol);
  const issues = [];
  const seen = new Set();
  for (const u of used) {
    if (!seen.has(u.cmd)) {
      seen.add(u.cmd);
      if (!cum.c.has(u.cmd) && !cum.pr.has(u.cmd)) {
        // tout est-il vu plus tard ?
        issues.push({ kind: 'commande', item: u.cmd, taughtAt: firstChapter('cmds', u.cmd) || firstChapter('proseCmds', u.cmd) });
      }
    }
    for (const f of u.flags) {
      if (u.cmd === 'declare') continue; // couvert par la construction « declare -A »
      const key = u.cmd + ' ' + f;
      if (!seen.has(key)) {
        seen.add(key);
        if (!cum.p.has(key)) issues.push({ kind: 'option', item: key, taughtAt: firstChapter('pairs', key) });
      }
    }
  }
  for (const f of feats) if (!cum.f.has(f)) issues.push({ kind: 'construction', item: f, taughtAt: firstChapter('feats', f) });
  report.push({ id: ex.id, chapter: ex.chapter, issues });
}

const flagged = report.filter(r => r.issues.length);
console.log('Exercices analysés : ' + report.length + ' ; signalés : ' + flagged.length);
console.log('');
for (const r of report) {
  console.log(`${r.id} (Ch.${r.chapter}) : ${r.issues.length ? r.issues.length + ' hors-cours' : 'OK'}`);
  for (const i of r.issues) console.log(`   - [${i.kind}] ${i.item}` + (i.taughtAt ? ` (vu au Ch.${i.taughtAt})` : ' (jamais vu dans les sections de leçon)'));
}

// ---- Balayage du TEXTE (consigne, objectif, indices, takeaway) : commandes citées en <code>/`...` ----
console.log('\n== Texte d\'exercice : commandes/options citées avant leur chapitre (brief, goal, hints, takeaway) ==');
let textFlag = 0;
const textHits = [];
for (const ex of exercises) {
  const cum = cumul(ex.chapter);
  const srcs = { brief: ex.brief, goal: ex.goal, takeaway: ex.takeaway, hints: (ex.hints || []).join('\n') };
  for (const [name, raw] of Object.entries(srcs)) {
    const spans = [];
    for (const m of String(raw || '').matchAll(/<code>([\s\S]*?)<\/code>/g)) spans.push(decode(m[1]));
    for (const m of String(raw || '').matchAll(/`([^`]+)`/g)) spans.push(m[1]);
    // le champ goal/takeaway est du texte brut : mots connus nus
    for (const w of decode(String(raw || '')).split(/[^A-Za-z0-9_-]+/)) if (KNOWN.has(w) && ['chmod','chown','chgrp','useradd','usermod','find','ln','ls','mount','df','umask','sudo','passwd'].includes(w)) spans.push(w);
    // paires « commande -option » en prose (ex. « format ls -l ») : faux positifs français évités par la liste fermée
    for (const m of decode(String(raw || '')).matchAll(/\b(ls|find|ln|chmod|chown|chgrp|useradd|usermod|df|du)\s+(-[A-Za-z]+)/g)) spans.push(m[1] + ' ' + m[2]);
    for (const cs of spans) {
      const words = cs.split(/\s+/);
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (!KNOWN.has(w) || ['echo','read','test','type','file','set','date','id','man','info','help','sort','cut','head','tail','more','less','free','which','source','alias','history','clear','sleep','local','export','env','who','su','tee'].includes(w)) continue;
        const flag = words[i + 1] && /^-[A-Za-z]+$/.test(words[i + 1]) ? words[i + 1] : null;
        const key = flag ? w + ' ' + flag : w;
        const taught = flag ? cum.p.has(key) || cum.pr.has(w) && false : (cum.c.has(w) || cum.pr.has(w));
        if (!taught) {
          const first = flag ? firstChapter('pairs', key) : (firstChapter('cmds', w) || firstChapter('proseCmds', w));
          textHits.push({ id: ex.id, chapter: ex.chapter, src: name, item: key, taughtAt: first });
        }
      }
    }
  }
}
const uniq = new Map(); for (const h of textHits) uniq.set(h.id + '|' + h.src + '|' + h.item, h);
for (const h of uniq.values()) console.log(`${h.id} (Ch.${h.chapter}) ${h.src}: ${h.item} ` + (h.taughtAt ? '(vu au Ch.' + h.taughtAt + ')' : '(jamais vu en code de leçon)'));
const textIds = new Set([...uniq.values()].map(h => h.id));
console.log('Exercices signalés via le texte : ' + textIds.size);
const union = new Set([...flagged.map(r => r.id), ...textIds]);
console.log('UNION solution + texte : ' + union.size + ' / ' + report.length);
for (const probe of ['chmod', 'ls -l', 'ln -s']) {
  const hs = [...uniq.values()].filter(h => h.item === probe);
  console.log('  ' + probe + ' (texte) : ' + (hs.length ? hs.map(h => h.id + '.' + h.src + (h.taughtAt ? '[Ch.' + h.taughtAt + ']' : '')).join(', ') : 'non signalé'));
}

// ---- Cas connus ----
console.log('\n== Cas connus ==');
const ch1 = report.filter(r => r.chapter === 1);
console.log('Ch.1 : ' + ch1.filter(r => r.issues.length).length + '/' + ch1.length + ' exercices Bash signalés (éléments Bash hors vocabulaire du Ch.1)');
const all = report.flatMap(r => r.issues.map(i => ({ ...i, id: r.id, chapter: r.chapter })));
for (const probe of ['declare -A (tableau associatif)', 'printf', 'chmod', 'ls -l', 'ln -s', 'ln', 'find', 'chown', 'useradd']) {
  const hits = all.filter(i => i.item === probe);
  console.log(`${probe} : ${hits.length ? hits.map(h => h.id + (h.taughtAt ? '(vu Ch.' + h.taughtAt + ')' : '(jamais vu)')).join(', ') : 'non signalé'}`);
}
if (process.argv.includes('--json')) console.log(JSON.stringify({ lesson, report }, null, 1));

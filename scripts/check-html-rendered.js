#!/usr/bin/env node
'use strict';

/**
 * Scanner des pages HTML générées des cours :
 * détecte toute fuite de rendu JS visible (`undefined`, `NaN`, `[object Object]`)
 * dans le texte visible (hors <script>, <style> et commentaires HTML).
 *
 * Tolère uniquement la liste fermée et justifiée des 8 mentions techniques
 * explicites (linker C, JS `undefined`, PostgreSQL `NaN`), bornée au fichier et
 * au nombre exact d'occurrences. `[object Object]` a 0 exception tolérée.
 *
 * Usage :
 *   node scripts/check-html-rendered.js
 */

const fs = require('node:fs');
const path = require('node:path');
const { COURSE_DIRS } = require('../server/courses');

const ROOT = path.resolve(__dirname, '..');

const ALLOWED_TECHNICAL_OCCURRENCES = {
  'assembleur/chapitres/chapitre4.html': {
    token: 'undefined',
    maxCount: 2,
    contextRe: /undefined reference/,
    reason: 'Message d’erreur légitime du linker C (« undefined reference to main »)'
  },
  'b1-prog-web/chapitres/chapitre6.html': {
    token: 'undefined',
    maxCount: 1,
    contextRe: /querySelector.{0,40}\bundefined\b/,
    reason: 'Option de QCM sur le retour de document.querySelector()'
  },
  'react/chapitres/cartes.html': {
    token: 'undefined',
    maxCount: 1,
    contextRe: /forEach\(\) ne renvoie rien \(undefined\)/,
    reason: 'Explication JS : Array.prototype.forEach() renvoie undefined'
  },
  'react/chapitres/chapitre5.html': {
    token: 'undefined',
    maxCount: 1,
    contextRe: /nettoyage ou undefined/,
    reason: 'Contrat React useEffect : fonction de nettoyage ou undefined'
  },
  'sql/chapitres/cartes.html': {
    token: 'NaN',
    maxCount: 1,
    contextRe: /\bNaN et Infinity\b/,
    reason: 'Type PostgreSQL NUMERIC : valeurs spéciales NaN et Infinity'
  },
  'sql/chapitres/chapitre1.html': {
    token: 'NaN',
    maxCount: 1,
    contextRe: /\bNaN et Infinity\b/,
    reason: 'Type PostgreSQL NUMERIC : valeurs spéciales NaN et Infinity'
  },
  'sql/chapitres/formules.html': {
    token: 'NaN',
    maxCount: 1,
    contextRe: /\bNaN et Infinity\b/,
    reason: 'Type PostgreSQL NUMERIC : valeurs spéciales NaN et Infinity'
  },
  'b3-sql/chapitres/chapitre5.html': {
    token: 'NaN',
    maxCount: 3,
    contextRe: /'NaN'::numeric/,
    reason: 'Requête PL/pgSQL vérifiant le rejet explicite de \'NaN\'::numeric'
  }
};

function stripToVisibleText(html) {
  return String(html || '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

function scanHtmlText(html, relPath = '') {
  const normRel = String(relPath).replace(/\\/g, '/');
  const visible = stripToVisibleText(html);
  const findings = [];

  for (const m of visible.matchAll(/\[object Object\]/g)) {
    const snippet = visible.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).trim();
    findings.push({ file: normRel, token: '[object Object]', snippet, reason: 'objet JS sérialisé par erreur' });
  }

  const rule = ALLOWED_TECHNICAL_OCCURRENCES[normRel] || null;
  const counts = { undefined: 0, NaN: 0 };

  for (const m of visible.matchAll(/\b(undefined|NaN)\b/g)) {
    const tok = m[1];
    counts[tok] = (counts[tok] || 0) + 1;
    const windowTxt = visible.slice(Math.max(0, m.index - 50), m.index + tok.length + 50);
    const snippet = visible.slice(Math.max(0, m.index - 40), m.index + tok.length + 40).trim();
    const allowedByRule =
      rule &&
      rule.token === tok &&
      rule.contextRe.test(windowTxt) &&
      counts[tok] <= rule.maxCount;
    if (!allowedByRule) {
      findings.push({
        file: normRel,
        token: tok,
        snippet,
        reason: rule && rule.token === tok && counts[tok] > rule.maxCount
          ? `dépasse le maximum autorisé (${rule.maxCount})`
          : 'occurrence non autorisée dans le rendu visible'
      });
    }
  }

  return findings;
}

function walkHtmlFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlFiles(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function scanAllCourseHtml(root = ROOT) {
  const files = [];
  for (const dir of COURSE_DIRS) {
    files.push(...walkHtmlFiles(path.join(root, dir)));
  }
  files.sort();
  const findings = [];
  for (const file of files) {
    const rel = path.relative(root, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf8');
    findings.push(...scanHtmlText(html, rel));
  }
  return { scanned: files.length, findings };
}

function main() {
  const { scanned, findings } = scanAllCourseHtml(ROOT);
  if (findings.length) {
    console.error(`[!!] check-html-rendered : ${findings.length} anomalie(s) sur ${scanned} page(s) HTML :`);
    for (const f of findings) {
      console.error(`  - ${f.file} [${f.token}] (${f.reason}) : ${f.snippet}`);
    }
    return 1;
  }
  console.log(`[ok] check-html-rendered : 0 fuite visible (undefined / NaN / [object Object]) sur ${scanned} page(s) HTML.`);
  return 0;
}

if (require.main === module) {
  process.exitCode = main();
}

module.exports = {
  ALLOWED_TECHNICAL_OCCURRENCES,
  stripToVisibleText,
  scanHtmlText,
  scanAllCourseHtml
};

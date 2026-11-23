#!/usr/bin/env node
'use strict';

/**
 * Contrôle anti-fuite pour les chapitres migrés (Vague 2).
 *
 * Vérifie, pour les exercices des chapitres migrés (par défaut b1-linux Ch.1-6
 * et b1-algo Ch.1-10, ou --course <id>), qu'aucun indice, énoncé (`goal`,
 * `brief`) ou exemple visible (`examples`) ne divulgue une valeur attendue
 * (ou une entrée exacte) d'un test caché.
 *
 * Usage :
 *   node scripts/check-test-leaks.js
 *   node scripts/check-test-leaks.js --course b1-python
 *   node scripts/check-test-leaks.js --all-warnings
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const { listExercises } = require('../server/exercises');

const DEFAULT_COURSES = ['b1-linux', 'b1-algo'];

function parseArgs(argv) {
  const courses = [];
  let verbose = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--course' && argv[i + 1]) {
      courses.push(argv[++i]);
    } else if (argv[i] === '--all-warnings' || argv[i] === '-v') {
      verbose = true;
    }
  }
  return { courses: courses.length ? courses : DEFAULT_COURSES, verbose };
}

function getMigratedChapters(course) {
  const notionsPath = path.join(ROOT, 'server', 'content', course, 'notions.json');
  if (!fs.existsSync(notionsPath)) return null;
  const data = JSON.parse(fs.readFileSync(notionsPath, 'utf8'));
  if (!data.migrated || typeof data.migrated !== 'object') return null;
  return new Set(
    Object.entries(data.migrated)
      .filter(([, v]) => v === true)
      .map(([k]) => Number(k))
  );
}

/**
 * Extrait le widget par cas d'un starter de grille (`language === 'analyse'`).
 * Chaque cas commence par `[Cas N ...]`.
 */
function parseGridWidgets(starter) {
  if (typeof starter !== 'string') return [];
  const blocks = starter.split(/\n(?=\[Cas\s+\d+)/);
  const widgets = [];
  for (const block of blocks) {
    if (!/^\[Cas\s+\d+/.test(block.trim())) continue;
    const m = block.match(/#\s*@widget:([a-z0-9_-]+)(?:\s+(\{.*\}))?/i);
    if (!m) {
      widgets.push({ kind: 'text', spec: null });
    } else {
      let spec = null;
      if (m[2]) {
        try { spec = JSON.parse(m[2]); } catch (_) { spec = null; }
      }
      widgets.push({ kind: m[1].toLowerCase(), spec });
    }
  }
  return widgets;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripHtml(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Découpe le champ `brief` en sections visibles (Contexte, Donnée, Attendu, Exemple, Réussite).
 */
function extractBriefSections(brief) {
  const raw = String(brief || '');
  const sections = [];
  const plain = stripHtml(raw);
  // Cherche des marqueurs courants de `exercise-contract.js`
  const re = /(Contexte|Donnée|Attendu|Exemple|Critère de réussite|Réussite)\s*[:.]\s*/gi;
  const hits = [...plain.matchAll(re)];
  if (!hits.length) {
    if (plain) sections.push({ name: 'brief', text: plain });
    return sections;
  }
  for (let i = 0; i < hits.length; i++) {
    const label = hits[i][1].toLowerCase();
    const start = hits[i].index + hits[i][0].length;
    const end = i + 1 < hits.length ? hits[i + 1].index : plain.length;
    sections.push({ name: `brief.${label}`, text: plain.slice(start, end).trim() });
  }
  return sections;
}

function findValueLeak(text, value, { strictShort = false } = {}) {
  if (!text || value === undefined || value === null) return null;
  const v = String(value).trim();
  if (!v) return null;

  if (v.includes('\n')) {
    if (text.includes(v)) return `sortie multiligne identique (${JSON.stringify(v.slice(0, 60))})`;
    return null;
  }

  const isShortOrSimpleNum = v.length <= 3 || /^-?\d+(\.\d+)?$/.test(v);
  if (isShortOrSimpleNum) {
    if (!strictShort) return null;
    const escaped = escapeRegExp(v);
    const introRe = new RegExp(
      `(?:\\b(?:est|vaut|donne|donnent|produit|affiche|affichent|renvoie|renvoient|retourne|retournent|réponse|résultat|sortie)\\s*(?::|=)?\\s*|[=→⇒]\\s*)["'\`«]?${escaped}["'\`»]?(?![\\w.])`,
      'i'
    );
    const m = text.match(introRe);
    if (m) return `valeur attendue « ${v} » révélée par « ${m[0].trim()} »`;
    return null;
  }

  const escaped = escapeRegExp(v);
  const re = new RegExp(`(?<![\\p{L}\\p{N}_/])${escaped}(?![\\p{L}\\p{N}_/])`, 'iu');
  if (re.test(text)) {
    return `valeur attendue « ${v} » présente verbatim`;
  }
  return null;
}

function normalizeStdin(s) {
  return String(s || '').replace(/\r\n/g, '\n').trim();
}

function checkExercise(ex) {
  const findings = [];
  const tests = Array.isArray(ex.tests) ? ex.tests : [];
  const hints = Array.isArray(ex.hints) ? ex.hints : [];
  const examples = Array.isArray(ex.examples) ? ex.examples : [];

  const isGrid = ex.language === 'analyse';
  const isShell = ex.language === 'shell-sim';
  const widgets = isGrid ? parseGridWidgets(ex.starter) : [];

  // 1. Exemples visibles ne doivent pas reprendre exactement le stdin d'un test caché
  if (!isGrid && !isShell) {
    const testStdins = new Set(
      tests
        .map((t) => normalizeStdin(t.stdin))
        .filter((s) => s.length > 0)
    );
    for (let i = 0; i < examples.length; i++) {
      const exStdin = normalizeStdin(examples[i].stdin);
      if (exStdin && testStdins.has(exStdin)) {
        findings.push({
          severity: 'HIGH',
          id: ex.id,
          field: `examples[${i}].stdin`,
          detail: `l'exemple visible utilise exactement le même stdin qu'un test caché (${JSON.stringify(exStdin)})`
        });
      }
    }
  }

  const hintFields = hints.map((h, i) => ({ name: `hints[${i}]`, text: stripHtml(h) }));
  const briefSections = extractBriefSections(ex.brief);
  const exampleFields = [
    ...briefSections.filter((s) => s.name === 'brief.exemple'),
    ...examples.flatMap((e, i) => {
      const out = [];
      if (e && e.expected) out.push({ name: `examples[${i}].expected`, text: String(e.expected) });
      if (e && e.note) out.push({ name: `examples[${i}].note`, text: String(e.note) });
      return out;
    })
  ];
  const successFields = briefSections.filter((s) => s.name.includes('réussite'));

  for (let ti = 0; ti < tests.length; ti++) {
    const t = tests[ti];
    const rawExp = t.expected;
    const testLabel = t.label || `test#${ti + 1}`;

    if (isGrid) {
      const w = widgets[ti];
      const isSelectIndex = w && w.kind === 'select' && w.spec && w.spec.value === 'index';
      const isAssoc = w && w.kind === 'assoc';

      if (isSelectIndex && Array.isArray(w.spec.options)) {
        const idx = Number(rawExp) - 1;
        const optText = w.spec.options[idx];
        if (optText && optText.length >= 6) {
          for (const f of [...hintFields, ...exampleFields, ...successFields]) {
            const hit = findValueLeak(f.text, optText, { strictShort: false });
            if (hit) {
              findings.push({
                severity: 'HIGH',
                id: ex.id,
                field: f.name,
                detail: `[${testLabel}] l'option gagnante du select (« ${optText} ») est reprise dans ${f.name}`
              });
            }
          }
        }
      } else if (!isAssoc && rawExp !== undefined && rawExp !== null && String(rawExp).trim() !== '') {
        const expStr = String(rawExp).trim();
        for (const f of [...hintFields, ...successFields]) {
          const hit = findValueLeak(f.text, expStr, { strictShort: true });
          if (hit) {
            findings.push({
              severity: 'HIGH',
              id: ex.id,
              field: f.name,
              detail: `[${testLabel}] ${hit}`
            });
          }
        }
        for (const f of exampleFields) {
          const hit = findValueLeak(f.text, expStr, { strictShort: false });
          if (hit) {
            findings.push({
              severity: 'WARN',
              id: ex.id,
              field: f.name,
              detail: `[${testLabel}] ${hit}`
            });
          }
        }
      }
      continue;
    }

    if (isShell) {
      const expStr = String(rawExp || '').trim();
      const solLines = String(ex.solution || '')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'));

      for (const f of hintFields) {
        for (const sol of solLines) {
          if (sol.length >= 8 && f.text.includes(sol)) {
            findings.push({
              severity: 'HIGH',
              id: ex.id,
              field: f.name,
              detail: `[${testLabel}] la commande solution complète « ${sol} » figure dans ${f.name}`
            });
          }
        }
        if (expStr && expStr.length >= 4) {
          const hit = findValueLeak(f.text, expStr, { strictShort: false });
          if (hit) {
            findings.push({
              severity: 'WARN',
              id: ex.id,
              field: f.name,
              detail: `[${testLabel}] ${hit}`
            });
          }
        }
      }
      // Vérifie aussi que `brief.exemple` ne divulgue pas la sortie exacte du test caché
      for (const f of [...exampleFields, ...successFields]) {
        if (expStr && expStr.length >= 6) {
          const hit = findValueLeak(f.text, expStr, { strictShort: false });
          if (hit) {
            findings.push({
              severity: 'HIGH',
              id: ex.id,
              field: f.name,
              detail: `[${testLabel}] ${hit}`
            });
          }
        }
      }
      continue;
    }

    // Exercices de code (python, algo, bash, ...)
    const expStr = String(rawExp || '').trim();
    if (!expStr) continue;
    for (const f of hintFields) {
      const hit = findValueLeak(f.text, expStr, { strictShort: true });
      if (hit) {
        findings.push({
          severity: 'WARN',
          id: ex.id,
          field: f.name,
          detail: `[${testLabel}] ${hit}`
        });
      }
    }
    for (const f of exampleFields) {
      if (expStr.includes('\n') || expStr.length >= 6) {
        const hit = findValueLeak(f.text, expStr, { strictShort: false });
        if (hit) {
          findings.push({
            severity: 'WARN',
            id: ex.id,
            field: f.name,
            detail: `[${testLabel}] ${hit}`
          });
        }
      }
    }
  }

  // Déduplique les constats identiques (ex: plusieurs tests shell-sim avec la même solution)
  const seen = new Set();
  return findings.filter((f) => {
    const key = `${f.severity}|${f.id}|${f.field}|${f.detail.replace(/^\[[^\]]+\]\s*/, '')}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function main() {
  const { courses, verbose } = parseArgs(process.argv.slice(2));
  let totalChecked = 0;
  const allHigh = [];
  const allWarn = [];

  const all = listExercises();
  for (const course of courses) {
    const migrated = getMigratedChapters(course);
    const exercises = all.filter((ex) => ex.course === course);
    const scoped = migrated
      ? exercises.filter((ex) => migrated.has(Number(ex.chapter)))
      : exercises;

    for (const ex of scoped) {
      totalChecked++;
      const findings = checkExercise(ex);
      for (const f of findings) {
        f.course = course;
        f.chapter = ex.chapter;
        if (f.severity === 'HIGH') allHigh.push(f);
        else allWarn.push(f);
      }
    }
  }

  console.log(`Contrôle anti-fuite : ${totalChecked} exercice(s) inspecté(s) (${courses.join(', ')})`);
  console.log(`  HIGH (bloquants) : ${allHigh.length}`);
  console.log(`  WARN (à vérifier) : ${allWarn.length}`);

  if (allHigh.length) {
    console.log('\n--- HIGH ---');
    for (const f of allHigh) {
      console.log(`  [HIGH] ${f.course} Ch.${f.chapter} ${f.id} (${f.field}) : ${f.detail}`);
    }
  }
  if (allWarn.length && (verbose || allWarn.length <= 60)) {
    console.log('\n--- WARN ---');
    for (const f of allWarn) {
      console.log(`  [WARN] ${f.course} Ch.${f.chapter} ${f.id} (${f.field}) : ${f.detail}`);
    }
  }

  process.exit(allHigh.length > 0 ? 1 : 0);
}

module.exports = { checkExercise, getMigratedChapters };

if (require.main === module) {
  main();
}

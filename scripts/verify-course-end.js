#!/usr/bin/env node
'use strict';

/**
 * Chaîne unifiée de vérification de fin de cours (fail-fast).
 *
 * Exécute dans l'ordre et s'arrête dès la première erreur :
 *   1. generate-grading-evidence.js --verify
 *   2. (si <cours>) check-v2-chapter.js <cours> all
 *   3. (si <cours>) check-test-leaks.js --course <cours>
 *   4. lint-course-dictates-exercise.js --strict
 *   5. npm run courses:check
 *   6. npm run labs:check
 *   7. check-courses-sync.js
 *   8. check-html-rendered.js
 *   9. capture-pages.js
 *  10. npm run build
 *  11. npm test
 *  12. npm run test:browser
 *
 * Usage :
 *   node scripts/verify-course-end.js <cours>
 *   node scripts/verify-course-end.js --global
 */

const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

function runStep(label, cmd, args) {
  console.log(`\n=== [${label}] ${cmd} ${args.join(' ')} ===`);
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
  if (res.error) {
    console.error(`[FAIL] ${label} : ${res.error.message}`);
    return 1;
  }
  const code = res.status === null ? 1 : res.status;
  if (code !== 0) {
    console.error(`[FAIL] ${label} terminé avec code ${code}`);
  } else {
    console.log(`[OK] ${label} (exit 0)`);
  }
  return code;
}

function main() {
  const argv = process.argv.slice(2);
  const globalMode = argv.includes('--global');
  const course = argv.find((a) => !a.startsWith('--'));

  if (!globalMode && !course) {
    console.error('Usage : node scripts/verify-course-end.js <cours> | --global');
    return 2;
  }

  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const steps = [
    ['Preuves de notation', process.execPath, ['scripts/generate-grading-evidence.js', '--verify']]
  ];

  if (!globalMode && course) {
    steps.push(
      [`Contrôle V2 (${course})`, process.execPath, ['scripts/check-v2-chapter.js', course, 'all']],
      [`Fuites anti-triche (${course})`, process.execPath, ['scripts/check-test-leaks.js', '--course', course]]
    );
  }

  steps.push(
    ['Linter cours -> exercices', process.execPath, ['scripts/lint-course-dictates-exercise.js', '--strict']],
    ['Synchronisation pages cours', npmCmd, ['run', 'courses:check']],
    ['Synchronisation ateliers', npmCmd, ['run', 'labs:check']],
    ['Synchronisation catalogue', process.execPath, ['scripts/check-courses-sync.js']],
    ['Scan HTML rendu (undefined/NaN/[object Object])', process.execPath, ['scripts/check-html-rendered.js']],
    ['Captures automatiques', process.execPath, ['scripts/capture-pages.js']],
    ['Build statique dist/', npmCmd, ['run', 'build']],
    ['Suite unitaire complète', npmCmd, ['test']],
    ['Test navigateur ateliers (smoke-code-lab)', npmCmd, ['run', 'test:browser']]
  );

  const summary = [];
  for (const [label, cmd, args] of steps) {
    const code = runStep(label, cmd, args);
    summary.push({ label, code });
    if (code !== 0) {
      console.error('\n--- Chaîne interrompue (fail-fast) ---');
      for (const s of summary) console.error(`  [${s.code === 0 ? 'OK' : 'FAIL'}] ${s.label} (exit ${s.code})`);
      return code;
    }
  }

  console.log('\n--- Chaîne complète vérifiée avec succès ---');
  for (const s of summary) console.log(`  [OK] ${s.label} (exit ${s.code})`);
  return 0;
}

if (require.main === module) {
  process.exitCode = main();
}

module.exports = { main };

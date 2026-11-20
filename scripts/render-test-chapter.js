#!/usr/bin/env node
'use strict';
/**
 * Écrit la page HTML autonome du chapitre de test du gabarit V2 (W0.8), pour les captures G4.
 *
 * Usage : node scripts/render-test-chapter.js [dossier]
 * Défaut : <os.tmpdir()>/rd-test-chapter/ . Le dossier ne doit JAMAIS être dans le dépôt
 * (ni dans un dossier de cours) : le script refuse toute cible située sous la racine du dépôt.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { renderChapterV2 } = require('./chapter-template');
const { renderCss } = require('./course-kit');
const fixture = require('../tests/fixtures/template-chapter');

const ROOT = path.resolve(__dirname, '..');
const target = path.resolve(process.argv[2] || path.join(os.tmpdir(), 'rd-test-chapter'));

if (target === ROOT || target.startsWith(ROOT + path.sep)) {
  console.error('Refus : le dossier cible doit être hors du dépôt (' + target + ').');
  process.exit(2);
}

fs.mkdirSync(target, { recursive: true });
const body = renderChapterV2(fixture.course, fixture.chapter, { registry: fixture.registry, exercises: fixture.exercises });
fs.copyFileSync(path.join(ROOT, 'assets', 'css', 'chapter-template.css'), path.join(target, 'chapter-template.css'));
fs.writeFileSync(path.join(target, 'cours.css'), renderCss(fixture.course));

const html = [
  '<!doctype html>',
  '<html lang="fr">',
  '<head>',
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<title>Chapitre de test (gabarit V2)</title>',
  '<link rel="stylesheet" href="cours.css">',
  '</head>',
  '<body>',
  '<main class="page">',
  body.replace('href="' + '/assets/css/chapter-template.css' + '"', 'href="chapter-template.css"'),
  '</main>',
  '</body>',
  '</html>',
  ''
].join('\n');

const file = path.join(target, 'index.html');
fs.writeFileSync(file, html);
console.log(file);

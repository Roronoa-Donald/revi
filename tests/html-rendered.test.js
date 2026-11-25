'use strict';

/**
 * Tests du scanner HTML `scripts/check-html-rendered.js` (Point 2 A_FAIRE 2026-11-25).
 * Vérifie la détection des fuites visibles (`undefined`, `NaN`, `[object Object]`)
 * et la conformité de l'ensemble des pages HTML actives des cours.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const {
  ALLOWED_TECHNICAL_OCCURRENCES,
  scanHtmlText,
  scanAllCourseHtml
} = require('../scripts/check-html-rendered');

test('scanHtmlText détecte undefined, NaN et [object Object] visibles et ignore <script>', () => {
  const withTitleUndefined = '<h3 class="card__title"><a href="chapitre1.html#vt3-c1-e4">undefined</a></h3>';
  assert.equal(scanHtmlText(withTitleUndefined, 'b3-veille/chapitres/exercices.html').length, 1);

  const withSourcesUndefined = '<p class="disclaimer">Sources : undefined.</p>';
  assert.equal(scanHtmlText(withSourcesUndefined, 'masterclass-apprendre/chapitres/examens.html').length, 1);

  const withObject = '<ul><li>[object Object]</li></ul>';
  assert.equal(scanHtmlText(withObject, 'b3-virtualisation/chapitres/chapitre1.html').length, 1);

  const withNaN = '<p>Total : NaN points</p>';
  assert.equal(scanHtmlText(withNaN, 'b1-stats/chapitres/chapitre1.html').length, 1);

  const inScriptOnly = '<script>const x = undefined; const y = NaN;</script><p>Contenu propre</p>';
  assert.equal(scanHtmlText(inScriptOnly, 'b3-veille/chapitres/exercices.html').length, 0);
});

test('scanHtmlText rejette un dépassement ou un mauvais contexte sur les pages à mention technique tolérée', () => {
  const allowedReact = '<div class="q__exp">React attend une fonction de nettoyage ou undefined, pas une promesse.</div>';
  assert.equal(scanHtmlText(allowedReact, 'react/chapitres/chapitre5.html').length, 0);

  const extraUndefined = allowedReact + '<p>Titre : undefined</p>';
  assert.equal(scanHtmlText(extraUndefined, 'react/chapitres/chapitre5.html').length, 1);

  const wrongContext = '<p>Sources : undefined.</p>';
  assert.equal(scanHtmlText(wrongContext, 'react/chapitres/chapitre5.html').length, 1);
  assert.ok(Object.keys(ALLOWED_TECHNICAL_OCCURRENCES).length === 8);
});

test('scanAllCourseHtml : 0 fuite visible (undefined / NaN / [object Object]) sur toutes les pages de cours', () => {
  const res = scanAllCourseHtml(ROOT);
  assert.ok(res.scanned >= 900, `attendu >= 900 pages HTML de cours, scanné ${res.scanned}`);
  assert.deepEqual(res.findings, [], `Fuites HTML détectées : ${JSON.stringify(res.findings, null, 2)}`);
});

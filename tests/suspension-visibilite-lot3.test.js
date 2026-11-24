'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { chromium } = require('playwright-core');
const catalogue = require('../server/exercises');
const labs = require('../scripts/generate-code-labs');

const root = path.resolve(__dirname, '..');
const browserPath = process.env.CHROME_BIN || '/usr/bin/chromium';

test('le libellé non noté est visible sur mobile et ordinateur dès qu’une fiche perd sa preuve', { skip: !fs.existsSync(browserPath) }, async () => {
  const browser = await chromium.launch({ executablePath: browserPath, headless: true, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => route.abort());
    const css = fs.readFileSync(path.join(root, 'assets/css/code-lab.css'), 'utf8');
    // Décision propriétaire 2026-11-24 : lx-c1-e1/e2 (b1-linux) archivés hors catalogue ; on teste sur lx2-c1-e1/e2 (linux B2, Bash actif).
    const mutatedIds = ['py-c1-e1', 'lx2-c1-e1', 'sql2-c1-e1'];
    const originals = new Map();
    let content = '';
    try {
      for (const id of mutatedIds) {
        const ex = catalogue.getExercise(id);
        originals.set(id, ex.solution);
        ex.solution = `${ex.solution}\n/* mutation */`;
      }
      content = [['b1-python', 1], ['linux', 1], ['sql', 1]].map(([course, chapter]) => labs.renderSection(course, chapter)).join('\n');
    } finally {
      for (const [id, sol] of originals.entries()) {
        catalogue.getExercise(id).solution = sol;
      }
    }
    await page.setContent('<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>' + css +
      '</style></head><body>' + content + '</body></html>');
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      for (const id of mutatedIds) {
        const badge = page.locator(`[data-exercise="${id}"] .lab__training`);
        assert.equal(await badge.count(), 1, id);
        assert.equal(await badge.isVisible(), true, id);
        assert.equal(await badge.innerText(), 'Entraînement, non noté', id);
      }
      assert.equal(await page.locator('[data-exercise="lx2-c1-e2"] .lab__training').count(), 0);
    }
  } finally {
    await browser.close();
  }
});

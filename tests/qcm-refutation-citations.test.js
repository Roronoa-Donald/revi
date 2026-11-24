'use strict';

/**
 * QCM : les réfutations désignent l'option qu'elles réfutent par une CITATION de son début, jamais par une lettre.
 * (Les options sont mélangées à l'affichage et ne portent pas de lettre : « A Faux : … » renvoyait à un repère invisible.)
 * Vérifié sur les pages réelles de b1-linux et b1-algo : chaque question a trois citations, qui désignent chacune une option
 * FAUSSE différente, jamais la bonne ; l'ordre des options dans la page n'a pas d'importance.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PAGES = [
  'b1-linux/chapitres/chapitre1.html',
  'b1-linux/chapitres/chapitre2.html',
  'b1-linux/chapitres/chapitre3.html',
  'b1-linux/chapitres/chapitre4.html',
  'b1-linux/chapitres/chapitre5.html',
  'b1-linux/chapitres/chapitre6.html',
  'b1-algo/chapitres/chapitre1.html',
  'b1-algo/chapitres/chapitre2.html',
  'b1-algo/chapitres/chapitre3.html',
  'b1-algo/chapitres/chapitre4.html',
  'b1-algo/chapitres/chapitre5.html',
  'b1-algo/chapitres/chapitre6.html',
  'b1-algo/chapitres/chapitre7.html',
  'b1-algo/chapitres/chapitre8.html',
  'b1-algo/chapitres/chapitre9.html',
  'b1-algo/chapitres/chapitre10.html',
  // Vague 2 : b1-python Ch.1..6 reconstruits au gabarit V2 (renforcement de couverture QCM).
  'b1-python/chapitres/chapitre1.html',
  'b1-python/chapitres/chapitre2.html',
  'b1-python/chapitres/chapitre3.html',
  'b1-python/chapitres/chapitre4.html',
  'b1-python/chapitres/chapitre5.html',
  'b1-python/chapitres/chapitre6.html',
  // Vague 2 : b1-droit Ch.1..6 reconstruits au gabarit V2 (renforcement de couverture QCM).
  'b1-droit/chapitres/chapitre1.html',
  'b1-droit/chapitres/chapitre2.html',
  'b1-droit/chapitres/chapitre3.html',
  'b1-droit/chapitres/chapitre4.html',
  'b1-droit/chapitres/chapitre5.html',
  'b1-droit/chapitres/chapitre6.html',
  // Vague 2 : b3-linux Ch.1..3 reconstruits au gabarit V2 depuis Gestion des utilisateurs - L3.pptx.
  'b3-linux/chapitres/chapitre1.html',
  'b3-linux/chapitres/chapitre2.html',
  'b3-linux/chapitres/chapitre3.html'
];

const decode = (text) => String(text)
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();

for (const page of PAGES) {
  test(`${page} : chaque réfutation cite le début d'une option fausse, une par option fausse`, () => {
    const html = fs.readFileSync(path.join(__dirname, '..', page), 'utf8');
    const blocks = html.split('<div class="q" id="').slice(1);
    assert.ok(blocks.length >= 10, `${page} : ${blocks.length} questions`);
    blocks.forEach((block, index) => {
      const where = `${page} question ${index + 1}`;
      const options = [...block.matchAll(/<button class="opt"([^>]*)>([\s\S]*?)<\/button>/g)]
        .map((m) => ({ text: decode(m[2]), correct: /data-correct="1"/.test(m[1]) }));
      const labels = [...block.matchAll(/<span class="q__refut-label">([\s\S]*?)<\/span>/g)].map((m) => decode(m[1]));
      assert.equal(options.length, 4, `${where} : 4 options`);
      assert.equal(options.filter((o) => o.correct).length, 1, `${where} : une seule bonne option`);
      assert.equal(labels.length, 3, `${where} : trois réfutations`);
      const designated = labels.map((label) => {
        assert.match(label, /^« .+ »$/, `${where} : libellé sans citation (« ${label} »)`);
        const cited = label.slice(2, -2).replace(/…$/, '');
        const hits = options.map((o, i) => ({ o, i })).filter(({ o }) => o.text.startsWith(cited));
        assert.equal(hits.length, 1, `${where} : « ${cited} » désigne ${hits.length} option(s)`);
        assert.equal(hits[0].o.correct, false, `${where} : « ${cited} » désigne la BONNE option`);
        return hits[0].i;
      });
      assert.equal(new Set(designated).size, 3, `${where} : deux réfutations désignent la même option`);
    });
  });
}

test('le gabarit : la citation reste exacte quand les options changent de place', () => {
  const { optionCitation } = require('../scripts/chapter-template');
  const options = ['Le noyau lit le disque.', 'Une <code>commande</code> très longue qui dépasse largement la limite de quarante-huit caractères', 'Court'];
  assert.equal(optionCitation(options[0]), 'Le noyau lit le disque.');
  assert.equal(optionCitation(options[2]), 'Court');
  const cut = optionCitation(options[1], options);
  assert.ok(cut.endsWith('…') && !cut.includes('<'));
  assert.ok(decode(options[1]).startsWith(cut.slice(0, -1)));
});

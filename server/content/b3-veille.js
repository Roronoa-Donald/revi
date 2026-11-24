/**
 * Contenu du cours « Veille Technologique B3 » (dossier `b3-veille/`).
 *
 * Support unique : COURS_B3/SEMESTRE I/veille technologique/VEILLE TECHNOLOGIQUE.pdf (27 pages, Yan NYAKU, Décembre 2025).
 * Les 6 anciens chapitres non sourcés ont été archivés dans server/content/b3-veille/archive-non-sources/.
 * Les pages HTML sont générées par `scripts/generate-courses.js` (ne jamais éditer à la main dans b3-veille/).
 */
'use strict';

const chapitres = require('./b3-veille/chapitres-1-3');
const pages = require('./b3-veille/pages');

const course = {
  id: 'b3-veille',
  slug: 'b3-veille',
  brand: 'Veille Technologique B3',
  brandIcon: 'search',

  // Sarcelle / Cyan sobre conforme WCAG AA/AAA (4.88:1 / 9.87:1 sur blanc)
  accent: '#0e7490',
  accentDeep: '#164e63',
  accentSoft: '#ecfeff',
  accentBorder: '#a5f3fc',

  storeKey: 'b3veille:progress',

  title: 'Veille Technologique B3 — Fondements, méthodologie, outils Pull/Push et dispositif en équipe',
  description:
    'Cours de Bachelor 3 intégralement aligné sur le support VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, 27 pages) : ' +
    'définition, enjeux, objectifs et acteurs de la veille, distinction veille passive/active et fréquences ponctuelle/périodique/permanente, ' +
    'dimensions réactive/proactive et 5 types de veille sectorielle (technologique, concurrentielle, juridique, commerciale, sociétale), ' +
    'cycle méthodologique en 5 étapes (objectifs, sélection des sources dont Espacenet, acquisition, analyse/synthèse, restitution et knowledge management), ' +
    'outils Pull et Push, flux RSS et agrégateurs, newsletters, alertes Google, réseaux sociaux et mise en place d’un dispositif de veille en équipe.',
  lead:
    'Maîtrisez la veille technologique en trois chapitres sourcés sur les 27 pages du support enseignant : ' +
    'fondements et typologie des veilles, méthodologie de la définition des objectifs à la restitution interne, outils Pull/Push (RSS, newsletters, alertes) et déploiement en équipe.',

  sources: 'Support enseignant « VEILLE TECHNOLOGIQUE.pdf » (COURS_B3/SEMESTRE I/veille technologique/, 27 pages, Yan NYAKU, Décembre 2025)',

  chapters: chapitres.map(chapitre => ({ n: chapitre.n, title: chapitre.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;

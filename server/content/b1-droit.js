/**
 * Contenu du cours « Droit B1 » (gabarit V2).
 *
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA, 2026),
 * loi N° 2019-015 du 30 octobre 2019 portant Code de l'organisation judiciaire,
 * Constitution togolaise de la Ve République promulguée en 2024 (art. 2), article 2 du Code civil
 * et droit civil classique des contrats (capacité, consentement, objet, cause).
 *
 * Toutes les pages de b1-droit/ sont générées par `scripts/generate-courses.js`.
 * Tous les exercices utilisent exclusivement des études de cas et grilles d'analyse (language: 'analyse'),
 * sans éditeur de code.
 */
'use strict';

const chapitres = [
  require('./b1-droit/chapitre1'),
  require('./b1-droit/chapitre2'),
  require('./b1-droit/chapitre3'),
  require('./b1-droit/chapitre4'),
  require('./b1-droit/chapitre5'),
  require('./b1-droit/chapitre6')
];

const pages = require('./b1-droit/pages');

const course = {
  id: 'b1-droit',
  slug: 'dr',
  brand: 'Droit B1',
  brandIcon: 'scale',

  // Orange du registre des cours, assombri pour rester au-dessus de 4,5:1.
  accent: '#b45309',
  accentDeep: '#92400e',
  accentSoft: '#fef3e2',
  accentBorder: '#f3d5ae',

  storeKey: 'b1droit:progress',

  title: 'Droit B1 — règles, sources, juridictions, contrats',
  description:
    'Cours complet d’introduction au droit niveau B1 (droit togolais) : droit objectif et droits subjectifs, ' +
    'règle de droit et sanctions, branches du droit, sources et hiérarchie des normes, organisation judiciaire ' +
    'togolaise, personnalité juridique, application de la loi dans le temps, contrats et responsabilités. ' +
    'Chaque chapitre combine théorie structurée, études de cas corrigées et QCM réfutés.',
  lead:
    'Le droit organise la vie en société par des règles générales, obligatoires et coercitives — et par ' +
    'des prérogatives qu’il reconnaît à chacun. Six chapitres pour qualifier une règle, hiérarchiser les ' +
    'normes, orienter un dossier devant la bonne juridiction togolaise, dater la personnalité juridique, ' +
    'statuer dans le temps et vérifier la validité d’un contrat à l’aide d’études de cas guidées.',

  sources: 'le support « Introduction au Droit » (B1 IT, cdp MILILA 2026) et les études de cas encadrées du module',

  chapters: chapitres.map(chapitre => ({ n: chapitre.n, title: chapitre.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;

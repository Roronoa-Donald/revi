/**
 * Pages « cartes » (flashcards) et « formules » (mémento méthodologique) du cours « Veille Technologique B3 ».
 * Alignées strictement sur VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, Décembre 2025, p. 1–27).
 */
'use strict';

const { crumb, cards } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Cartes Flashcards ======================== */

function cartes(course, chapterList) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Cartes de révision' }
  ]);

  const totalCards = chapterList.reduce((n, ch) => n + (ch.flashcards ? ch.flashcards.length : 0), 0);
  const modules = chapterList.map(ch => ({
    title: 'Chapitre ' + ch.n + ' — ' + ch.short,
    items: ch.flashcards || []
  }));

  const body = [
    crumbs,
    '  <h1>Cartes de révision — Veille Technologique B3</h1>',
    '  <p class="lead">' + totalCards + ' fiches de mémorisation active couvrant l’ensemble du support <em>VEILLE TECHNOLOGIQUE.pdf</em> (p. 1–27) : définitions, acteurs, matrice passive/active, veilles sectorielles, cycle en 5 étapes, Pull/Push, flux RSS, newsletters et projet d’équipe.</p>',
    '',
    cards(modules),
    '',
    chnav({ href: '../sommaire.html', label: 'Sommaire général' }, { href: 'formules.html', label: 'Consulter le mémento méthodologique' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/cartes.html': {
      title: 'Cartes de révision — ' + course.brand,
      description: 'Flashcards de révision du cours Veille Technologique B3 sur les ' + chapterList.length + ' chapitres sourcés (p. 1–27).',
      active: 'cartes',
      body
    }
  };
}

/* ======================== Mémento méthodologique ======================== */

function formules(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Mémento méthodologique' }
  ]);

  const body = [
    crumbs,
    '  <h1>Mémento méthodologique — Veille Technologique B3</h1>',
    '  <p class="lead">Synthèse de référence fidèle au support <em>VEILLE TECHNOLOGIQUE.pdf</em> (Yan NYAKU, Décembre 2025, p. 1–27).</p>',
    '',
    '  <h2>1. Matrice Posture × Fréquence de veille (p. 8–11)</h2>',
    '  <table class="table">',
    '    <thead><tr><th>Fréquence (p. 9)</th><th>Veille Passive (p. 8)</th><th>Veille Active (p. 10)</th><th>Usage caractéristique</th></tr></thead>',
    '    <tbody>',
    '      <tr><td><strong>Veille ponctuelle</strong></td><td>Non (case vide p. 11 : la veille passive n’est pas conjoncturelle)</td><td><strong>Oui (×)</strong></td><td>État des lieux précis à un instant donné (ex. étude de marché).</td></tr>',
    '      <tr><td><strong>Veille périodique</strong></td><td><strong>Oui (×)</strong></td><td><strong>Oui (×)</strong></td><td>Suivi régulier à intervalles définis (ex. bilans de secteur).</td></tr>',
    '      <tr><td><strong>Veille permanente</strong></td><td><strong>Oui (×)</strong></td><td><strong>Oui (×)</strong></td><td>Surveillance continue pour capter alertes et signaux faibles en temps réel.</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>2. Deux dimensions et cinq types de veille sectorielle (p. 12–13)</h2>',
    '  <table class="table">',
    '    <thead><tr><th>Type / Dimension</th><th>Objet surveillé selon le support (p. 12–13)</th></tr></thead>',
    '    <tbody>',
    '      <tr><td><strong>Dimension réactive vs proactive</strong></td><td>Réactive : collecter à la suite d’un événement déjà survenu. Proactive : anticiper un événement ou un besoin futur.</td></tr>',
    '      <tr><td><strong>Veille technologique</strong></td><td>Techniques, méthodes de fabrication, nouveaux procédés, dépôts de brevets, découvertes scientifiques, normes techniques.</td></tr>',
    '      <tr><td><strong>Veille concurrentielle</strong></td><td>Activités et stratégies des rivaux : lancement de produits/services, prix, recrutements, rachats, fusions.</td></tr>',
    '      <tr><td><strong>Veille juridique (réglementaire)</strong></td><td>Lois, décrets, normes, réglementations, débats et réformes en cours ou à venir, délais de mise en conformité.</td></tr>',
    '      <tr><td><strong>Veille commerciale</strong></td><td>Clients, prospects, partenaires, fournisseurs : comportement, besoins, réputation, offres et promotions.</td></tr>',
    '      <tr><td><strong>Veille sociétale</strong></td><td>Renseignements socio-économiques, politiques et socioculturels : mœurs, mentalités, consommateurs, environnement, mouvements sociaux.</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>3. Cycle méthodologique en 5 étapes (p. 14–19 et p. 26)</h2>',
    '  <table class="table">',
    '    <thead><tr><th>Étape</th><th>Actions clés et repères du support</th></tr></thead>',
    '    <tbody>',
    '      <tr><td><strong>1. But (objectifs) — p. 14–15</strong></td><td>Recenser raisons et besoins dans un <strong>document</strong> (secteur/métier, technologies, modèles de prix, géographie, brevets) aligné sur les objectifs stratégiques prioritaires.</td></tr>',
    '      <tr><td><strong>2. Sélection des sources — p. 16</strong></td><td>Revues spécialisées, articles et blogs d’experts, publications scientifiques, bases de brevets (<strong>Espacenet</strong>, OEB), conférences et salons ; périmètre balisé et « actionnable ».</td></tr>',
    '      <tr><td><strong>3. Acquisition via outils — p. 17</strong></td><td>Appui majoritaire sur les outils du web, bonnes pratiques et configurations pour gagner en efficacité.</td></tr>',
    '      <tr><td><strong>4. Synthèse / Analyse — p. 18, 26</strong></td><td><strong>Trier, stocker, organiser</strong> puis analyser : dynamique d’un secteur, menaces, opportunités, lancement de R&amp;D, investissements.</td></tr>',
    '      <tr><td><strong>5. Restitution — p. 19</strong></td><td>Modalités et fréquence adaptées (réunions informatives, présentations aux décideurs, synthèse globale, revue de presse partagée) ; plateformes collaboratives et <strong>knowledge management</strong>.</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>4. Outils de collecte : Pull vs Push, RSS et Newsletters (p. 20–25)</h2>',
    '  <div class="grid grid-2">',
    '    <div class="card">',
    '      <h4>Méthode Pull vs Méthode Push (p. 21–22)</h4>',
    '      <p><strong>Pull :</strong> le chercheur va chercher lui-même (requêtes manuelles, moteurs/bases, navigation par rebonds, sérendipité). Précis mais chronophage et lassant → <em>veille irrégulière</em>.</p>',
    '      <p><strong>Push :</strong> l’information est poussée automatiquement (abonnements e-mail, alertes, listes de discussion, flux RSS). Économie de temps → <em>veille régulière</em>.</p>',
    '      <p><strong>Règle clé (p. 22) :</strong> les deux méthodes ne sont pas exclusives l’une de l’autre.</p>',
    '    </div>',
    '    <div class="card">',
    '      <h4>Flux RSS (p. 23), Newsletters (p. 24), Alertes &amp; Réseaux sociaux (p. 20, 25)</h4>',
    '      <p><strong>Flux RSS (<em>Really Simple Syndication</em>) :</strong> titre, nom de l’auteur, lien URL (site ou podcast). Centralisé en un clic dans un agrégateur sans se connecter aux sites ; abonnements anonymes et sans spam.</p>',
    '      <p><strong>Newsletters :</strong> e-mail sur souscription volontaire ; 7 types : informatives, éducatives, promotionnelles, récapitulatives, internes, communautaires, ludiques.</p>',
    '      <p><strong>Compléments :</strong> système d’alerte Google et abonnements sur les réseaux sociaux.</p>',
    '    </div>',
    '  </div>',
    '',
    chnav({ href: 'cartes.html', label: 'Revenir aux cartes de révision' }, { href: 'examens.html', label: 'Consulter les examens blancs' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/formules.html': {
      title: 'Mémento méthodologique — ' + course.brand,
      description: 'Mémento de référence du cours Veille Technologique B3 : matrice p. 11, 5 veilles sectorielles, cycle en 5 étapes, Pull/Push, RSS et newsletters.',
      active: 'formules',
      body
    }
  };
}

module.exports = { cartes, formules };

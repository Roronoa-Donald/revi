/**
 * Pages « accueil », « sommaire » et « atelier » du cours « Veille Technologique B3 ».
 * Alignées sur le support unique VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, Décembre 2025, p. 1–27).
 */
'use strict';

const { ic, crumb, box } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Accueil ======================== */

function index(course, chapterList) {
  const totalEx = chapterList.reduce((n, ch) => n + (ch.exercises ? ch.exercises.length : 0), 0);
  const totalQcm = chapterList.reduce((n, ch) => n + (ch.qcm ? ch.qcm.length : 0), 0);

  const cardsHtml = chapterList.map(chapitre => [
    '    <article class="card">',
    '      <div class="card__head">',
    '        <span class="badge">' + (chapitre.n === 1 ? 'Accès libre' : 'Réservé B3 et plus') + '</span>',
    '        <span class="card__num">Chapitre ' + chapitre.n + '</span>',
    '      </div>',
    '      <h3 class="card__title"><a href="chapitres/chapitre' + chapitre.n + '.html">' + chapitre.title + '</a></h3>',
    '      <p class="card__desc">' + chapitre.toc + '</p>',
    '      <div class="card__foot">',
    '        <span class="card__time">' + ic('clock') + ' ' + (chapitre.time || '≈ 2 h de travail') + '</span>',
    '        <span class="card__link">Étudier le chapitre ' + ic('arrow-right') + '</span>',
    '      </div>',
    '    </article>'
  ].join('\n')).join('\n');

  const body = [
    '  <header class="hero">',
    '    <div class="hero__badge"><span class="badge badge--glow">' + ic('search') + ' Niveau B3 • Fondements, Méthodologie en 5 étapes, Outils Pull/Push &amp; Dispositif d’Équipe</span></div>',
    '    <h1 class="hero__title">' + course.brand + '</h1>',
    '    <p class="hero__subtitle">' + course.lead + '</p>',
    '    <div class="hero__actions">',
    '      <a class="btn btn--primary btn--lg" href="chapitres/chapitre1.html">' + ic('play') + ' Démarrer le cours</a>',
    '      <a class="btn btn--lg" href="sommaire.html">' + ic('layers') + ' Voir le sommaire</a>',
    '      <a class="btn btn--lg" href="atelier.html">' + ic('terminal') + ' Atelier d’analyse libre</a>',
    '    </div>',
    '  </header>',
    '',
    '  <section class="statbar">',
    '    <div class="stat"><span class="stat__val">' + chapterList.length + '</span><span class="stat__lbl">Chapitres sourcés (p. 1–27)</span></div>',
    '    <div class="stat"><span class="stat__val">' + totalEx + '</span><span class="stat__lbl">Grilles d’analyse corrigées</span></div>',
    '    <div class="stat"><span class="stat__val">' + totalQcm + '</span><span class="stat__lbl">Questions de QCM réfutées</span></div>',
    '    <div class="stat"><span class="stat__val">2</span><span class="stat__lbl">Examens blancs corrigés</span></div>',
    '  </section>',
    '',
    '  <h2>Parcours d’apprentissage</h2>',
    '  <div class="grid">' + cardsHtml + '</div>',
    '',
    '  <h2>Construire un dispositif de veille technologique rigoureux</h2>',
    box('standard', 'Du vocabulaire de la veille à la mise en place d’un dispositif collectif (VEILLE TECHNOLOGIQUE.pdf)', [
      '<p>En Bachelor 3, la veille technologique consiste à collecter, trier, organiser, analyser et restituer des informations stratégiques fiables et à jour ' +
      'pour éclairer les décisions de l’entreprise — bien au-delà d’une simple lecture d’actualités informatiques (p. 4–5). ' +
      'Ce parcours suit intégralement le support d’enseignement <em>VEILLE TECHNOLOGIQUE.pdf</em> (Yan NYAKU, Décembre 2025, 27 pages), sans ajout hors programme.</p>',
      '<p>Les trois chapitres progressifs couvrent : ' +
      '(1) les fondements, enjeux, cinq objectifs, six catégories d’acteurs, postures passive/active, fréquences (matrice croisée p. 11), dimensions réactive/proactive et cinq veilles sectorielles (p. 1–13) ; ' +
      '(2) la méthodologie en cinq étapes — définition écrite des objectifs, sélection des sources dont Espacenet, acquisition web, tri/stockage/analyse stratégique et restitution collaborative en <em>knowledge management</em> (p. 14–19, 26) ; ' +
      '(3) les outils de collecte (méthodes Pull et Push, flux RSS et agrégateurs, sept types de newsletters, alertes Google, réseaux sociaux) et la mise en place d’un dispositif collectif sur projet à double horizon (p. 20–25, 27).</p>'
    ]),
    '',
    chnav(null, { href: 'chapitres/chapitre1.html', label: 'Commencer le Chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'index.html': {
      title: course.title,
      description: course.description,
      active: 'accueil',
      body
    }
  };
}

/* ======================== Sommaire ======================== */

function sommaire(course, chapterList) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: 'index.html' },
    { label: 'Sommaire général' }
  ]);

  const itemsHtml = chapterList.map(chapitre => [
    '    <li class="summary-item">',
    '      <div class="summary-item__num">' + ic('book') + ' Chapitre ' + chapitre.n + '</div>',
    '      <div class="summary-item__content">',
    '        <h3 class="summary-item__title"><a href="chapitres/chapitre' + chapitre.n + '.html">' + chapitre.title + '</a></h3>',
    '        <p class="summary-item__desc">' + chapitre.toc + '</p>',
    '        <div class="summary-item__meta">' + ic('clock') + ' ' + (chapitre.time || '≈ 2 h de travail') +
      ' • ' + (chapitre.exercises ? chapitre.exercises.length : 0) + ' grilles d’analyse interactives • ' +
      (chapitre.qcm ? chapitre.qcm.length : 0) + ' questions de QCM corrigées</div>',
    '      </div>',
    '    </li>'
  ].join('\n')).join('\n');

  const body = [
    crumbs,
    '  <h1>Sommaire détaillé du cours — ' + course.brand + '</h1>',
    '  <p class="lead">Programme complet en trois chapitres sourcés (<em>VEILLE TECHNOLOGIQUE.pdf</em>, p. 1–27), avec 18 études de cas en grilles d’analyse et 36 questions de QCM.</p>',
    '',
    '  <ul class="summary-list">' + itemsHtml + '</ul>',
    '',
    '  <h2>Ressources et outils transverses</h2>',
    '  <div class="grid grid-3">',
    '    <div class="card">',
    '      <h4>' + ic('terminal') + ' Atelier d’analyse libre</h4>',
    '      <p>Rédigez librement votre grille d’analyse pour préparer un cadrage de veille, un choix de sources ou un dispositif collectif Pull/Push.</p>',
    '      <a class="btn btn--sm" href="atelier.html">Ouvrir l’atelier ' + ic('arrow-right') + '</a>',
    '    </div>',
    '    <div class="card">',
    '      <h4>' + ic('layers') + ' Mémento méthodologique</h4>',
    '      <p>Retrouvez en un coup d’œil la matrice p. 11, les 5 types sectoriels, le cycle en 5 étapes, le comparatif Pull/Push et les 7 newsletters.</p>',
    '      <a class="btn btn--sm" href="chapitres/formules.html">Consulter le mémento ' + ic('arrow-right') + '</a>',
    '    </div>',
    '    <div class="card">',
    '      <h4>' + ic('file') + ' Examens blancs</h4>',
    '      <p>Entraînez-vous sur deux épreuves écrites corrigées couvrant l’ensemble des 27 pages du support de cours.</p>',
    '      <a class="btn btn--sm" href="chapitres/examens.html">Passer les examens ' + ic('arrow-right') + '</a>',
    '    </div>',
    '  </div>',
    '',
    chnav({ href: 'index.html', label: 'Revenir à l’accueil' }, { href: 'chapitres/chapitre1.html', label: 'Démarrer le Chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'sommaire.html': {
      title: 'Sommaire du cours — ' + course.brand,
      description: 'Plan complet des 3 chapitres sourcés du cours Veille Technologique B3.',
      active: 'sommaire',
      body
    }
  };
}

/* ======================== Atelier d'analyse libre ======================== */

function atelier(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: 'index.html' },
    { label: 'Sommaire', href: 'sommaire.html' },
    { label: 'Atelier de veille libre' }
  ]);

  const body = [
    crumbs,
    '  <h1>Atelier libre d’analyse — Veille Technologique B3</h1>',
    '  <p class="lead">Espace d’entraînement libre au format grille d’analyse pour structurer vos objectifs de veille (p. 15), sélectionner vos sources (p. 16), combiner Pull et Push (p. 21–25) et concevoir un dispositif collectif (p. 27).</p>',
    '',
    '  <div class="lab" data-lab',
    '       data-language="analyse"',
    '       data-height="420"',
    '       data-stdin="Situation libre : préparer un dispositif de veille technologique pour une équipe projet de 6 personnes (forum IA + séminaire dans 2 ans, p. 27).">',
    '    <script type="text/plain" data-lab-starter># Grille d’analyse libre — b3-veille\n# Zone d’étude et d’application méthodologique (VEILLE TECHNOLOGIQUE.pdf, p. 1–27)\n\n[Cas 1 — Cadrage et méthode]\nOBJECTIFS: Définir les raisons et informations clés dans un document (p. 15)\nSOURCES: Revues spécialisées, blogs d’experts, publications scientifiques, Espacenet, salons (p. 16)\nOUTILS: Combiner Pull (recherche précise) et Push (flux RSS, alertes Google, newsletters, réseaux sociaux, p. 20–25)\nRESTITUTION: Modalités et fréquence adaptées + plateforme collaborative / knowledge management (p. 19)\nNOTE: Validation des prérequis et des critères méthodologiques.\n</script>',
    '  </div>',
    '',
    '  <h2>Pistes d’exercices libres recommandées</h2>',
    '  <div class="grid grid-2">',
    '    <div class="card">',
    '      <h4>Cadrage en 5 étapes pour une entreprise cible (p. 14–19)</h4>',
    '      <p>Rédigez le document d’objectifs, choisissez trois familles de sources dont Espacenet, précisez les questions d’analyse et les modalités de restitution.</p>',
    '    </div>',
    '    <div class="card">',
    '      <h4>Plan d’action d’équipe à 2 ans (p. 27)</h4>',
    '      <p>Répartissez les rôles des 6 membres pour le forum sur l’IA, combinez Pull et Push et organisez la capitalisation collaborative jusqu’à la prochaine édition.</p>',
    '    </div>',
    '  </div>',
    '',
    chnav({ href: 'sommaire.html', label: 'Sommaire du cours' }, { href: 'chapitres/chapitre1.html', label: 'Démarrer le Chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'atelier.html': {
      title: 'Atelier de veille libre — ' + course.brand,
      description: 'Espace d’entraînement libre en grilles d’analyse pour la méthodologie et les outils de veille technologique B3.',
      active: 'atelier',
      body
    }
  };
}

module.exports = { index, sommaire, atelier };

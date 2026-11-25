/**
 * Pages « examens » (examens blancs corrigés) et « exercices » (catalogue des 18 grilles d’analyse)
 * du cours « Veille Technologique B3 ».
 * Alignées strictement sur VEILLE TECHNOLOGIQUE.pdf (Yan NYAKU, Décembre 2025, p. 1–27).
 */
'use strict';

const { ic, crumb, box } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Examens Blancs ======================== */

function examens(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Examens blancs' }
  ]);

  const body = [
    crumbs,
    '  <h1>Épreuves d’examen blanc — ' + course.brand + '</h1>',
    '  <p class="lead">Deux épreuves écrites corrigées et barémées, strictement conformes aux 27 pages du support <em>VEILLE TECHNOLOGIQUE.pdf</em> (Yan NYAKU, Décembre 2025).</p>',
    '',
    '  <h2>Examen blanc 1 : Fondements, typologie de veille et cycle méthodologique (p. 1–19, 26)</h2>',
    box('standard', 'Épreuve écrite 1 — Durée : 1 h 30 • Notée sur 20 points', [
      '<p><strong>Mise en situation :</strong> Une PME spécialisée dans les logiciels de gestion énergétique souhaite structurer sa première démarche de veille technologique pour anticiper les évolutions du marché et les nouvelles normes environnementales.</p>',
      '<h4>Partie 1 : Définition, enjeux, objectifs et acteurs (5 points — p. 4–7)</h4>',
      '<ol>',
      '  <li>Définissez la veille puis la veille technologique. Expliquez pourquoi les services marketing, commercial et financier de la PME sont également concernés (p. 4–5). (2,5 pts)</li>',
      '  <li>Citez les cinq objectifs opérationnels de la veille technologique (p. 6) et trois des six catégories d’acteurs qui pratiquent la veille (p. 7). (2,5 pts)</li>',
      '</ol>',
      '<h4>Partie 2 : Postures, fréquences et types de veille (5 points — p. 8–13)</h4>',
      '<ol>',
      '  <li>Pourquoi la case croisant « veille ponctuelle » et « veille passive » est-elle vide dans la matrice de la page 11 ? Distinguez la veille passive de la veille active (p. 8–11). (2,5 pts)</li>',
      '  <li>Opposez dimension réactive et dimension proactive, puis qualifiez les trois veilles sectorielles à combiner pour surveiller les brevets, les prix des rivaux et les décrets énergétiques (p. 12–13). (2,5 pts)</li>',
      '</ol>',
      '<h4>Partie 3 : Cadrage et sélection des sources (5 points — p. 14–16)</h4>',
      '<ol>',
      '  <li>Restituez dans l’ordre les cinq étapes du cycle méthodologique (p. 14) et citez les cinq axes d’informations clés pouvant figurer dans le document d’objectifs (p. 15). (2,5 pts)</li>',
      '  <li>Recensez les cinq familles de sources pertinentes citées en page 16 (en nommant la base de brevets donnée en exemple) et expliquez l’intérêt d’un périmètre balisé et « actionnable ». (2,5 pts)</li>',
      '</ol>',
      '<h4>Partie 4 : Traitement, analyse stratégique et restitution (5 points — p. 18–19, 26)</h4>',
      '<ol>',
      '  <li>Pourquoi récolter des informations nombreuses, fiables et à jour ne suffit-il pas ? Nommez les trois opérations préalables et les cinq questions stratégiques que l’analyse permet d’éclairer (p. 18, 26). (2,5 pts)</li>',
      '  <li>Proposez deux modalités de restitution adaptées (p. 19) et expliquez le rôle d’une plateforme collaborative ou d’un outil de <em>knowledge management</em>. (2,5 pts)</li>',
      '</ol>'
    ].join('\n')),
    '',
    box('solution', 'Corrigé type et barème de l’examen blanc 1', [
      '<h4>Corrigé Partie 1 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Définitions et portée interne (2,5 pts) :</strong> La veille est un moyen de collecter et traiter l’information pour asseoir les initiatives de l’entreprise et vérifier que toutes les conditions sont réunies avant une décision (p. 4). La veille technologique regroupe les activités permettant de se tenir informé des innovations dans le secteur technologique (p. 4). Elle alimente aussi les services marketing, commercial et financier pour disposer d’un socle stratégique fiable, repérer les signaux faibles et orienter la stratégie (p. 5).</li>',
      '  <li><strong>Cinq objectifs et acteurs (2,5 pts) :</strong> Objectifs (p. 6) : déterminer les entreprises du secteur et leur fonctionnement ; repérer les acteurs (concurrents, partenaires, investisseurs, fournisseurs) et leurs interactions ; les situer géographiquement ; vérifier l’évolution des normes ; détecter les tendances et anticiper les avancées. Acteurs (p. 7, trois attendus parmi six) : professionnels de l’information, collectivités territoriales, pouvoirs politiques et décideurs, entreprises, chercheurs, particuliers.</li>',
      '</ul>',
      '<h4>Corrigé Partie 2 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Matrice p. 11 et passive vs active (2,5 pts) :</strong> La veille passive n’est pas conjoncturelle (p. 8) : elle s’inscrit dans la durée (périodique ou permanente), d’où la case vide sur « ponctuelle » (p. 11). La veille active est en revanche ciblée sur des sujets précis, à travers un processus continu, dynamique et collaboratif (p. 10), praticable en ponctuelle, périodique et permanente.</li>',
      '  <li><strong>Dimensions et types sectoriels (2,5 pts) :</strong> Réactive = collecte après un événement déjà survenu ; proactive = anticipation d’un événement ou besoin futur (p. 12). Types : brevets → veille technologique ; prix des rivaux → veille concurrentielle ; décrets énergétiques → veille juridique / réglementaire (p. 12–13).</li>',
      '</ul>',
      '<h4>Corrigé Partie 3 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Cycle et cadrage (2,5 pts) :</strong> 1. But (objectifs) → 2. Sélection de la source → 3. Acquisition via les outils → 4. Synthèse / Analyse → 5. Restitution (p. 14). Cinq axes (p. 15) : secteur/métier, technologies, modèles de prix, plan géographique, brevets — recensés dans un document aligné sur les objectifs stratégiques prioritaires.</li>',
      '  <li><strong>Sources et périmètre (2,5 pts) :</strong> Revues spécialisées, articles et blogs d’experts, publications scientifiques, bases de brevets dont <strong>Espacenet</strong> (Office européen des brevets), conférences et salons professionnels (p. 16). Baliser le périmètre permet d’extraire, face à la masse d’informations, les données pertinentes et directement exploitables (« actionnables »).</li>',
      '</ul>',
      '<h4>Corrigé Partie 4 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Analyse (2,5 pts) :</strong> Sans <strong>trier, stocker et organiser</strong>, les informations restent inexploitables (p. 18, 26). L’analyse et la synthèse répondent à cinq questions : dynamique d’un secteur, menaces sur un marché, opportunités, opportunité de lancer de nouvelles activités de R&amp;D, investissements réalisables.</li>',
      '  <li><strong>Restitution et KM (2,5 pts) :</strong> Exemples (p. 19) : présentations aux décideurs pour les arbitrages et réunions informatives avec les services concernés (ou synthèse rédigée globale / revue de presse partagée), à une fréquence adaptée. Une plateforme collaborative ou un outil de <em>knowledge management</em> gère conjointement collecte, stockage et transmission.</li>',
      '</ul>'
    ].join('\n')),
    '',
    '  <h2>Examen blanc 2 : Outils de collecte et mise en place d’un dispositif d’équipe (p. 20–25, 27)</h2>',
    box('standard', 'Épreuve écrite 2 — Durée : 1 h 30 • Notée sur 20 points • Cas pratique projet (p. 27)', [
      '<p><strong>Mise en situation (inspirée de la p. 27) :</strong> Vous faites partie d’une équipe de 6 personnes mandatée par votre établissement pour participer à un forum sur les dernières innovations technologiques en intelligence artificielle, présenter l’établissement ainsi qu’une innovation récente à des lycéens en filière informatique, et préparer la prochaine édition du séminaire prévue dans 2 ans sur la même thématique.</p>',
      '<h4>Partie 1 : Techniques Pull et Push (5 points — p. 20–22)</h4>',
      '<ol>',
      '  <li>Comparez précisément les méthodes Pull et Push (principe, moyens cités en p. 22, avantages et limites). (3 pts)</li>',
      '  <li>Expliquez pourquoi elles ne sont pas exclusives et comment votre équipe de 6 personnes les combine pour répondre à la fois au forum actuel et au suivi sur 2 ans. (2 pts)</li>',
      '</ol>',
      '<h4>Partie 2 : Flux RSS et agrégateurs (5 points — p. 23)</h4>',
      '<ol>',
      '  <li>Donnez la signification de l’acronyme RSS, les trois éléments contenus dans un flux et le rôle d’un agrégateur. (3 pts)</li>',
      '  <li>Citez les deux avantages explicites des abonnements RSS avancés en page 23 et justifiez leur intérêt pour suivre vingt sites techniques sur 2 ans. (2 pts)</li>',
      '</ol>',
      '<h4>Partie 3 : Newsletters, alertes Google et réseaux sociaux (4 points — p. 20, 24–25)</h4>',
      '<ol>',
      '  <li>Définissez une newsletter et citez les sept types mentionnés en page 24. Lesquels privilégier dans votre projet et pourquoi ? (2,5 pts)</li>',
      '  <li>Quel rôle complémentaire attribuez-vous au système d’alerte Google et aux abonnements sur les réseaux sociaux (p. 20, 25) ? (1,5 pt)</li>',
      '</ol>',
      '<h4>Partie 4 : Organisation de l’équipe et pérennisation sur 2 ans (6 points — p. 14–19, 27)</h4>',
      '<ol>',
      '  <li>Proposez une répartition cohérente des rôles au sein de l’équipe de 6 personnes en couvrant les 5 étapes de la méthodologie. (3 pts)</li>',
      '  <li>Décrivez les moyens de capitalisation (tri, stockage, outil collaboratif / <em>knowledge management</em>) et de restitution différenciée (lycéens vs préparation du séminaire dans 2 ans). (3 pts)</li>',
      '</ol>'
    ].join('\n')),
    '',
    box('solution', 'Corrigé type et barème de l’examen blanc 2', [
      '<h4>Corrigé Partie 1 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Pull vs Push (3 pts) :</strong> En Pull (p. 21–22), le chercheur va lui-même chercher l’information (requêtes manuelles sur moteurs/bases, navigation par rebonds, sérendipité) : réponse précise à la demande, mais chronophage, lourde et vite lassante → veille irrégulière. En Push, l’information est poussée automatiquement selon des critères préétablis (alertes, abonnements e-mail, listes de discussion, flux RSS) : économie de temps → veille régulière.</li>',
      '  <li><strong>Complémentarité (2 pts) :</strong> Les deux méthodes ne sont pas exclusives (p. 22) : l’équipe utilise le Pull pour documenter en détail l’innovation choisie pour le forum actuel, et le Push pour maintenir une veille régulière sans essoufflement durant les 2 années menant au séminaire suivant.</li>',
      '</ul>',
      '<h4>Corrigé Partie 2 (5 points)</h4>',
      '<ul>',
      '  <li><strong>RSS et agrégateur (3 pts) :</strong> RSS = <em>Really Simple Syndication</em>, format standardisé composé d’un titre, du nom de l’auteur et d’un lien URL vers un site ou un podcast (p. 23). L’agrégateur centralise tous les flux sur une page personnelle offrant une vue d’ensemble en un clic sans se connecter aux sites eux-mêmes.</li>',
      '  <li><strong>Avantages sur 2 ans (2 pts) :</strong> Abonnements anonymes et absence de spam (uniquement les mises à jour, p. 23), ce qui évite d’encombrer les boîtes e-mail des six membres lorsqu’on suit vingt sites techniques sur longue durée.</li>',
      '</ul>',
      '<h4>Corrigé Partie 3 (4 points)</h4>',
      '<ul>',
      '  <li><strong>Newsletters (2,5 pts) :</strong> E-mail régulier envoyé par une entreprise à des destinataires ayant souscrit volontairement (p. 24). Sept types : informatives, éducatives, promotionnelles, récapitulatives, internes, communautaires, ludiques. On privilégie les formats informatifs, éducatifs et récapitulatifs (en évitant les newsletters purement promotionnelles).</li>',
      '  <li><strong>Alertes Google et réseaux sociaux (1,5 pt) :</strong> Le système d’alerte Google signale l’apparition de mots-clés sur l’ensemble du web ; les abonnements sur les réseaux sociaux (LinkedIn, X/Twitter, YouTube, etc., p. 25) captent en direct les annonces des chercheurs et entreprises d’IA.</li>',
      '</ul>',
      '<h4>Corrigé Partie 4 (6 points)</h4>',
      '<ul>',
      '  <li><strong>Organisation de l’équipe de 6 (3 pts) :</strong> Ex. cadrage collectif du document d’objectifs (p. 15) ; 2 membres en charge de la sélection des sources (revues, blogs d’experts, publications scientifiques, Espacenet, salons) et des outils Push ; 2 membres sur le tri, le stockage et la synthèse des innovations IA ; 2 membres sur la présentation pédagogique destinée aux lycéens et la coordination du calendrier sur 2 ans.</li>',
      '  <li><strong>Capitalisation et restitution (3 pts) :</strong> Trier, stocker et organiser toutes les analyses sur une plateforme collaborative ou un outil de <em>knowledge management</em> (p. 18–19) pour préserver la mémoire sur 2 ans ; adapter la restitution au public : démonstration claire et accessible aux lycéens au forum, revue de presse partagée et présentations périodiques aux responsables de l’établissement pour préparer la prochaine édition.</li>',
      '</ul>'
    ].join('\n')),
    '',
    chnav({ href: 'formules.html', label: 'Consulter le mémento méthodologique' }, { href: 'exercices.html', label: 'Voir le catalogue des 18 exercices' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/examens.html': {
      title: 'Examens blancs — ' + course.brand,
      description: 'Deux épreuves écrites corrigées de Veille Technologique B3 alignées sur le support VEILLE TECHNOLOGIQUE.pdf (p. 1–27).',
      active: 'examens',
      body
    }
  };
}

/* ======================== Catalogue des exercices ======================== */

function exercices(course, chapterList) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Catalogue des exercices' }
  ]);

  const list = [];
  for (const ch of chapterList) {
    for (const ex of (ch.exercises || [])) {
      const lvl = ex.level || 'guidé';
      const badgeClass = lvl === 'guidé' ? 'n1' : lvl === 'semi-guidé' ? 'n2' : 'n3';
      const badgeLabel = lvl === 'guidé' ? 'Guidé' : lvl === 'semi-guidé' ? 'Semi-guidé' : 'Autonome';
      list.push({
        id: ex.id,
        ch: ch.n,
        title: ex.title || ex.id,
        badgeClass,
        badgeLabel,
        desc: ex.context || (ex.contract && ex.contract.context) || ex.takeaway || ''
      });
    }
  }

  const cardsHtml = list.map(ex => [
    '    <article class="card card--exercise">',
    '      <div class="card__head">',
    '        <span class="badge badge--' + ex.badgeClass + '">' + ex.badgeLabel + '</span>',
    '        <span class="card__num">Chapitre ' + ex.ch + ' • ' + ex.id + '</span>',
    '      </div>',
    '      <h3 class="card__title"><a href="chapitre' + ex.ch + '.html#' + ex.id + '">' + ex.title + '</a></h3>',
    '      <p class="card__desc">' + ex.desc + '</p>',
    '      <div class="card__foot">',
    '        <span class="card__time">' + ic('layers') + ' Format : grille d’analyse</span>',
    '        <a class="btn btn--sm" href="chapitre' + ex.ch + '.html#' + ex.id + '">Résoudre dans le chapitre ' + ic('arrow-right') + '</a>',
    '      </div>',
    '    </article>'
  ].join('\n')).join('\n');

  const body = [
    crumbs,
    '  <h1>Catalogue des ' + list.length + ' grilles d’analyse — ' + course.brand + '</h1>',
    '  <p class="lead">' + list.length + ' exercices progressifs (guidé, semi-guidé, autonome) au format grille d’analyse, répartis sur les ' + chapterList.length + ' chapitres sourcés du cours et corrigés automatiquement.</p>',
    '',
    '  <div class="grid grid--2">' + cardsHtml + '</div>',
    '',
    chnav({ href: 'examens.html', label: 'Revenir aux examens blancs' }, { href: 'chapitre1.html', label: 'Démarrer le chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/exercices.html': {
      title: 'Catalogue des exercices — ' + course.brand,
      description: 'Répertoire des ' + list.length + ' grilles d’analyse progressives du cours Veille Technologique B3.',
      active: 'exercices',
      body
    }
  };
}

module.exports = { examens, exercices };

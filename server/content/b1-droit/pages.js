/**
 * Pages transverses et assemblage du cours « Droit B1 » (Vague 2).
 *
 * Juridiction : Droit togolais — support « Introduction au Droit » (B1 IT, cdp MILILA 2026).
 * Zéro éditeur de code, zéro mention Bash, zéro contamination droit français post-2016 / RGPD.
 */
'use strict';

const { ic, box, qcm, cards, bands, crumb } = require('../../../scripts/course-kit');

function chnav(back, forward) {
  const links = ['  <div class="chnav">'];
  if (back) links.push('    <a class="btn" href="' + back.href + '">' + ic('arrow-left') + ' ' + back.label + '</a>');
  if (forward) links.push('    <a class="btn btn--primary" href="' + forward.href + '">' + forward.label + ' ' + ic('arrow-right') + '</a>');
  links.push('  </div>');
  return links.join('\n');
}

function disclaimer(course, extra) {
  return '  <p class="disclaimer">Objectif de maîtrise 19/20 — votre note réelle dépend aussi de votre travail.\n  ' +
    (extra || '') + 'Sources : ' + course.sources + '.</p>';
}

/* ======================== Accueil ======================== */

function index(course, chapterList) {
  const toc = chapterList.map(chapitre =>
    '    <a class="toc__item" href="chapitres/chapitre' + chapitre.n + '.html"><span class="toc__n">' + chapitre.n +
    '</span><span><span class="toc__t">' + chapitre.title + '</span><br><span class="toc__d">' + chapitre.toc + '</span></span></a>'
  ).join('\n');

  const body = [
    crumb(course, [{ href: '/index.html', label: 'Portail des cours' }, { label: course.brand }]),
    '  <div class="chapmeta">',
    '    <span class="tag">Licence 1 · B1</span>',
    '    <span class="tag tag--time">Introduction au droit (droit togolais)</span>',
    '    <span class="tag tag--time">' + chapterList.length + ' chapitres</span>',
    '  </div>',
    '  <h1>' + course.title + '</h1>',
    '  <p class="lead">' + course.lead + '</p>',
    box('objectifs', 'Ce que vous saurez faire à la fin du cours', 'target', [
      '    <ul>',
      '      <li>distinguer droit objectif et droits subjectifs, et caractériser la règle de droit ;</li>',
      '      <li>classer les quatre familles de sanctions et les branches du droit (public, privé) ;</li>',
      '      <li>ordonner les sources du droit, calculer le jour franc et appliquer la hiérarchie des normes ;</li>',
      '      <li>orienter un dossier entre TPI, Cour d’Appel, Cour Suprême et juridictions spécialisées ;</li>',
      '      <li>dater la personnalité juridique : naissance, décès, absence, disparition, enfant conçu, personnes morales ;</li>',
      '      <li>statuer sur l’application de la loi dans le temps (article 2 du Code civil) et l’abrogation ;</li>',
      '      <li>vérifier les quatre conditions de validité d’un contrat (C-C-O-C) et statuer sur l’inexécution et les responsabilités.</li>',
      '    </ul>'
    ].join('\n')),
    box('method', 'Comment ce cours s’articule', 'compass', [
      '    <p>Le support déroule l’introduction au droit togolais en six chapitres progressifs (généralités, sources et hiérarchie, ' +
      'organisation judiciaire, personnalité juridique, application de la loi dans le temps, contrats et obligations). ' +
      'Chaque notion est d’abord expliquée par une analogie, un exemple résolu pas à pas, un piège classique et un repère mémo.</p>',
      '    <p>Chaque chapitre propose ensuite <strong>six exercices progressifs</strong> (grilles guidées puis études de cas togolaises complètes) ' +
      'vérifiés directement dans la page sans éditeur de code, suivis d’un <strong>QCM de 10 questions</strong> où chaque mauvaise réponse est réfutée.</p>'
    ].join('\n')),
    '  <h2>Programme du cours</h2>',
    '  <div class="toc">',
    toc,
    '  </div>',
    box('it', 'Ressources du cours', 'wrench', [
      '    <p>',
      '      <a class="btn" href="chapitres/chapitre1.html">' + ic('rocket') + ' Commencer le chapitre 1</a>',
      '      <a class="btn" href="chapitres/cartes.html">' + ic('cards') + ' Flashcards</a>',
      '      <a class="btn" href="chapitres/formules.html">' + ic('file') + ' Mémo droit</a>',
      '      <a class="btn" href="atelier.html">' + ic('book') + ' Atelier d’analyse</a>',
      '      <a class="btn" href="exercices/exercices.html">' + ic('blocks') + ' Cas pratiques &amp; synthèse</a>',
      '      <a class="btn" href="chapitres/simulateur-examen.html">' + ic('clipboard') + ' Examens blancs</a>',
      '    </p>'
    ].join('\n')),
    disclaimer(course)
  ].join('\n\n');

  return {
    'index.html': {
      title: 'Droit B1 — règles, sources, juridictions, contrats | Cours Interactif',
      description: course.description,
      active: null,
      body
    }
  };
}

/* ======================== Sommaire ======================== */

function sommaire(course, chapterList) {
  const toc = chapterList.map(chapitre => {
    const lock = chapitre.free
      ? '<br><span class="locknote">Accès libre</span>'
      : '<br><span class="locknote">' + ic('lock') + ' B1 et plus</span>';
    return '    <a class="toc__item" href="chapitres/chapitre' + chapitre.n + '.html"><span class="toc__n">' + chapitre.n +
      '</span><span><span class="toc__t">' + chapitre.title + '</span><br><span class="toc__d">' + chapitre.toc + '</span>' +
      lock + '</span></a>';
  }).join('\n');

  const body = [
    crumb(course, [{ href: 'index.html', label: course.brand }, { label: 'Sommaire' }]),
    '  <h1>Sommaire du cours</h1>',
    '  <p class="lead">' + chapterList.length + ' chapitres, du vocabulaire de la règle de droit jusqu’à la ' +
    'responsabilité contractuelle et délictuelle. Le chapitre 1 est en accès libre ; les suivants requièrent un compte de ' +
    'niveau B1 ou supérieur (et un abonnement actif).</p>',
    '  <p>Chaque chapitre se termine par <strong>six exercices et études de cas méthodologiques</strong> à compléter ' +
    'dans la page : vous remplissez votre grille d’analyse (appariements, choix fermés ou réponses courtes), puis elle est vérifiée localement selon des critères précis. ' +
    'L’<a href="atelier.html">atelier d’analyse</a> permet de vous entraîner librement sur une grille vierge.</p>',
    '  <div class="toc">',
    toc,
    '  </div>',
    '  <h2>Ressources transverses</h2>',
    '  <div class="toc">',
    '    <a class="toc__item" href="chapitres/cartes.html"><span class="toc__n">' + ic('cards') + '</span><span><span class="toc__t">Cartes de révision</span><br><span class="toc__d">Toutes les notions clés des ' + chapterList.length + ' chapitres, à retourner pour s’auto-tester.</span></span></a>',
    '    <a class="toc__item" href="chapitres/formules.html"><span class="toc__n">' + ic('file') + '</span><span><span class="toc__t">Mémo droit</span><br><span class="toc__d">La règle de droit, les sources, la pyramide des normes, les juridictions, la personnalité, la loi dans le temps et le contrat.</span></span></a>',
    '    <a class="toc__item" href="exercices/exercices.html"><span class="toc__n">' + ic('blocks') + '</span><span><span class="toc__t">Cas pratiques &amp; dossier de synthèse</span><br><span class="toc__d">Entraînement gradué et dossier de synthèse transversal sur les six chapitres du support togolais.</span></span></a>',
    '    <a class="toc__item" href="atelier.html"><span class="toc__n">' + ic('book') + '</span><span><span class="toc__t">Atelier d’analyse</span><br><span class="toc__d">Compléter et vérifier des grilles d’analyse juridique directement dans la page.</span></span></a>',
    '    <a class="toc__item" href="chapitres/simulateur-examen.html"><span class="toc__n">' + ic('clipboard') + '</span><span><span class="toc__t">Examens blancs</span><br><span class="toc__d">Deux sujets chronométrés proches de l’épreuve, avec corrigés détaillés et QCM final.</span></span></a>',
    '  </div>',
    chnav({ href: 'index.html', label: 'Accueil du cours' }, { href: 'chapitres/chapitre1.html', label: 'Commencer le chapitre 1' })
  ].join('\n\n');

  return {
    'sommaire.html': {
      title: 'Sommaire — ' + course.brand,
      description: 'Sommaire du cours de Droit B1 : ' + chapterList.length +
        ' chapitres, études de cas d’application, flashcards, mémo et examens blancs.',
      active: 'sommaire',
      body
    }
  };
}

/* ======================== Atelier ======================== */

function atelier(course) {
  const body = [
    crumb(course, [{ href: 'index.html', label: course.brand }, { href: 'sommaire.html', label: 'Sommaire' }, { label: 'Atelier' }]),
    '  <h1>Atelier d’analyse juridique</h1>',
    '  <p class="lead">Un espace de brouillon structuré dans la page pour rédiger vos grilles d’analyse juridique : qualifier une règle, classer des normes dans la pyramide ou vérifier les quatre conditions d’un contrat.</p>',
    box('objectifs', 'Comment fonctionne l’atelier d’analyse', 'target', [
      '    <ul>',
      '      <li><strong>Aucun éditeur de code</strong> : vous rédigez des réponses structurées en français, cas par cas.</li>',
      '      <li><strong>Vérifier</strong> contrôle la structure de votre grille d’analyse directement sur votre navigateur.</li>',
      '      <li><strong>Expliquer mon erreur</strong> vous aide à comprendre pourquoi une qualification juridique pose problème, sans donner la réponse à votre place.</li>',
      '      <li>Vos brouillons sont conservés localement dans votre navigateur, par exercice et par cours.</li>',
      '    </ul>'
    ].join('\n')),
    '  <h2>Zone libre — brouillon de qualification</h2>',
    [
      '<div class="lab" data-lab',
      '     data-language="analyse"',
      '     data-height="320"',
      '     data-languages="1"',
      '     data-stdin="">',
      '  <script type="text/plain" data-lab-starter># Zone libre : appliquez la méthode juridique du cours.',
      '# Rédigez votre qualification sous chaque bloc ci-dessous.',
      '',
      '[Cas 1 — Hiérarchie des normes]',
      '# Données : Conflit entre un décret et une loi votée par le Parlement',
      'La loi l’emporte (bloc de légalité supérieur au bloc réglementaire)',
      '',
      '[Cas 2 — Application de la loi dans le temps]',
      '# Données : Loi parue au Journal officiel le 03/09/2025',
      'Jour franc : 04/09/2025 — Entrée en vigueur : 05/09/2025',
      '</script>',
      '  <div class="lab__head">',
      '    <h3 class="lab__title">Zone libre — grille d’analyse juridique</h3>',
      '    <div class="lab__meta">',
      '      <span class="lab__lang">' + ic('book') + ' Étude de cas</span>',
      '    </div>',
      '  </div>',
      '  <div class="lab__body">',
      '    <p class="lab__goal"><strong>Objectif :</strong> s’entraîner librement à poser une qualification juridique en trois temps : identifier les faits, citer la règle du cours, conclure nettement.</p>',
      '    <div class="lab__brief">',
      '      <p>Utilisez cette zone pour rédiger vos propres cas pratiques tirés des six chapitres : distinction règle de droit / mesure individuelle, pyramide C-T-L-R, routage entre TPI, Cour d’Appel et Cour Suprême, calcul du jour franc ou contrôle C-C-O-C d’un contrat.</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n'),
    '  <h2>Méthode de rédaction d’un cas pratique</h2>',
    box('pitfall', 'Les trois réflexes qui évitent les erreurs d’examen', 'warning', [
      '    <ul>',
      '      <li><strong>Qualifier avant de conclure</strong> : vérifiez les critères cumulatifs (G-A-O-C pour la règle de droit, I-I-E pour la force majeure, C-C-O-C pour le contrat).</li>',
      '      <li><strong>Poser les dates dans l’ordre</strong> : parution (J) → jour franc (J+1) → vigueur (J+2), puis trier chaque situation (antérieure achevée / créée après).</li>',
      '      <li><strong>Distinguer le vocabulaire proche</strong> : absence vs disparition, dol vs erreur, nullité relative vs absolue, abrogation vs nullité.</li>',
      '    </ul>'
    ].join('\n')),
    '  <h2>Ensuite</h2>',
    '  <p>Les ' + course.chapters.length + ' chapitres contiennent chacun six exercices progressifs (grilles guidées puis études de cas togolaises) corrigés automatiquement dans la page.</p>',
    chnav({ href: 'sommaire.html', label: 'Sommaire' }, { href: 'chapitres/chapitre1.html', label: 'Chapitre 1 — Généralités' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'atelier.html': {
      title: 'Atelier d’analyse juridique | ' + course.brand,
      description: 'Atelier d’analyse du cours de Droit B1 : grilles structurées dans le navigateur pour qualifier des situations juridiques sans éditeur de code.',
      active: 'atelier',
      body
    }
  };
}

/* ======================== Cartes ======================== */

function cartes(course, chapterList) {
  const modules = chapterList.map(chapitre => ({
    title: 'Module ' + chapitre.n + ' — ' + chapitre.title,
    items: chapitre.flashcards
  }));

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Cartes' }]),
    '  <h1>Cartes de révision</h1>',
    '  <p class="lead">Cliquez sur une carte pour révéler la réponse. Objectif : répondre sans hésiter, dans les ' +
    'deux sens. Revenez à J+1, J+3, J+7 pour ancrer durablement.</p>',
    cards(modules),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: 'formules.html', label: 'Mémo droit' })
  ].join('\n\n');

  return {
    'chapitres/cartes.html': {
      title: 'Cartes de révision — ' + course.brand,
      description: 'Flashcards de révision du cours de Droit B1 : notions clés des ' +
        chapterList.length + ' chapitres.',
      active: 'cartes',
      body
    }
  };
}

/* ======================== Mémo ======================== */

function formules(course) {
  const bloc = (titre, html) => '  <h2>' + titre + '</h2>\n' + html;

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Mémo' }]),
    '  <h1>Mémo droit</h1>',
    '  <p class="lead">Les règles essentielles des six chapitres sur une page, dans l’ordre d’un raisonnement juridique.</p>',

    bloc('1. Qualifier : objectif, subjectif, règle, sanctions, branches', [
      '<pre><code>droit objectif    : ensemble des règles générales (code civil, droit du travail)\n',
      'droits subjectifs : prérogatives reconnues à un sujet (propriété, vote, image)\n',
      'Carbonnier (p. 10) : « si le droit nous permet de faire quelque chose, nous avons le droit de le faire »\n',
      '\n',
      'règle de droit    = générale + abstraite + obligatoire + coercitive (G-A-O-C)\n',
      'sanctions (P-C-A-D) : pénales / civiles / administratives / disciplinaires\n',
      'branches          : droit public (État, fiscal, pénal) / droit privé (civil, commercial, travail)</code></pre>',
      '<p>Une décision visant une personne nommée n’est pas une règle : la généralité manque (mesure individuelle).</p>'
    ].join('\n')),

    bloc('2. Sources et pyramide des normes (C-T-L-R)', [
      '<pre><code>sources directes   : loi, coutume (matériel + psychologique ; la loi prime)\n',
      'sources indirectes : jurisprudence (décisions concordantes), doctrine (écrits)\n',
      '\n',
      'loi (A-P-P-J) : adoption → promulgation → publication → jour franc (24 h)\n',
      '                « nul n’est censé ignorer la loi »\n',
      '\n',
      'Constitution (Ve République 2024)  — bloc de constitutionnalité\n',
      '  &gt; Traités ratifiés               — bloc de conventionnalité\n',
      '    &gt; Lois (organiques, ordinaires)— bloc de légalité\n',
      '      &gt; Règlements (décrets, arrêtés) — bloc réglementaire</code></pre>',
      '<p>En cas de conflit, la norme supérieure l’emporte.</p>'
    ].join('\n')),

    bloc('3. Justice togolaise : principes et juridictions (loi N° 2019-015)', [
      '<pre><code>« nul ne peut se faire justice » : juger est un service public de l’État\n',
      '  seule riposte encadrée sans juge : légitime défense\n',
      '\n',
      '1. séparation des pouvoirs (Montesquieu, inamovibilité, CSM)\n',
      '2. égalité de tous devant la loi (article 2 de la Constitution togolaise)\n',
      '3. double degré de juridiction (rattrapage des erreurs des premiers juges)\n',
      '\n',
      'TPI (1er degré, civil/pénal) → Cour d’Appel (2e degré, faits + droit) → Cour Suprême (droit seul)\n',
      'juridictions spécialisées : compétences sur des matières déterminées</code></pre>',
      '<p>Il n’existe pas de troisième instance sur les faits : la Cour Suprême vérifie uniquement le droit.</p>'
    ].join('\n')),

    bloc('4. Personnalité juridique', [
      '<pre><code>personne physique : naissance → décès (support, p. 45–47)\n',
      '  exception : enfant simplement conçu (dans son intérêt : succession, assurance)\n',
      '  absence : sans nouvelles 05 ans (p. 47, attente) | disparition : décès probable (naufrage, crash)\n',
      '\n',
      'personne morale : groupement reconnu par la loi (patrimoine propre distinct)\n',
      '  droit public : État, collectivités publiques (communes), établissements publics (universités)\n',
      '  droit privé  : sociétés commerciales (SARL), associations, fondations</code></pre>',
      '<p>Chaîne : personnalité → capacité → contrat.</p>'
    ].join('\n')),

    bloc('5. Application de la loi dans le temps et abrogation', [
      '<pre><code>article 2 du Code civil : « la loi ne dispose que pour l’avenir ; elle n’a point d’effet rétroactif »\n',
      '\n',
      'situation éteinte avant la loi nouvelle → loi ancienne (non-rétroactivité)\n',
      'situation créée après la vigueur        → loi nouvelle (effet immédiat, p. 30)\n',
      '\n',
      'abrogation : fin de la force obligatoire pour l’avenir (effets passés acquis)\n',
      '  expresse : énoncée par le texte nouveau\n',
      '  tacite   : disposition nouvelle incompatible avec l’ancienne</code></pre>',
      '<p>Le jour franc court depuis la parution au Journal officiel, jamais depuis la promulgation.</p>'
    ].join('\n')),

    bloc('6. Contrat et responsabilités', [
      '<pre><code>validité (C-C-O-C) : capacité + consentement + objet (certain et licite) + cause (licite)\n',
      '  objet ou cause illicites → nullité absolue (ordre public, tout intéressé)\n',
      '\n',
      'vices du consentement (E-D-V) : erreur, dol, violence → nullité relative (seule la victime)\n',
      'lésion : sanctionnée seulement dans les cas prévus par la loi\n',
      '\n',
      'inexécution → exécution forcée et/ou dommages-intérêts\n',
      'force majeure (I-I-E : imprévisible + irrésistible + extérieur) → dispense\n',
      'contrat entre les parties → responsabilité contractuelle | sans contrat → délictuelle</code></pre>',
      '<p>Une simple difficulté économique ne constitue pas une force majeure.</p>'
    ].join('\n')),

    chnav({ href: 'cartes.html', label: 'Cartes' }, { href: 'simulateur-examen.html', label: 'Examens blancs' })
  ].join('\n\n');

  return {
    'chapitres/formules.html': {
      title: 'Mémo droit — ' + course.brand,
      description: 'Mémo du cours de Droit B1 (droit togolais) : règle de droit, sanctions, sources, pyramide des normes, ' +
        'juridictions togolaises, personnalité juridique, loi dans le temps et contrats sur une page.',
      active: 'formules',
      body
    }
  };
}

/* ======================== Examens blancs ======================== */

function examens(course) {
  const sujets = [
    {
      title: 'Examen blanc n°1',
      intro: 'Sujet type épreuve — généralités, sources, hiérarchie et loi dans le temps.',
      items: [
        {
          num: 'Exercice 1',
          badge: '/5 — Règle de droit',
          text: 'Qualifier les trois énoncés : (a) « les commerçants doivent tenir une comptabilité » ; (b) « l’entreprise X est fermée par arrêté » ; (c) « on doit honorer ses parents ». Justifier avec les caractères de la règle de droit.',
          sol: '(a) <strong>règle de droit</strong> : générale et abstraite (vise tous les commerçants), obligatoire et coercitive (sanction étatique). (b) <strong>mesure individuelle</strong> : vise une entreprise nommée, la généralité manque. (c) <strong>règle morale</strong> : générale mais sans sanction étatique — pas de coercition.'
        },
        {
          num: 'Exercice 2',
          badge: '/5 — Chronologie et abrogation',
          text: 'Une loi est votée le 1er septembre, promulguée le 2 et paraît au Journal officiel le 3. Dater l’entrée en vigueur et expliquer la maxime qui s’y rattache. Une loi qui déclare supprimer explicitement une disposition ancienne : quel type d’abrogation ?',
          sol: 'Parution le 3, jour franc le 4 (24 h), <strong>entrée en vigueur le 5</strong>. Maxime : « nul n’est censé ignorer la loi » — passé le jour franc, chacun est réputé la connaître. Abrogation énoncée explicitement : <strong>expresse</strong> (si elle résulte d’une incompatibilité sans citation : tacite).'
        },
        {
          num: 'Exercice 3',
          badge: '/5 — Hiérarchie des normes',
          text: 'Un décret contient une règle contraire à une loi ; une loi est contraire à un traité ratifié ; un traité est contraire à la Constitution. Résoudre chaque conflit en citant le bloc de la pyramide concerné.',
          sol: 'Décret contraire à la loi : la <strong>loi</strong> l’emporte (bloc de légalité > bloc réglementaire). Loi contraire au traité : le <strong>traité</strong> l’emporte (bloc de conventionnalité > bloc de légalité). Traité contraire à la Constitution : la <strong>Constitution</strong> l’emporte (sommet, bloc de constitutionnalité).'
        },
        {
          num: 'Exercice 4',
          badge: '/5 — Loi dans le temps',
          text: 'La loi N entre en vigueur le jour 10. Deux situations : (a) née le 2, achevée le 8 ; (b) créée le 12. Quelle loi s’applique à chacune selon le support (p. 29–30) ? Justifier.',
          sol: '(a) née antérieurement et achevée avant la vigueur → <strong>loi ancienne</strong> (non-rétroactivité). (b) créée postérieurement → <strong>loi nouvelle</strong> (effet immédiat). Article 2 du Code civil : « la loi ne dispose que pour l’avenir ; elle n’a point d’effet rétroactif ».'
        }
      ]
    },
    {
      title: 'Examen blanc n°2 — variante',
      intro: 'Sujet orienté juridictions togolaises, personnalité juridique, sources et abrogation (strictement conforme au support PDF, p. 8–49).',
      items: [
        {
          num: 'Exercice 1',
          badge: '/5 — Juridictions togolaises',
          text: 'Un justiciable perd son procès au TPI de Lomé ; un autre conteste en droit un arrêt de la Cour d’Appel ; un troisième s’est fait justice lui-même. Analyser les trois situations avec les principes du cours.',
          sol: 'Le perdant au TPI peut <strong>faire appel</strong> devant la Cour d’Appel (double degré de juridiction : réexamen complet du litige). Contre l’arrêt d’appel sur une question de droit, la partie peut saisir la <strong>Cour Suprême</strong> (juge suprême, p. 42). Celui qui s’est fait justice viole « nul n’a le droit de se faire justice » (p. 38) : juger appartient à l’État.'
        },
        {
          num: 'Exercice 2',
          badge: '/5 — Personnalité juridique',
          text: 'Un père décédé avait contracté une assurance au profit de son enfant à naître ; une personne est sans nouvelles depuis six ans ; un pêcheur a disparu en mer lors d’un naufrage. Statuer dans les trois cas (support, p. 46–47).',
          sol: 'L’enfant <strong>simplement conçu</strong> est réputé avoir la personnalité dès sa conception, dans son intérêt (p. 46) : il bénéficie de l’assurance et de la succession. La personne sans nouvelles depuis six ans est en situation d’<strong>absence</strong> (délai de 05 ans, p. 47). Le pêcheur dont le corps est introuvable après un naufrage est en situation de <strong>disparition</strong> (décès probable, p. 47).'
        },
        {
          num: 'Exercice 3',
          badge: '/5 — Branches du droit et sanctions',
          text: 'Classer dans le droit public ou le droit privé (support, p. 15–19) : les finances publiques, le droit fiscal, le droit commercial et le droit du travail ; puis distinguer amende pénale et dommages-intérêts (p. 12).',
          sol: '<strong>Droit public</strong> : finances publiques, droit fiscal. <strong>Droit privé</strong> : droit commercial, droit du travail. L’amende est une <strong>sanction pénale</strong> ; les dommages-intérêts versés aux victimes sont une <strong>sanction civile</strong>.'
        },
        {
          num: 'Exercice 4',
          badge: '/5 — Abrogation et personnes morales',
          text: 'Une loi nouvelle introduit une disposition incompatible avec un article ancien sans le citer. Quelle abrogation opère (p. 28) ? Puis classer un établissement public et une association à caractère désintéressé (p. 48–49).',
          sol: 'Incompatibilité sans mention explicite : <strong>abrogation tacite</strong> (anéantissement pour l’avenir, p. 28). Établissement public : <strong>personne morale de droit public</strong> (p. 48). Association à caractère désintéressé : <strong>personne morale de droit privé</strong> (p. 49).'
        }
      ]
    }
  ];

  const itemHtml = (item) => [
    '  <div class="item">',
    '    <div class="item__head"><span class="item__num">' + item.num + '</span><span class="badge">' + item.badge + '</span></div>',
    '    <p>' + item.text + '</p>',
    '    <details><summary>Corrigé</summary><div class="sol">' + item.sol + '</div></details>',
    '  </div>'
  ].join('\n');

  const mastery = [
    { stem: 'Le droit de vote est…', opts: ['une règle de droit', 'un droit subjectif', 'une sanction', 'une coutume'], correct: 1, exp: 'Prérogative reconnue à un sujet de droit (support, p. 10).' },
    { stem: 'La règle de droit est…', opts: ['générale et coercitive', 'individuelle et facultative', 'morale et religieuse', 'secrète et personnelle'], correct: 0, exp: 'Générale, abstraite, obligatoire et coercitive (support, p. 11).' },
    { stem: 'Le jour franc court depuis…', opts: ['le vote', 'la promulgation', 'la parution au Journal officiel', 'la signature d’un maire'], correct: 2, exp: '24 h après la parution, puis la loi entre en vigueur le lendemain (support, p. 26–27).' },
    { stem: 'Dans la pyramide des normes, les traités ratifiés viennent…', opts: ['au-dessus des lois', 'sous les règlements', 'au-dessus de la Constitution', 'sous les arrêtés municipaux'], correct: 0, exp: 'Constitution > traités > lois > règlements (support, p. 36).' },
    { stem: 'Au Togo, le premier degré de juridiction de droit commun est…', opts: ['la Cour Suprême', 'le TPI', 'la Cour d’Appel', 'le Conseil Supérieur de la Magistrature'], correct: 1, exp: 'Les TPI sont les juridictions de droit commun de premier degré (support, p. 42).' },
    { stem: 'La personnalité physique se perd au…', opts: ['divorce', 'décès', 'déménagement', 'changement d’emploi'], correct: 1, exp: 'Le décès marque la fin de la personnalité juridique (support, p. 47).' },
    { stem: 'La disparition suppose…', opts: ['sans nouvelles pendant cinq ans sans accident', 'corps introuvable et décès probable (naufrage, crash)', 'une amende pénale impayée', 'un simple retard de voyage'], correct: 1, exp: 'Circonstances accidentelles rendant le décès probable ; l’absence vise le délai de 05 ans (support, p. 47).' },
    { stem: 'Une situation créée postérieurement à l’entrée en vigueur d’une loi nouvelle…', opts: ['reste sous l’ancienne loi', 'passe sous la loi nouvelle par effet immédiat', 'est annulée automatiquement', 'échappe à toute loi'], correct: 1, exp: 'Effet immédiat de la loi nouvelle sur toutes les situations créées postérieurement (support, p. 30).' },
    { stem: 'Une disposition nouvelle incompatible avec un article ancien non cité entraîne…', opts: ['une abrogation expresse', 'une abrogation tacite', 'une rétroactivité', 'une coutume'], correct: 1, exp: 'Abrogation tacite ou implicite par incompatibilité (support, p. 28).' },
    { stem: 'Une association à caractère désintéressé est classée par le support (p. 49) parmi…', opts: ['les personnes morales de droit public', 'les personnes morales de droit privé', 'les personnes physiques', 'les juridictions spécialisées'], correct: 1, exp: 'Associations à caractère désintéressé, sociétés commerciales et entreprises privées : droit privé (p. 49).' }
  ];

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Examens' }]),
    '  <h1>Simulateur d’examen</h1>',
    '  <p class="lead">Deux sujets blancs chronométrés, dans l’esprit de l’épreuve (durée 2 h, /20). ' +
    'Réalisez-les <strong>sans regarder</strong> les corrigés, puis corrigez-vous avec exigence.</p>',
    [
      '  <div class="box box--method" data-timer data-minutes="120">',
      '    <div class="box__title">' + ic('clock') + ' Chronomètre d’examen — 2 h</div>',
      '    <p>Lancez le chrono quand vous commencez un sujet. Ne consultez le corrigé qu’à la fin. ' +
      '<strong>Réservez 15 min de relecture</strong> : qualifications exactes, dates calculées, blocs de la pyramide cités, nullités distinguées.</p>',
      '    <p><button class="btn btn--primary" data-start>' + ic('play') + ' Démarrer le chrono</button>',
      '       <span data-clock style="font-weight:800;font-size:1.1rem;margin-left:12px">120:00</span></p>',
      '  </div>'
    ].join('\n'),
    sujets.map(sujet => '  <h2>' + sujet.title + '</h2>\n\n  <p class="lead">' + sujet.intro + '</p>\n\n' +
      sujet.items.map(itemHtml).join('\n\n')).join('\n\n'),
    '  <h2>QCM final — toutes notions</h2>',
    '  ' + qcm(mastery, { mastery: true, secure: true }),
    box('method', 'Barème de maîtrise', 'compass', '    ' + bands([
      { cls: 'low', text: '&lt; 50 % — reprenez les chapitres concernés avant un nouveau sujet.' },
      { cls: 'mid', text: '50–69 % — refaites les exercices des chapitres faibles.' },
      { cls: 'good', text: '70–94 % — bon niveau, ciblez la pyramide des normes et les nullités.' },
      { cls: 'top', text: '≥ 95 % — niveau de maîtrise recherché avant l’épreuve.' }
    ])),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: '../exercices/exercices.html', label: 'Cas pratiques & synthèse' }),
    disclaimer(course, 'Sujets construits d’après le support « Introduction au Droit » (B1 IT, cdp MILILA 2026). ')
  ].join('\n\n');

  return {
    'chapitres/simulateur-examen.html': {
      title: 'Examens blancs — ' + course.brand,
      description: 'Examens blancs du cours de Droit B1 (droit togolais) : sujets chronométrés sur la règle de droit, les ' +
        'sources, la hiérarchie des normes, les juridictions, la personnalité et les contrats.',
      active: 'examen',
      body
    }
  };
}

/* ======================== Cas pratiques & synthèse (100 % droit togolais) ======================== */

function exercices(course) {
  const item = (badge, cls, intro, solutions) => [
    '  <div class="item">',
    '    <div class="item__head"><span class="badge badge--' + cls + '">' + badge + '</span></div>',
    '    <ol>',
    intro.map(line => '      <li>' + line + '</li>').join('\n'),
    '    </ol>',
    '    <details><summary>Corrections &amp; analyses juridiques détaillées</summary><div class="sol">' + solutions + '</div></details>',
    '  </div>'
  ].join('\n');

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Cas pratiques' }]),
    '  <h1>Cas pratiques supplémentaires &amp; dossier de synthèse</h1>',
    '  <p class="lead">Un entraînement gradué strictement aligné sur les six chapitres du support d’introduction au droit togolais, suivi d’un dossier de synthèse transversal.</p>',

    '  <h2>Entraînement rapide (acquisition)</h2>',
    item('Échauffement', 'n1', [
      'Distinguer droit objectif et droits subjectifs à l’aide de la formule de Jean Carbonnier.',
      'Ordonner les quatre blocs de la pyramide des normes : constitutionnalité, conventionnalité, légalité, réglementaire.',
      'Dater le début et la fin de la personnalité juridique d’une personne physique et rappeler l’exception de l’enfant simplement conçu.',
      'Situer les trois juridictions de droit commun au Togo : TPI, Cour d’Appel et Cour Suprême.'
    ], [
      '<p><strong>1. Droit objectif / droits subjectifs :</strong> Le droit objectif rassemble les règles générales et obligatoires qui gouvernent la société ; les droits subjectifs sont les prérogatives qu’il reconnaît à une personne (propriété, vote, image). Carbonnier (support, p. 10) : « si le droit (objectif) nous permet de faire quelque chose, nous avons le droit (subjectif) de le faire ».</p>',
      '<p><strong>2. Pyramide des normes (C-T-L-R) :</strong> Constitution (Ve République, 2024), traités et accords internationaux ratifiés, lois (organiques, ordinaires, ordonnances), règlements (décrets et arrêtés).</p>',
      '<p><strong>3. Personnalité juridique :</strong> Acquise à la naissance, perdue au décès (support, p. 45–47) ; par exception, elle remonte à la conception uniquement dans l’intérêt de l’enfant (succession, assurance du père décédé, p. 46).</p>',
      '<p><strong>4. Juridictions togolaises (loi N° 2019-015) :</strong> TPI au 1er degré (civil et pénal), Cour d’Appel au 2e degré (réexamen complet du litige), Cour Suprême (juge suprême en civil, pénal et administratif qui vérifie le droit, pas les faits).</p>'
    ].join('\n')),

    '  <h2>Application</h2>',
    item('Application', 'n2', [
      'Vérifier les quatre conditions de validité du contrat enseignées dans le cours (C-C-O-C : capacité, consentement, objet, cause).',
      'Distinguer les trois vices du consentement (erreur, dol, violence), leur sanction et le régime de la lésion.',
      'Statuer sur deux situations autour de l’entrée en vigueur d’une loi nouvelle (antérieure achevée vs créée postérieurement) selon l’article 2 du Code civil (p. 29–30).',
      'Différencier abrogation expresse, abrogation tacite et maintien en vigueur d’un article ancien.'
    ], [
      '<p><strong>1. Validité du contrat (complément hors programme, Ch. 6) :</strong> Capacité des parties, consentement libre et éclairé, objet certain et licite, cause licite.</p>',
      '<p><strong>2. Vices du consentement (complément hors programme, Ch. 6) :</strong> Erreur, dol, violence → nullité relative (seule la victime peut agir).</p>',
      '<p><strong>3. Loi dans le temps (support, p. 26–30) :</strong> Parution + jour franc de 24 h → vigueur le lendemain. Situation antérieure achevée → loi ancienne (non-rétroactivité) ; situation créée postérieurement → loi nouvelle (effet immédiat).</p>',
      '<p><strong>4. Abrogation :</strong> Expresse (énoncée par le texte nouveau), tacite (incompatibilité sans citation), ou maintien si l’article n’est ni cité ni contredit. Elle agit uniquement pour l’avenir.</p>'
    ].join('\n')),

    '  <h2>Raisonnement transversal</h2>',
    item('Raisonnement', 'n3', [
      'Un arrêté municipal contredit une loi ordinaire promulguée et parue depuis un mois : quelle norme le juge du TPI de Lomé applique-t-il ?',
      'Un créancier impayé saisit lui-même le matériel de son débiteur puis conteste le jugement du TPI qui le condamne : quelle règle a-t-il violée et quelle juridiction saisit-il pour faire réexaminer le litige ?',
      'Une société commerciale (SARL) signe un bail régulier ; son gérant est-il engagé personnellement sur son patrimoine privé ?',
      'Un transporteur ne livre pas à temps en raison d’une crue exceptionnelle non annoncée coupant la route dix jours ; un autre livreur renverse un piéton inconnu : comparer les deux régimes.'
    ], [
      '<p><strong>1. Conflit de normes :</strong> La loi est entrée en vigueur après le jour franc (24 h suivant sa parution). Elle appartient au bloc de légalité, supérieur au bloc réglementaire de l’arrêté municipal : le juge applique la loi.</p>',
      '<p><strong>2. Justice privée et double degré :</strong> Le créancier a violé la maxime « nul ne peut se faire justice » (juger appartient à l’État). Pour contester le jugement du TPI de Lomé, il exerce son appel devant la Cour d’Appel de Lomé (double degré de juridiction).</p>',
      '<p><strong>3. Personne morale privée :</strong> La SARL est une personne morale de droit privé dotée d’un patrimoine propre distinct de celui de ses membres : le bail engage la société elle-même, non le gérant personnellement (sauf faute détachable).</p>',
      '<p><strong>4. Force majeure vs délictuelle :</strong> La crue imprévisible, irrésistible et extérieure (I-I-E) constitue une force majeure dispensant le transporteur contractuel ; l’accident causé à un piéton inconnu (sans contrat) relève de la responsabilité délictuelle (dommages-intérêts).</p>'
    ].join('\n')),

    '  <h2>Dossier de synthèse — Le cabinet juridique de Lomé</h2>',
    box('situation', 'Cahier des charges du dossier transversal', 'play', [
      '    <p>Vous assistez un avocat au barreau de Lomé sur quatre dossiers ouverts le même jour : un litige de marché (règle de droit et sanctions), un conflit entre un arrêté local et une loi (hiérarchie des normes et jour franc), une succession incluant un enfant conçu et un parent sans nouvelles (personnalité juridique), et une inexécution de livraison (contrat, force majeure et responsabilité).</p>'
    ].join('\n')),
    box('objectifs', 'Compétences du support mobilisées', 'target', [
      '    <ol>',
      '      <li><strong>Qualification initiale (Ch. 1 &amp; 2) :</strong> Distinguer règle de droit, morale et mesure individuelle ; appliquer la pyramide C-T-L-R et le jour franc.</li>',
      '      <li><strong>Orientation procédurale (Ch. 3) :</strong> Vérifier le respect de l’interdiction de la justice privée et router chaque affaire entre TPI, Cour d’Appel et Cour Suprême.</li>',
      '      <li><strong>Sujets et temps (Ch. 4 &amp; 5) :</strong> Qualifier personnes physiques/morales, absence/disparition, enfant conçu, non-rétroactivité, effet immédiat et abrogation.</li>',
      '      <li><strong>Contrats et responsabilités (Ch. 6) :</strong> Contrôler C-C-O-C, qualifier erreur/dol/violence, tester I-I-E et trancher entre responsabilité contractuelle et délictuelle.</li>',
      '    </ol>'
    ].join('\n')),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: '../chapitres/simulateur-examen.html', label: 'Examens blancs' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'exercices/exercices.html': {
      title: 'Cas pratiques &amp; dossier de synthèse — ' + course.brand,
      description: 'Cas pratiques supplémentaires et dossier de synthèse du cours de Droit B1 (droit togolais) : règle de droit, pyramide des normes, juridictions, personnalité, loi dans le temps et contrats.',
      active: 'exercices',
      body
    }
  };
}

/* ======================== Assemblage V2 ======================== */

function stripTags(html) {
  return String(html || '').replace(/<[^>]+>/g, '').trim();
}

function toV2Chapter(ch, next) {
  const questions = (ch.qcm || ch.questions || []).map(q => ({
    id: q.id,
    stem: q.stem || q.q,
    opts: q.opts,
    answer: q.answer !== undefined ? q.answer : q.correct,
    exp: q.exp,
    refutations: q.refutations,
    notions: q.notions
  }));

  const memo = Array.isArray(ch.memo)
    ? {
        items: ch.memo
          .filter(m => m.notion !== 'Pièges')
          .map(m => ({ term: m.notion, line: m.line, example: m.example || '' })),
        pitfalls: (ch.blocks || []).map(b => stripTags(b.pitfall && b.pitfall.symptom)).filter(Boolean)
      }
    : ch.memo;

  const nextLabel = next
    ? 'passez au chapitre ' + next.n + ' « ' + next.title + ' ».'
    : 'passez aux examens blancs et au dossier de synthèse.';

  const mastery = (Array.isArray(ch.mastery) && ch.mastery[0] && ch.mastery[0].cls)
    ? ch.mastery
    : [
        { cls: 'low', text: '&lt; 50 % — Reprenez les blocs de notions et refaites les grilles guidées avant de retenter le QCM.' },
        { cls: 'mid', text: '50–69 % — Relisez les pièges et la carte mémo puis retravaillez les études de cas semi-guidées.' },
        { cls: 'good', text: '70–94 % — Solide : vérifiez les nuances sur les études de cas autonomes.' },
        { cls: 'top', text: '≥ 95 % — Maîtrise atteinte — ' + nextLabel }
      ];

  const exercisesList = (ch.exercises || []).map(e => (e && e.contract ? e.contract : e));

  const objectives = (ch.objectives || []).map(o => Object.assign({}, o, {
    covers: (o.covers || []).map(id => String(id).replace(/^dr-c\d+-q(\d+)$/, 'q$1'))
  }));

  return Object.assign({}, ch, {
    objectives,
    memo,
    questions,
    mastery,
    exercises: exercisesList,
    next: next
      ? { href: 'chapitre' + next.n + '.html', label: 'Chapitre ' + next.n + ' — ' + next.title }
      : { href: 'simulateur-examen.html', label: 'Examens blancs' }
  });
}

function render(kit, course, chapterList) {
  const pages = {};
  const chaptersWithNav = chapterList.map((chapitre, index) => toV2Chapter(chapitre, chapterList[index + 1]));

  for (const chapitre of chaptersWithNav) {
    const body = kit.chapter(course, chapitre);
    pages['chapitres/chapitre' + chapitre.n + '.html'] = {
      title: 'Chapitre ' + chapitre.n + ' — ' + chapitre.title + ' | ' + course.brand,
      description: 'Chapitre ' + chapitre.n + ' du cours de Droit B1 (droit togolais) : ' + chapitre.toc +
        ' Théorie, exemples résolus, études de cas corrigées, QCM réfutés.',
      active: 'ch' + chapitre.n,
      dataChapter: chapitre.n,
      body
    };
  }

  Object.assign(pages, index(course, chapterList));
  Object.assign(pages, sommaire(course, chapterList));
  Object.assign(pages, atelier(course));
  Object.assign(pages, cartes(course, chapterList));
  Object.assign(pages, formules(course));
  Object.assign(pages, examens(course));
  Object.assign(pages, exercices(course));

  return pages;
}

module.exports = { render };

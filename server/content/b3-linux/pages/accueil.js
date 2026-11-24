/**
 * Pages « accueil », « sommaire » et « atelier » du cours « Linux B3 — Gestion des utilisateurs et des groupes ».
 */
'use strict';

const { ic, crumb, box } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Accueil ======================== */

function index(course, chapterList) {
  const totalExercises = chapterList.reduce((acc, ch) => acc + (Array.isArray(ch.exercises) ? ch.exercises.length : 0), 0);
  const totalQuestions = chapterList.reduce((acc, ch) => acc + (Array.isArray(ch.questions) ? ch.questions.length : 0), 0);

  const cardsHtml = chapterList.map(chapitre => [
    '    <article class="card">',
    '      <div class="card__head">',
    '        <span class="badge">' + (chapitre.n === 1 ? 'Accès libre' : 'Réservé B3 et plus') + '</span>',
    '        <span class="card__num">Chapitre ' + chapitre.n + '</span>',
    '      </div>',
    '      <h3 class="card__title"><a href="chapitres/chapitre' + chapitre.n + '.html">' + chapitre.title + '</a></h3>',
    '      <p class="card__desc">' + chapitre.toc + '</p>',
    '      <div class="card__foot">',
    '        <span class="card__time">' + ic('clock') + ' ' + (chapitre.time || '≈ 2 h 15') + '</span>',
    '        <span class="card__link">Étudier le chapitre ' + ic('arrow-right') + '</span>',
    '      </div>',
    '    </article>'
  ].join('\n')).join('\n');

  const body = [
    '  <header class="hero">',
    '    <div class="hero__badge"><span class="badge badge--glow">' + ic('terminal') + ' Niveau B3 • Gestion des utilisateurs, groupes, permissions, PAM &amp; sudo</span></div>',
    '    <h1 class="hero__title">' + course.brand + '</h1>',
    '    <p class="hero__subtitle">' + course.lead + '</p>',
    '    <div class="hero__actions">',
    '      <a class="btn btn--primary btn--lg" href="chapitres/chapitre1.html">' + ic('play') + ' Démarrer le cours</a>',
    '      <a class="btn btn--lg" href="sommaire.html">' + ic('layers') + ' Voir le sommaire</a>',
    '      <a class="btn btn--lg" href="atelier.html">' + ic('terminal') + ' Atelier d’audit</a>',
    '    </div>',
    '  </header>',
    '',
    '  <section class="statbar">',
    '    <div class="stat"><span class="stat__val">' + chapterList.length + '</span><span class="stat__lbl">Chapitres sourcés (14 diapos)</span></div>',
    '    <div class="stat"><span class="stat__val">' + totalExercises + '</span><span class="stat__lbl">Exercices (terminal simulé &amp; analyse)</span></div>',
    '    <div class="stat"><span class="stat__val">' + totalQuestions + '</span><span class="stat__lbl">Questions de QCM corrigées</span></div>',
    '    <div class="stat"><span class="stat__val">2</span><span class="stat__lbl">Examens blancs corrigés</span></div>',
    '  </section>',
    '',
    '  <h2>Parcours d’apprentissage</h2>',
    '  <div class="grid">' + cardsHtml + '</div>',
    '',
    '  <h2>Périmètre fidèle au support de cours</h2>',
    box('standard', 'Gestion des utilisateurs et des groupes sous Linux (14 diapositives)', [
      '<p>Ce cours couvre intégralement le support enseignant <em>Gestion des utilisateurs - L3.pptx</em> (14 diapositives) sans notions hors programme : chaque bloc pédagogique cite les diapositives correspondantes.</p>',
      '<p>Vous pratiquez les commandes de gestion de comptes et de droits dans un terminal simulé en mémoire (<code>useradd</code>, <code>usermod</code>, <code>groupadd</code>, <code>groupdel</code>, <code>id</code>, <code>groups</code>, <code>getent passwd</code>, <code>chmod</code>, <code>chown</code>, <code>chgrp</code>, <code>chage</code>, <code>passwd -l/-e</code>), et vous analysez sans simulation risquée les configurations avancées (<code>chmod g+s</code>, PAM <code>pam_pwquality.so</code>, <code>visudo</code> / <code>/etc/sudoers</code> et audit <code>awk</code>).</p>'
    ]),
    '',
    chnav(null, { href: 'chapitres/chapitre1.html', label: 'Commencer par le Chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'index.html': {
      title: course.brand + ' — Comptes, Permissions, PAM &amp; sudo',
      description: course.description,
      active: 'accueil',
      body
    }
  };
}

/* ======================== Sommaire ======================== */

function sommaire(course, chapterList) {
  const rows = chapterList.map(ch => [
    '    <tr>',
    '      <td><strong>Chapitre ' + ch.n + '</strong></td>',
    '      <td><a href="chapitres/chapitre' + ch.n + '.html"><strong>' + ch.title + '</strong></a></td>',
    '      <td>' + ch.toc + '</td>',
    '      <td><span class="badge">' + (ch.n === 1 ? 'Accès libre' : 'Réservé B3 et plus') + '</span></td>',
    '    </tr>'
  ].join('\n')).join('\n');

  const body = [
    '  <h1>Sommaire &amp; Plan d’Études — ' + course.brand + '</h1>',
    '  <p class="lead">Programme des ' + chapterList.length + ' chapitres alignés sur les 14 diapositives du support <em>Gestion des utilisateurs - L3.pptx</em>.</p>',
    '',
    '  <table class="table">',
    '    <thead>',
    '      <tr>',
    '        <th style="width:12%">Chapitre</th>',
    '        <th style="width:30%">Titre du cours</th>',
    '        <th style="width:43%">Programme &amp; Notions clés</th>',
    '        <th style="width:15%">Statut</th>',
    '      </tr>',
    '    </thead>',
    '    <tbody>',
    rows,
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>Ressources transversales &amp; Outils de révision</h2>',
    '  <div class="grid grid--3">',
    '    <div class="card">',
    '      <h3>' + ic('terminal') + ' Atelier d’audit</h3>',
    '      <p>Bac à sable Bash pour tester la commande d’audit <code>awk -F:</code> sur un extrait de <code>/etc/passwd</code> (Diapo 14).</p>',
    '      <a class="btn btn--sm" href="atelier.html">Ouvrir l’atelier</a>',
    '    </div>',
    '    <div class="card">',
    '      <h3>' + ic('file') + ' Cartes &amp; Mémento</h3>',
    '      <p>Flashcards et synthèse des commandes <code>useradd</code>, <code>usermod</code>, <code>chmod</code>, <code>chage</code>, PAM et <code>visudo</code>.</p>',
    '      <a class="btn btn--sm" href="chapitres/cartes.html">Consulter les cartes</a>',
    '    </div>',
    '    <div class="card">',
    '      <h3>' + ic('award') + ' Examens blancs</h3>',
    '      <p>Deux sujets corrigés avec barème détaillé couvrant les 14 diapositives du cours.</p>',
    '      <a class="btn btn--sm" href="chapitres/examens.html">Passer les examens</a>',
    '    </div>',
    '  </div>',
    '',
    chnav(
      { label: 'Accueil du cours', href: 'index.html' },
      { label: 'Chapitre 1 : Comptes utilisateurs, groupes et fichiers système', href: 'chapitres/chapitre1.html' }
    ),
    disclaimer()
  ].join('\n\n');

  return {
    'sommaire.html': {
      title: 'Sommaire — ' + course.brand,
      description: 'Plan complet des ' + chapterList.length + ' chapitres du cours Linux B3 — Gestion des utilisateurs et des groupes.',
      active: 'sommaire',
      body
    }
  };
}

/* ======================== Atelier Bac à Sable ======================== */

function atelier(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: 'index.html' },
    { label: 'Sommaire', href: 'sommaire.html' },
    { label: 'Atelier d’audit Linux' }
  ]);

  const body = [
    crumbs,
    '  <h1>Atelier Libre — Audit de /etc/passwd avec awk (Diapo 14)</h1>',
    '  <p class="lead">Testez librement le filtrage d’un extrait de <code>/etc/passwd</code> fourni sur l’entrée standard, comme recommandé à la Diapo 14 du support.</p>',
    '',
    '  <div class="lab" data-lab',
    '       data-language="shell"',
    '       data-height="360"',
    '       data-stdin="root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nalice:x:1000:1000:Alice Dubois:/home/alice:/bin/bash\nadmin123:x:1001:1001:Compte Test:/home/admin123:/bin/bash">',
    '    <script type="text/plain" data-lab-starter>#!/usr/bin/env bash\n# Diapo 14 : lister les logins humains (UID >= 1000) depuis /etc/passwd\nawk -F: \'$3 >= 1000 {print $1}\'\n</script>',
    '  </div>',
    '',
    '  <h2>Pistes d’expérimentation (Diapos 9 et 14)</h2>',
    '  <div class="grid grid-2">',
    '    <div class="card">',
    '      <h4>Afficher login, UID et shell</h4>',
    '      <p>Modifiez le bloc <code>{print $1}</code> pour afficher aussi l’UID (<code>$3</code>) et le shell de connexion (<code>$7</code>).</p>',
    '    </div>',
    '    <div class="card">',
    '      <h4>Repérer les comptes système</h4>',
    '      <p>Inversez la condition en <code>$3 &lt; 1000</code> pour isoler les comptes système comme <code>root</code> et <code>www-data</code>.</p>',
    '    </div>',
    '  </div>',
    '',
    chnav({ href: 'sommaire.html', label: 'Sommaire du cours' }, { href: 'chapitres/chapitre1.html', label: 'Démarrer le Chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'atelier.html': {
      title: 'Atelier d’audit — ' + course.brand,
      description: 'Bac à sable interactif pour expérimenter le filtrage d’audit sur /etc/passwd (Diapo 14).',
      active: 'atelier',
      body
    }
  };
}

module.exports = { index, sommaire, atelier };

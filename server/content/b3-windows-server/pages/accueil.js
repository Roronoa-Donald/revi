/**
 * Pages « accueil », « sommaire » et « atelier » du cours « Windows Server B3 ».
 * Alignées strictement sur Support de cours Module 1 .pdf (16 p.), Module 2.pdf (20 p.) et Module 3.pdf (15 p.).
 */
'use strict';

const { ic, crumb, box } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Accueil ======================== */

function index(course, chapterList) {
  const totalEx = chapterList.reduce((n, ch) => n + (ch.exercises ? ch.exercises.length : 0), 0);
  const totalQcm = chapterList.reduce((n, ch) => n + ((ch.qcm || ch.questions || []).length), 0);

  const cardsHtml = chapterList.map(chapitre => [
    '    <article class="card">',
    '      <div class="card__head">',
    '        <span class="badge">' + (chapitre.n === 1 ? 'Accès libre' : 'Réservé B3 et plus') + '</span>',
    '        <span class="card__num">Chapitre ' + chapitre.n + '</span>',
    '      </div>',
    '      <h3 class="card__title"><a href="chapitres/chapitre' + chapitre.n + '.html">' + chapitre.title + '</a></h3>',
    '      <p class="card__desc">' + chapitre.toc + '</p>',
    '      <div class="card__foot">',
    '        <span class="card__time">' + ic('clock') + ' ' + (chapitre.time || '≈ 2 h 30') + '</span>',
    '        <span class="card__link">Étudier le chapitre ' + ic('arrow-right') + '</span>',
    '      </div>',
    '    </article>'
  ].join('\n')).join('\n');

  const body = [
    '  <header class="hero">',
    '    <div class="hero__badge"><span class="badge badge--glow">' + ic('cpu') + ' Niveau B3 • Administration Windows, AD DS / AGDLP / GPO &amp; Hyper-V</span></div>',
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
    '    <div class="stat"><span class="stat__val">' + chapterList.length + '</span><span class="stat__lbl">Chapitres sourcés (Modules 1–3)</span></div>',
    '    <div class="stat"><span class="stat__val">' + totalEx + '</span><span class="stat__lbl">Grilles d’analyse corrigées</span></div>',
    '    <div class="stat"><span class="stat__val">' + totalQcm + '</span><span class="stat__lbl">Questions de QCM réfutées</span></div>',
    '    <div class="stat"><span class="stat__val">2</span><span class="stat__lbl">Examens blancs corrigés</span></div>',
    '  </section>',
    '',
    '  <h2>Parcours d’apprentissage</h2>',
    '  <div class="grid">' + cardsHtml + '</div>',
    '',
    '  <h2>Administration Windows et Windows Server 2 (L3-IT)</h2>',
    box('standard', 'Trois modules progressifs alignés sur les supports de cours (AGOUTOCO-POKO Caleb, 2025/2026)', [
      '<p>Ce cours de Bachelor 3 suit fidèlement les trois supports PDF de l’enseignant sans ajout hors programme. ' +
      'Chaque module correspond à un chapitre complet avec analogies, exemples résolus, pièges, mémos, 12 QCM réfutés et 6 grilles d’analyse progressives :</p>',
      '<p>(1) <strong>Module 1 (16 p.) :</strong> six rôles de l’administrateur système, Windows Client vs Server, 4 couches (Shell, Services, Noyau, Matériel), modèle client-serveur, commandes réseau/système/AD PowerShell, éditions Standard/Datacenter/Essentials, installation Desktop Experience vs Server Core, IP statique, rôles vs fonctionnalités, UAC et journaux <code>eventvwr.msc</code>.<br>' +
      '(2) <strong>Module 2 (20 p.) :</strong> identités AD DS, objets AD, règle RBAC, ADUC et Attribute Editor, Unités Organisationnelles et délégation, groupes GG/DL/UG et modèles AGDLP/AGUDLP, DACL/SACL, permissions NTFS/Partage, GPO L-S-D-O, filtrage WMI/sécurité, Logon Scripts, Roaming Profile, Folder Redirection et audit <code>Security Log</code>.<br>' +
      '(3) <strong>Module 3 (15 p.) :</strong> types et avantages de la virtualisation, prérequis matériels/BIOS et installation d’Hyper-V, commutateurs External/Internal/Private, chemins par défaut, VM Gen 1/Gen 2, disques Fixed/Dynamically expanding/Differencing, Dynamic Memory, checkpoints, export/import, migrations et sauvegarde à chaud <em>Windows Server Backup</em>.</p>',
      '<p><strong>Mention NON VÉRIFIÉ :</strong> aucun serveur Windows réel n’étant disponible dans la plateforme de correction, toutes les commandes et manipulations d’interface Windows sont évaluées sur analyse et marquées <strong>NON VÉRIFIÉES</strong>.</p>'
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
    '        <div class="summary-item__meta">' + ic('clock') + ' ' + (chapitre.time || '≈ 2 h 30') +
      ' • ' + (chapitre.exercises ? chapitre.exercises.length : 0) + ' grilles d’analyse interactives • ' +
      ((chapitre.qcm || chapitre.questions || []).length) + ' questions de QCM corrigées</div>',
    '      </div>',
    '    </li>'
  ].join('\n')).join('\n');

  const body = [
    crumbs,
    '  <h1>Sommaire détaillé du cours — ' + course.brand + '</h1>',
    '  <p class="lead">Programme complet en trois chapitres sourcés (Modules 1, 2 et 3), avec 18 études de cas en grilles d’analyse et 36 questions de QCM réfutées.</p>',
    '',
    '  <ul class="summary-list">' + itemsHtml + '</ul>',
    '',
    '  <h2>Ressources et outils transverses</h2>',
    '  <div class="grid grid-3">',
    '    <div class="card">',
    '      <h4>' + ic('terminal') + ' Atelier d’analyse libre</h4>',
    '      <p>Rédigez librement votre grille d’analyse pour préparer une architecture Windows Server, un plan AGDLP/GPO ou une infrastructure Hyper-V (NON VÉRIFIÉE).</p>',
    '      <a class="btn btn--sm" href="atelier.html">Ouvrir l’atelier ' + ic('arrow-right') + '</a>',
    '    </div>',
    '    <div class="card">',
    '      <h4>' + ic('layers') + ' Mémento Windows Server</h4>',
    '      <p>Retrouvez en un coup d’œil éditions, commandes clés, modèle AGDLP/AGUDLP, cumul Partage + NTFS, ordre L-S-D-O, switchs et migrations Hyper-V.</p>',
    '      <a class="btn btn--sm" href="chapitres/formules.html">Consulter le mémento ' + ic('arrow-right') + '</a>',
    '    </div>',
    '    <div class="card">',
    '      <h4>' + ic('file') + ' Examens blancs</h4>',
    '      <p>Entraînez-vous sur deux épreuves écrites corrigées couvrant l’ensemble des trois modules du support de cours.</p>',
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
      description: 'Plan complet des 3 chapitres sourcés du cours Windows Server B3 (Modules 1, 2 et 3).',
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
    { label: 'Atelier d’analyse libre' }
  ]);

  const body = [
    crumbs,
    '  <h1>Atelier libre d’analyse — Windows Server B3</h1>',
    '  <p class="lead">Espace d’entraînement libre au format grille d’analyse pour dimensionner une installation Windows Server (Module 1), concevoir une architecture AD/AGDLP/GPO (Module 2) ou planifier Hyper-V (Module 3). Commandes et procédures Windows : NON VÉRIFIÉES.</p>',
    '',
    '  <div class="lab" data-lab',
    '       data-language="analyse"',
    '       data-height="420"',
    '       data-stdin="Cas d\'application libre : préparer un contrôleur de domaine + serveur Hyper-V (Module 1 à 3, NON VÉRIFIÉ).">',
    '    <script type="text/plain" data-lab-starter># Grille d’analyse libre — b3-windows-server\n# Cas d\'application libre (Modules 1, 2 et 3 — commandes et configurations NON VÉRIFIÉES)\n\n[Cas 1 — Architecture et services]\nEDITION_MODE: Standard (2 VM) ou Datacenter (illimité) ; Desktop Experience vs Server Core (Module 1 p. 9–10)\nRESEAU_IP_STATIQUE: IP fixe, masque, passerelle, DNS (jamais de DHCP sur un serveur, Module 1 p. 10)\nAD_AGDLP_GPO: Accounts -> Global -> Domain Local -> Permissions ; ordre GPO L-S-D-O (Module 2 p. 7, 11)\nHYPER_V_SWITCH: External (réseau physique), Internal (VM-HOST) ou Private (VM-VM) (Module 3 p. 6)\n</script>',
    '  </div>',
    '',
    '  <h2>Pistes d’exercices libres recommandées</h2>',
    '  <div class="grid grid-2">',
    '    <div class="card">',
    '      <h4>Déploiement AD DS, OU, AGDLP et GPO (Modules 1–2)</h4>',
    '      <p>Choisissez l’édition, fixez l’IP statique, tracez l’arborescence OU sur le modèle Entreprise.local (p. 6) et calculez la permission effective Partage + NTFS.</p>',
    '    </div>',
    '    <div class="card">',
    '      <h4>Infrastructure Hyper-V, VM Gen 2 et sauvegarde (Module 3)</h4>',
    '      <p>Vérifiez les prérequis BIOS/UEFI et Systeminfo, choisissez le switch virtuel, le type de VHDX, la migration adaptée et la sauvegarde à chaud (NON VÉRIFIÉ).</p>',
    '    </div>',
    '  </div>',
    '',
    chnav({ href: 'sommaire.html', label: 'Sommaire du cours' }, { href: 'chapitres/chapitre1.html', label: 'Démarrer le Chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'atelier.html': {
      title: 'Atelier d’analyse libre — ' + course.brand,
      description: 'Espace d’entraînement libre en grilles d’analyse pour les Modules 1, 2 et 3 de Windows Server B3.',
      active: 'atelier',
      body
    }
  };
}

module.exports = { index, sommaire, atelier };

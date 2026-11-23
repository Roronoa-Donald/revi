'use strict';

/**
 * Pages transverses et assemblage du cours « Algorithmique B1 ».
 * Généré par scripts/generate-courses.js (migration Vague 2).
 */

const fs = require('fs');
const path = require('path');
const { ic, box, crumb } = require('../../../scripts/course-kit');

const SNAPSHOT_PATH = path.join(__dirname, '_legacy_snapshot.json');
const PSEUDO_SCRIPTS = ['/assets/js/pseudo-grammar.js', '/assets/js/pseudo-highlight.js'];

function loadSnapshot() {
  if (!fs.existsSync(SNAPSHOT_PATH)) return {};
  return JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf8'));
}

function chnav(back, forward) {
  const links = ['  <div class="chnav">'];
  if (back) links.push('    <a class="btn" href="' + back.href + '">' + ic('arrow-left') + ' ' + back.label + '</a>');
  if (forward) links.push('    <a class="btn btn--primary" href="' + forward.href + '">' + forward.label + ' ' + ic('arrow-right') + '</a>');
  links.push('  </div>');
  return links.join('\n');
}

function index(course, chapterList) {
  const toc = chapterList.map(ch =>
    '    <a class="toc__item" href="chapitres/chapitre' + ch.n + '.html"><span class="toc__n">' + ch.n +
    '</span><span><span class="toc__t">' + ch.title + '</span><br><span class="toc__d">' + ch.toc + '</span></span></a>'
  ).join('\n');

  const body = [
    crumb(course, [{ href: '/index.html', label: 'Portail des cours' }, { label: course.brand }]),
    '  <div class="chapmeta">',
    '    <span class="tag">Licence 1 · B1</span>',
    '    <span class="tag tag--time">Pseudo-code du cours</span>',
    '    <span class="tag tag--time">' + chapterList.length + ' chapitres</span>',
    '  </div>',
    '  <h1>' + course.title + '</h1>',
    '  <p class="lead">' + course.lead + '</p>',
    box('objectifs', 'Ce que vous saurez faire à la fin du cours', 'target', [
      '    <ul>',
      '      <li>écrire et tracer des algorithmes en <strong>pseudo-code</strong> avec la notation du cours (<code>←</code>, <code>Écrire</code>, <code>Lire</code>) ;</li>',
      '      <li>choisir entre <code>Si / Sinon Si / Sinon</code> et <code>Selon</code> pour exprimer des conditions ;</li>',
      '      <li>concevoir des boucles bornées (<code>Pour</code>) et conditionnelles (<code>TantQue</code>, <code>Répéter…Jusqu’à</code>) sans boucle infinie ;</li>',
      '      <li>manipuler tableaux 1D (indices à partir de 1), matrices 2D, chaînes, fonctions et procédures ;</li>',
      '      <li>implémenter tris (sélection, bulles), recherche dichotomique et récursivité simple.</li>',
      '    </ul>'
    ].join('\n')),
    '  <h2>Programme du cours</h2>',
    '  <div class="toc">',
    toc,
    '  </div>',
    box('it', 'Ressources du cours', 'wrench', [
      '    <p>',
      '      <a class="btn" href="chapitres/chapitre1.html">' + ic('rocket') + ' Commencer le chapitre 1</a>',
      '      <a class="btn" href="chapitres/cartes.html">' + ic('cards') + ' Flashcards</a>',
      '      <a class="btn" href="chapitres/formules.html">' + ic('file') + ' Formules &amp; mémo</a>',
      '      <a class="btn" href="atelier.html">' + ic('terminal') + ' Atelier de pseudo-code</a>',
      '      <a class="btn" href="exercices/exercices.html">' + ic('blocks') + ' Exercices &amp; annales</a>',
      '      <a class="btn" href="chapitres/simulateur-examen.html">' + ic('clipboard') + ' Examens blancs</a>',
      '    </p>'
    ].join('\n')),
    '  <p class="disclaimer">Objectif de maîtrise 19/20 — votre note réelle dépend aussi de votre travail. Sources : ' + course.sources + '.</p>'
  ].join('\n\n');

  return {
    'index.html': {
      title: 'Algorithmique — Penser comme une machine (B1) | Cours Interactif',
      description: course.description,
      active: null,
      body
    }
  };
}

function sommaire(course, chapterList) {
  const toc = chapterList.map(ch => {
    const lock = ch.free
      ? '<br><span class="locknote">Accès libre</span>'
      : '<br><span class="locknote">' + ic('lock') + ' B1 et plus</span>';
    return '    <a class="toc__item" href="chapitres/chapitre' + ch.n + '.html"><span class="toc__n">' + ch.n +
      '</span><span><span class="toc__t">' + ch.title + '</span><br><span class="toc__d">' + ch.toc + '</span>' +
      lock + '</span></a>';
  }).join('\n');

  const body = [
    crumb(course, [{ href: 'index.html', label: course.brand }, { label: 'Sommaire' }]),
    '  <h1>Sommaire du cours</h1>',
    '  <p class="lead">Dix chapitres progressifs en pseudo-code, du premier <code>Écrire</code> aux algorithmes classiques.</p>',
    '  <div class="toc">',
    toc,
    '  </div>',
    chnav({ href: 'index.html', label: 'Accueil du cours' }, { href: 'chapitres/chapitre1.html', label: 'Chapitre 1 — Introduction à l’algorithmique' })
  ].join('\n\n');

  return {
    'sommaire.html': {
      title: 'Sommaire — Algorithmique B1 | Cours Interactif',
      description: 'Sommaire complet des dix chapitres du cours d’algorithmique B1 en pseudo-code.',
      active: 'sommaire',
      body
    }
  };
}

function atelier(course) {
  const starter = [
    '// Zone libre : écrivez, testez et tracez vos algorithmes en pseudo-code.',
    '// Rien de ce que vous écrivez ici n’est noté.',
    '//',
    '// Exemple proposé : le tri par sélection (indices de 1 à n).',
    'Algorithme TriSelection',
    'Variables',
    '  n, i, debut, indice_min : Entier',
    'Début',
    '  Lire n',
    '  Tableau T[1..n] : Entiers',
    '  Pour i De 1 À n Faire',
    '    Lire T[i]',
    '  FinPour',
    '  Pour debut De 1 À n - 1 Faire',
    '    indice_min ← debut',
    '    Pour i De debut + 1 À n Faire',
    '      Si T[i] < T[indice_min] Alors',
    '        indice_min ← i',
    '      FinSi',
    '    FinPour',
    '    Échanger T[debut] et T[indice_min]',
    '  FinPour',
    '  Pour i De 1 À n Faire',
    '    Si i > 1 Alors Écrire " " (sans saut de ligne)',
    '    Écrire T[i] (sans saut de ligne)',
    '  FinPour',
    '  Écrire ""',
    'Fin'
  ].join('\n');

  const body = [
    crumb(course, [{ href: 'index.html', label: course.brand }, { href: 'sommaire.html', label: 'Sommaire' }, { label: 'Atelier' }]),
    '  <h1>Atelier de pseudo-code</h1>',
    '  <p class="lead">Un éditeur dans la page, un interpréteur de pseudo-code intégré. Écrivez un algorithme avec la notation du cours, donnez-lui son entrée, exécutez-le et observez sa sortie.</p>',
    box('objectifs', 'Comment fonctionne l’atelier', 'target', [
      '    <ul>',
      '      <li><strong>Exécuter</strong> lance votre pseudo-code directement dans le navigateur et affiche sa sortie ou ses erreurs de syntaxe.</li>',
      '      <li><strong>Entrée du programme</strong> contient ce que <code>Lire</code> lira, une valeur par ligne.</li>',
      '      <li><strong>Expliquer mon erreur</strong> explique en mots pourquoi une erreur survient, sans écrire le code à votre place.</li>',
      '      <li>Le raccourci <strong>Ctrl + Entrée</strong> exécute l’algorithme sans quitter l’éditeur.</li>',
      '    </ul>'
    ].join('\n')),
    '  <h2>Zone libre</h2>',
    '  <div class="lab" data-lab',
    '       data-language="algo"',
    '       data-height="360"',
    '       data-stdin="5&#10;5&#10;2&#10;8&#10;1&#10;9">',
    '    <script type="text/plain" data-lab-starter>' + starter + '\n</script>',
    '    <div class="lab__head">',
    '      <h3 class="lab__title">Zone libre — tester vos algorithmes en pseudo-code</h3>',
    '      <div class="lab__meta">',
    '        <span class="lab__lang">' + ic('terminal') + ' Pseudo-code</span>',
    '      </div>',
    '    </div>',
    '    <div class="lab__body">',
    '      <p class="lab__goal"><strong>Objectif :</strong> expérimenter sans conséquence. Reprenez un algorithme du cours, modifiez ses entrées, vérifiez les cas limites.</p>',
    '      <div class="lab__brief">',
    '        <p>L’algorithme proposé au départ lit <code>n</code> entiers dans un tableau <code>T[1..n]</code> puis les trie par sélection. Remplacez-le librement par l’algorithme de votre choix.</p>',
    '      </div>',
    '      <div class="lab__sample">',
    '        <div class="lab__sample-part"><b>Entrée du programme</b><pre>5\n5\n2\n8\n1\n9</pre></div>',
    '        <div class="lab__sample-part"><b>Sortie attendue</b><pre>1 2 5 8 9</pre></div>',
    '      </div>',
    '      <p class="lab__note">Pensez à renseigner les valeurs d’entrée avant d’exécuter.</p>',
    '    </div>',
    '  </div>',
    box('pitfall', 'Les trois erreurs que l’atelier révèle immédiatement', 'warning', [
      '    <ul>',
      '      <li><strong>Condition d’arrêt manquante</strong> : la boucle <code>TantQue</code> ne s’arrête jamais et l’interpréteur l’interrompt.</li>',
      '      <li><strong>Compteur non modifié</strong> : si la variable testée ne change pas dans la boucle, la condition reste toujours vraie.</li>',
      '      <li><strong>Indice hors bornes</strong> : un tableau déclaré <code>T[1..n]</code> s’indexe de <code>1</code> à <code>n</code>, jamais en <code>0</code> ni en <code>n + 1</code>.</li>',
      '    </ul>'
    ].join('\n')),
    chnav({ href: 'sommaire.html', label: 'Sommaire' }, { href: 'chapitres/chapitre1.html', label: 'Chapitre 1 — Introduction à l’algorithmique' }),
    '  <p class="disclaimer">Objectif de maîtrise 19/20 — votre note réelle dépend aussi de votre travail. Sources : ' + course.sources + '.</p>'
  ].join('\n\n');

  return {
    'atelier.html': {
      title: 'Atelier de pseudo-code — tester vos algorithmes | Algorithmique B1',
      description: 'Atelier de pseudo-code du cours d’algorithmique B1 : éditeur dans le navigateur, exécution locale, entrée standard et console de sortie.',
      active: 'atelier',
      body
    }
  };
}

function render(kit, course, chapterList) {
  const pages = {};
  const snap = loadSnapshot();

  const chaptersWithNav = chapterList.map((ch, idx) => {
    const next = chapterList[idx + 1];
    return Object.assign({}, ch, {
      next: next
        ? { href: 'chapitre' + next.n + '.html', label: 'Chapitre ' + next.n + ' — ' + next.title }
        : { href: '../atelier.html', label: 'Atelier de pseudo-code' }
    });
  });

  for (const ch of chaptersWithNav) {
    const rel = 'chapitres/chapitre' + ch.n + '.html';
    if (ch.template === 2) {
      const body = kit.chapter(course, ch);
      pages[rel] = {
        title: 'Chapitre ' + ch.n + ' — ' + ch.title + ' | ' + course.brand,
        description: 'Chapitre ' + ch.n + ' du cours d’algorithmique B1 : ' + ch.toc + ' Théorie, exemples en pseudo-code, exercices corrigés, QCM réfutés.',
        active: 'ch' + ch.n,
        dataChapter: ch.n,
        extraScripts: PSEUDO_SCRIPTS,
        body
      };
    } else if (snap[rel]) {
      pages[rel] = {
        title: snap[rel].title || ('Chapitre ' + ch.n + ' — ' + ch.title + ' | ' + course.brand),
        description: snap[rel].description || ('Chapitre ' + ch.n + ' du cours d’algorithmique B1.'),
        active: 'ch' + ch.n,
        dataChapter: ch.n,
        extraScripts: PSEUDO_SCRIPTS,
        body: snap[rel].body
      };
    }
  }

  Object.assign(pages, index(course, chapterList));
  Object.assign(pages, sommaire(course, chapterList));
  Object.assign(pages, atelier(course));

  const legacyMeta = [
    ['chapitres/cartes.html', 'cartes'],
    ['chapitres/formules.html', 'formules'],
    ['exercices/exercices.html', 'exercices'],
    ['chapitres/simulateur-examen.html', 'sim']
  ];
  for (const [rel, active] of legacyMeta) {
    if (snap[rel]) {
      pages[rel] = {
        title: snap[rel].title,
        description: snap[rel].description,
        active,
        body: snap[rel].body
      };
    }
  }

  return pages;
}

module.exports = { render };

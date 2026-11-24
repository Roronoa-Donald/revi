'use strict';

/**
 * Pages transverses et assemblage du cours « Algorithmique B1 ».
 * Généré par scripts/generate-courses.js (Vague 2).
 * Notation du cours uniquement (Décision 2) : pseudo-code (←, base 1, Écrire, Lire, Échanger, Selon, Procédure, Sinon Si).
 * Zéro Python, zéro Pascal.
 */

const { ic, box, qcm, cards, bands, crumb } = require('../../../scripts/course-kit');
const examQcm = require('../../exercises/handwritten-exam-qcm')['b1-algo'];

const PSEUDO_SCRIPTS = ['/assets/js/pseudo-grammar.js', '/assets/js/pseudo-highlight.js'];

function chnav(back, forward) {
  const links = ['  <div class="chnav">'];
  if (back) links.push('    <a class="btn" href="' + back.href + '">' + ic('arrow-left') + ' ' + back.label + '</a>');
  if (forward) links.push('    <a class="btn btn--primary" href="' + forward.href + '">' + forward.label + ' ' + ic('arrow-right') + '</a>');
  links.push('  </div>');
  return links.join('\n');
}

function disclaimer(course, extra) {
  return '  <p class="disclaimer">Objectif de maîtrise 19/20 — votre note réelle dépend aussi de votre travail. ' +
    (extra || '') + 'Sources : ' + course.sources + '.</p>';
}

/* ======================== Accueil ======================== */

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
    disclaimer(course)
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

/* ======================== Sommaire ======================== */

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
    '  <h2>Ressources transverses</h2>',
    '  <div class="toc">',
    '    <a class="toc__item" href="chapitres/cartes.html"><span class="toc__n">' + ic('cards') + '</span><span><span class="toc__t">Cartes de révision</span><br><span class="toc__d">Toutes les notions clés des dix chapitres, à retourner pour s’auto-tester.</span></span></a>',
    '    <a class="toc__item" href="chapitres/formules.html"><span class="toc__n">' + ic('file') + '</span><span><span class="toc__t">Formules &amp; mémo</span><br><span class="toc__d">Syntaxe complète du pseudo-code, DIV/MOD, boucles, tableaux, fonctions et pièges fréquents.</span></span></a>',
    '    <a class="toc__item" href="atelier.html"><span class="toc__n">' + ic('terminal') + '</span><span><span class="toc__t">Atelier de pseudo-code</span><br><span class="toc__d">Écrire et exécuter des algorithmes en pseudo-code directement dans la page.</span></span></a>',
    '    <a class="toc__item" href="exercices/exercices.html"><span class="toc__n">' + ic('blocks') + '</span><span><span class="toc__t">Exercices &amp; projet de synthèse</span><br><span class="toc__d">Entraînement gradué et sujet intégrateur en pseudo-code.</span></span></a>',
    '    <a class="toc__item" href="chapitres/simulateur-examen.html"><span class="toc__n">' + ic('clipboard') + '</span><span><span class="toc__t">Examens blancs</span><br><span class="toc__d">Deux sujets chronométrés de 2 h avec corrigés complets et QCM final sécurisé.</span></span></a>',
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

/* ======================== Atelier ======================== */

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
    disclaimer(course)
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

/* ======================== Cartes de révision ======================== */

function cartes(course, chapterList) {
  const keyCards = [
    {
      q: 'Différence entre div et mod (et attention aux nombres négatifs) ?',
      a: '<code>a DIV b</code> donne le quotient entier et <code>a MOD b</code> donne le reste. Attention dès qu’un opérande est <strong>négatif</strong> : la troncature vers zéro donne <code>-7 div 3 = -2</code> et <code>-7 mod 3 = -1</code>, tandis que le quotient plancher de l’interpréteur du cours arrondit vers moins l’infini (<code>-7 DIV 3 = -3</code> et <code>-7 MOD 3 = 2</code>).'
    },
    {
      q: 'Quelle égalité relie dividende, diviseur, quotient et reste ?',
      a: 'Pour <code>a ≥ 0</code> et <code>b > 0</code> : <code>a = b × (a DIV b) + (a MOD b)</code> avec <code>0 ≤ a MOD b < b</code>.'
    },
    {
      q: 'Syracuse : que fait-on et quelle est la limite mathématique ?',
      a: 'Pour un entier <strong>strictement positif</strong> <code>n ≥ 1</code> : tant que <code>n ≠ 1</code>, pair → <code>n DIV 2</code>, impair → <code>3n + 1</code>. C’est une <strong>conjecture</strong> : la terminaison n’est pas démontrée pour tous les entiers positifs.'
    },
    {
      q: 'Comment garantir la terminaison d’une boucle TantQue ?',
      a: 'Montrer qu’un entier borné inférieurement (variant) doit <strong>progresser strictement</strong> (diminuer d’au moins 1) vers la borne d’arrêt à chaque tour.'
    },
    {
      q: 'Portée d’une variable locale dans une fonction ou une boucle ?',
      a: 'Une variable créée dans une fonction est locale à cet appel et disparaît à sa fin ; une <strong>boucle ne crée pas</strong> de nouvelle portée à l’intérieur d’une fonction.'
    },
    {
      q: 'Pourquoi éviter les variables globales autant que possible ?',
      a: 'Modifier des variables globales depuis plusieurs fonctions crée des <strong>effets de bord</strong> cachés qui rendent les bugs difficiles à localiser ; on préfère transmettre les données par paramètres et <code>Retourner</code>.'
    },
    {
      q: 'Quelle est la méthode classique pour parcourir une matrice M[1..L][1..C] ?',
      a: 'Deux boucles <code>Pour</code> imbriquées (<code>i</code> de 1 à <code>L</code>, <code>j</code> de 1 à <code>C</code>). Ce n’est toutefois pas unique : <strong>une seule boucle</strong> suffit aussi en calculant <code>lig ← k DIV C + 1</code> et <code>col ← k MOD C + 1</code>.'
    }
  ];

  const seen = new Set(keyCards.map(c => c.q.slice(0, 22).toLowerCase()));
  const modules = [{ title: 'Points clés d’examen', items: keyCards }];
  let totalCards = keyCards.length;
  for (const ch of chapterList) {
    const items = (ch.flashcards || []).filter(fc => {
      const low = String(fc.q || '').toLowerCase();
      if (low.includes('variables globales')) return false;
      const k = low.slice(0, 22);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if (items.length > 0) {
      modules.push({ title: 'Chapitre ' + ch.n + ' — ' + ch.title, items });
      totalCards += items.length;
    }
  }

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Cartes' }]),
    '  <h1>Cartes de révision — Algorithmique B1</h1>',
    '  <p class="lead">' + totalCards + ' flashcards en pseudo-code pour réviser activement les dix chapitres. Cliquez sur une carte pour la retourner, puis notez votre maîtrise (système Leitner).</p>',
    cards(modules),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: 'formules.html', label: 'Formules & mémo' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'chapitres/cartes.html': {
      title: 'Flashcards — ' + course.brand,
      description: 'Cartes de révision du cours d’algorithmique B1 en pseudo-code (système Leitner).',
      active: 'cartes',
      body
    }
  };
}

/* ======================== Formules & mémo ======================== */

function formules(course) {
  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Formules & mémo' }]),
    '  <h1>Formules &amp; mémo — Pseudo-code B1</h1>',
    '  <p class="lead">Toute la syntaxe officielle du cours sur une page de référence : types, opérateurs, conditions, boucles, tableaux, fonctions et algorithmes classiques.</p>',

    '  <h2>1. Structure, types et opérateurs (Ch.1–2)</h2>',
    '  <table><thead><tr><th>Notion</th><th>Notation du cours</th><th>Exemple / Remarque</th></tr></thead><tbody>' +
    '    <tr><td>Structure</td><td><code>Algorithme Nom … Début … Fin</code></td><td>Variables déclarées avant <code>Début</code></td></tr>' +
    '    <tr><td>Types</td><td><code>Entier</code>, <code>Réel</code>, <code>Chaîne</code>, <code>Booléen</code></td><td>Booléens : <code>VRAI</code> / <code>FAUX</code></td></tr>' +
    '    <tr><td>Affectation</td><td><code>x ← expression</code></td><td>Évalue la droite, puis range dans la gauche</td></tr>' +
    '    <tr><td>Entrée / Sortie</td><td><code>Lire x</code> ; <code>Écrire a, b</code></td><td><code>Écrire a (sans saut de ligne)</code></td></tr>' +
    '    <tr><td>Division entière &amp; reste</td><td><code>a DIV b</code> et <code>a MOD b</code></td><td>Pour <code>a ≥ 0, b &gt; 0</code> : <code>a = b × (a DIV b) + (a MOD b)</code>. Négatifs : troncature vers zéro donne <code>-7 div 3 = -2</code> et <code>-7 mod 3 = -1</code> ; quotient plancher de l’interpréteur donne <code>-7 DIV 3 = -3</code> et <code>-7 MOD 3 = 2</code>.</td></tr>' +
    '    <tr><td>Formatage réel</td><td><code>Formater(x, d)</code></td><td><code>Formater(13.6, 2)</code> → <code>13.60</code></td></tr>' +
    '  </tbody></table>',

    '  <h2>2. Conditions et boucles (Ch.3–5)</h2>',
    '  <table><thead><tr><th>Structure</th><th>Syntaxe</th><th>Quand la choisir</th></tr></thead><tbody>' +
    '    <tr><td>Test alternatif</td><td><code>Si c1 Alors … Sinon Si c2 Alors … Sinon … FinSi</code></td><td>Au plus 1 branche exécutée (0 si pas de <code>Sinon</code>)</td></tr>' +
    '    <tr><td>Choix multiple</td><td><code>Selon x Faire 1 : … Sinon : … FinSelon</code></td><td>Une même variable comparée à des valeurs exactes</td></tr>' +
    '    <tr><td>Opérateurs logiques</td><td><code>ET</code>, <code>OU</code>, <code>NON</code></td><td>Priorité : <code>NON</code> &gt; <code>ET</code> &gt; <code>OU</code></td></tr>' +
    '    <tr><td>Boucle bornée</td><td><code>Pour i De a À b [Pas p] Faire … FinPour</code></td><td>Nombre de tours connu d’avance (<code>b − a + 1</code> tours si pas +1)</td></tr>' +
    '    <tr><td>Boucle pré-testée</td><td><code>TantQue cond Faire … FinTantQue</code></td><td>Continue tant que VRAI ; <strong>0 tour possible</strong></td></tr>' +
    '    <tr><td>Boucle post-testée</td><td><code>Répéter … Jusqu’à cond</code></td><td>S’arrête quand VRAI ; <strong>au moins 1 tour</strong></td></tr>' +
    '    <tr><td>Sortie anticipée</td><td><code>SortirDeBoucle</code></td><td>Quitte aussitôt la boucle la plus interne</td></tr>' +
    '  </tbody></table>',

    '  <h2>3. Tableaux, matrices, chaînes et sous-programmes (Ch.6–9)</h2>',
    '  <table><thead><tr><th>Structure</th><th>Syntaxe</th><th>Point clé</th></tr></thead><tbody>' +
    '    <tr><td>Tableau 1D</td><td><code>Tableau T[1..n] : Entiers</code></td><td>Indices de <code>1</code> à <code>n</code> ; <code>Échanger T[i] et T[j]</code></td></tr>' +
    '    <tr><td>Matrice 2D</td><td><code>Tableau M[1..L][1..C] : Entiers</code></td><td>Ligne puis colonne : <code>M[i][j]</code> ; anti-diagonale <code>M[i][n + 1 - i]</code></td></tr>' +
    '    <tr><td>Chaîne</td><td><code>Longueur(mot)</code>, <code>mot[i]</code></td><td>Dans l’interpréteur : indices <code>0</code> à <code>Longueur(mot) - 1</code> ; immuable (concaténation <code>+</code>)</td></tr>' +
    '    <tr><td>Fonction</td><td><code>Fonction f(x : Entier) : Entier … Retourner … FinFonction</code></td><td>Calcule et renvoie une valeur exploitable</td></tr>' +
    '    <tr><td>Procédure</td><td><code>Procédure p(x : Chaîne) … FinProcédure</code></td><td>Exécute une action sans valeur de retour</td></tr>' +
    '    <tr><td>Prédéfinis</td><td><code>Longueur(x)</code>, <code>Formater(x, d)</code>, <code>Abs(a)</code></td><td><code>pgcd(a, 0) = Abs(a)</code>, <code>pgcd(0, 0) = 0</code></td></tr>' +
    '  </tbody></table>',

    box('pitfall', 'Les 6 pièges d’examen à relire avant de rendre sa copie', 'warning', [
      '    <ul>',
      '      <li>Initialiser un maximum à <code>0</code> au lieu de <code>T[1]</code> (échoue sur un tableau tout négatif).</li>',
      '      <li>Inverser la condition après <code>Jusqu’à</code> (qui exprime l’<strong>arrêt</strong>, contraire de <code>TantQue</code>).</li>',
      '      <li>Confondre <code>&gt;</code> et <code>&gt;=</code> sur une borne de palier (toujours tester 10 et 11).</li>',
      '      <li>Écrire <code>gauche ← milieu</code> sans <code>+ 1</code> dans la recherche dichotomique (boucle infinie).</li>',
      '      <li>Oublier <code>Abs(a)</code> dans le cas de base de <code>pgcd(a, b)</code> ou oublier le cas de base d’une récursion.</li>',
      '      <li>Confondre <code>Écrire</code> (affiche) et <code>Retourner</code> (renvoie une valeur à l’appelant).</li>',
      '    </ul>'
    ].join('\n')),

    chnav({ href: 'cartes.html', label: 'Flashcards' }, { href: 'simulateur-examen.html', label: 'Examens blancs' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'chapitres/formules.html': {
      title: 'Formules & mémo — ' + course.brand,
      description: 'Fiche mémo complète du cours d’algorithmique B1 en pseudo-code : types, DIV/MOD, conditions, boucles, tableaux, fonctions et algorithmes classiques.',
      active: 'formules',
      body
    }
  };
}

/* ======================== Examens blancs ======================== */

function examens(course) {
  const sujets = [
    {
      title: 'Examen blanc n°1 — Fondamentaux, conditions et boucles (Ch. 1 à 5)',
      intro: 'Sujet type examen (durée 2 h, /20) portant uniquement sur les chapitres sourcés (Ch. 1 à 5 : variables, affectation, conditions et boucles). Les chapitres 6 à 10 sont des compléments hors programme exclus de l’évaluation.',
      items: [
        {
          num: 'Exercice 1',
          badge: '/5 — Trace & affectation',
          text: 'Dresser la table de trace de : <code>a ← 17 ; b ← 5 ; r ← a MOD b ; a ← a - r ; b ← b * 2</code>. Indiquer ensuite comment permuter deux variables <code>x</code> et <code>y</code> sans perdre de valeur.',
          sol: '<code>r = 2</code>, puis <code>a = 15</code> et <code>b = 10</code>. Pour permuter <code>x</code> et <code>y</code>, passer par une variable temporaire : <code>tmp ← x ; x ← y ; y ← tmp</code>.'
        },
        {
          num: 'Exercice 2',
          badge: '/5 — Conditions & bornes',
          text: 'Un parking facture : 0 € jusqu’à 30 minutes incluses, 3 € de 31 à 120 minutes incluses, 8 € au-delà de 120 minutes. Écrire l’algorithme complet en pseudo-code avec <code>Si … Sinon Si … Sinon … FinSi</code> et indiquer les quatre durées frontières à tester.',
          sol: '<pre><code>Algorithme Parking\nVariable minutes, tarif : Entier\nDébut\n  Lire minutes\n  Si minutes &lt;= 30 Alors\n    tarif ← 0\n  Sinon Si minutes &lt;= 120 Alors\n    tarif ← 3\n  Sinon\n    tarif ← 8\n  FinSi\n  Écrire tarif\nFin</code></pre>Frontières à tester : <code>30</code>, <code>31</code>, <code>120</code> et <code>121</code>.'
        },
        {
          num: 'Exercice 3',
          badge: '/5 — Boucle conditionnelle',
          text: 'Écrire un algorithme utilisant <code>Répéter…Jusqu’à</code> qui demande une note entière jusqu’à ce qu’elle soit comprise entre 0 et 20 inclus, puis affiche la note retenue et le nombre de saisies. Expliquer pourquoi <code>Répéter…Jusqu’à</code> est plus naturel ici que <code>TantQue</code>.',
          sol: '<pre><code>Algorithme ControleNote\nVariable note, essais : Entier\nDébut\n  essais ← 0\n  Répéter\n    Lire note\n    essais ← essais + 1\n  Jusqu’à note &gt;= 0 ET note &lt;= 20\n  Écrire note, " ", essais\nFin</code></pre>On doit lire la note au moins une fois avant de pouvoir la tester : <code>Répéter…Jusqu’à</code> garantit ≥ 1 tour et s’arrête dès que la condition de validité devient vraie.'
        },
        {
          num: 'Exercice 4',
          badge: '/5 — Boucle Pour & cumul',
          text: 'Écrire un algorithme qui lit un entier <code>n ≥ 1</code> puis utilise une boucle <code>Pour</code> pour calculer et afficher la somme des entiers pairs compris entre <code>1</code> et <code>n</code>, ainsi que le nombre d’entiers pairs comptés.',
          sol: '<pre><code>Algorithme SommePairs\nVariable n, i, somme, nb : Entier\nDébut\n  Lire n\n  somme ← 0\n  nb ← 0\n  Pour i De 1 À n Faire\n    Si i MOD 2 = 0 Alors\n      somme ← somme + i\n      nb ← nb + 1\n    FinSi\n  FinPour\n  Écrire somme, " ", nb\nFin</code></pre>'
        }
      ]
    },
    {
      title: 'Examen blanc n°2 — Conditions composées et boucles (Ch. 1 à 5)',
      intro: 'Second sujet chronométré (durée 2 h, /20) couvrant exclusivement le programme sourcé B1 (Ch. 1 à 5) : lecture/écriture, logique booléenne, boucles Pour imbriquées et boucle TantQue avec sentinelle.',
      items: [
        {
          num: 'Exercice 1',
          badge: '/5 — Lecture, écriture & types',
          text: 'Écrire un algorithme qui lit un prix unitaire hors taxes (<code>Réel</code>) et une quantité entière (<code>Entier</code>), applique une TVA de 18 %, puis affiche le montant HT et le montant TTC.',
          sol: '<pre><code>Algorithme FactureTTC\nVariable prixHT, totalHT, totalTTC : Réel\nVariable qte : Entier\nDébut\n  Lire prixHT\n  Lire qte\n  totalHT ← prixHT * qte\n  totalTTC ← totalHT * 1.18\n  Écrire totalHT\n  Écrire totalTTC\nFin</code></pre>'
        },
        {
          num: 'Exercice 2',
          badge: '/5 — Conditions ET / OU / NON',
          text: 'Une bourse est accordée si la moyenne est supérieure ou égale à 14 ET que le nombre d’absences est inférieur ou égal à 3, OU si la moyenne est supérieure ou égale à 16. Écrire le test complet et vérifier son résultat pour <code>(moyenne=15, absences=4)</code> et <code>(moyenne=16, absences=5)</code>.',
          sol: '<pre><code>Si (moyenne &gt;= 14 ET absences &lt;= 3) OU moyenne &gt;= 16 Alors\n  Écrire "Accordée"\nSinon\n  Écrire "Refusée"\nFinSi</code></pre>Pour <code>(15, 4)</code> : refusée. Pour <code>(16, 5)</code> : accordée.'
        },
        {
          num: 'Exercice 3',
          badge: '/5 — Boucles Pour imbriquées',
          text: 'Écrire un algorithme qui lit un entier <code>n ≥ 1</code> et affiche la table de multiplication de <code>1</code> à <code>n</code> sous forme de lignes à l’aide de deux boucles <code>Pour</code> imbriquées.',
          sol: '<pre><code>Pour i De 1 À n Faire\n  Pour j De 1 À n Faire\n    Écrire i, " x ", j, " = ", i * j\n  FinPour\nFinPour</code></pre>Les deux boucles utilisent des compteurs distincts (<code>i</code> et <code>j</code>) pour éviter tout écrasement.'
        },
        {
          num: 'Exercice 4',
          badge: '/5 — Boucle TantQue avec sentinelle',
          text: 'Écrire un algorithme qui lit une suite d’entiers positifs terminée par <code>0</code> (sentinelle non comptée) avec une boucle <code>TantQue</code>, puis affiche la somme et le nombre de valeurs saisies. Expliquer quelle condition évite la boucle infinie.',
          sol: '<pre><code>Algorithme SommeSentinelle\nVariable x, somme, nb : Entier\nDébut\n  somme ← 0\n  nb ← 0\n  Lire x\n  TantQue x &lt;&gt; 0 Faire\n    somme ← somme + x\n    nb ← nb + 1\n    Lire x\n  FinTantQue\n  Écrire somme, " ", nb\nFin</code></pre>Relire <code>x</code> en fin de boucle permet à la condition <code>x &lt;&gt; 0</code> de devenir fausse dès la saisie de <code>0</code>.'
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

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Examens blancs' }]),
    '  <h1>Simulateur d’examen — Algorithmique B1</h1>',
    '  <p class="lead">Deux sujets blancs chronométrés de 2 h en pseudo-code du cours et un QCM final sécurisé portant uniquement sur les chapitres sourcés B1 (Ch. 1 à 5). Les chapitres 6 à 10 sont des compléments hors programme exclus de l’examen.</p>',
    [
      '  <div class="box box--method" data-timer data-minutes="120">',
      '    <div class="box__title">' + ic('clock') + ' Chronomètre d’examen — 2 h</div>',
      '    <p>Rédigez chaque algorithme sur papier ou dans l’atelier avant d’ouvrir les corrigés. Réservez 15 minutes pour tracer vos boucles sur les cas limites.</p>',
      '    <p><button class="btn btn--primary" data-start>' + ic('play') + ' Démarrer le chrono</button>',
      '       <span data-clock style="font-weight:800;font-size:1.1rem;margin-left:12px">120:00</span></p>',
      '  </div>'
    ].join('\n'),
    sujets.map(sujet => '  <h2>' + sujet.title + '</h2>\n\n  <p class="lead">' + sujet.intro + '</p>\n\n' +
      sujet.items.map(itemHtml).join('\n\n')).join('\n\n'),
    '  <h2>QCM final — programme sourcé B1 (Ch. 1 à 5)</h2>',
    '  ' + qcm(examQcm, { mastery: true, secure: true }),
    box('method', 'Barème de maîtrise', 'compass', '    ' + bands([
      { cls: 'low', text: '&lt; 50 % — reprenez les chapitres 1 à 5 et leurs exercices guidés avant un nouveau sujet.' },
      { cls: 'mid', text: '50–69 % — tracez à la main les affectations, conditions et bornes de boucles.' },
      { cls: 'good', text: '70–94 % — solide ; vérifiez les conditions d’arrêt TantQue et Répéter.' },
      { cls: 'top', text: '≥ 95 % — maîtrise complète du programme B1 avant l’examen.' }
    ])),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: '../exercices/exercices.html', label: 'Exercices & projet' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'chapitres/simulateur-examen.html': {
      title: 'Examens blancs — ' + course.brand,
      description: 'Examens blancs chronométrés d’algorithmique B1 en pseudo-code avec corrigés détaillés et QCM final sécurisé.',
      active: 'sim',
      extraScripts: PSEUDO_SCRIPTS,
      body
    }
  };
}

/* ======================== Exercices & projet ======================== */

function exercices(course) {
  const block = (badge, cls, intro, sol) => [
    '  <div class="item">',
    '    <div class="item__head"><span class="badge badge--' + cls + '">' + badge + '</span></div>',
    '    <ol>',
    intro.map(line => '      <li>' + line + '</li>').join('\n'),
    '    </ol>',
    '    <details><summary>Corrections en pseudo-code</summary><div class="sol"><pre><code>' + sol + '</code></pre></div></details>',
    '  </div>'
  ].join('\n');

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Exercices & projet' }]),
    '  <h1>Exercices supplémentaires &amp; projet de synthèse</h1>',
    '  <p class="lead">Exercices gradués en pseudo-code du cours pour renforcer vos réflexes, suivis d’un projet complet testable directement dans l’<a href="../atelier.html">atelier de pseudo-code</a>.</p>',

    '  <h2>1. Entraînement gradué</h2>',
    block('Échauffement (Ch.1–5)', 'n1', [
      'Convertir une durée en secondes en heures, minutes et secondes à l’aide de <code>DIV</code> et <code>MOD</code>.',
      'Calculer la somme des multiples de 5 compris entre 1 et <code>n</code> avec une boucle <code>Pour</code>.',
      'Compter combien de fois il faut diviser un entier <code>n ≥ 1</code> par 2 (<code>DIV 2</code>) pour atteindre 0.'
    ], [
      '// 1. Durée',
      'h ← total DIV 3600 ; reste ← total MOD 3600',
      'm ← reste DIV 60 ; s ← reste MOD 60',
      '',
      '// 2. Multiples de 5',
      'somme ← 0',
      'Pour i De 1 À n Faire',
      '  Si i MOD 5 = 0 Alors somme ← somme + i FinSi',
      'FinPour',
      '',
      '// 3. Divisions par 2',
      'c ← 0',
      'TantQue n &gt; 0 Faire',
      '  n ← n DIV 2 ; c ← c + 1',
      'FinTantQue'
    ].join('\n')),

    block('Consolidation (Ch.6–9)', 'n3', [
      'Compter le nombre de valeurs strictement supérieures à la moyenne dans <code>T[1..n]</code>.',
      'Vérifier si un mot est un palindrome (sans modifier la chaîne : comparer <code>mot[i]</code> et <code>mot[L - 1 - i]</code> pour <code>i</code> de <code>0</code> à <code>L DIV 2 - 1</code>).',
      'Écrire une fonction récursive <code>compter_chiffres_rec(n)</code> renvoyant le nombre de chiffres d’un entier <code>n ≥ 0</code>.'
    ], [
      '// 1. Supérieures à la moyenne',
      's ← 0 ; Pour i De 1 À n Faire s ← s + T[i] FinPour',
      'moy ← s / n ; c ← 0',
      'Pour i De 1 À n Faire',
      '  Si T[i] &gt; moy Alors c ← c + 1 FinSi',
      'FinPour',
      '',
      '// 2. Palindrome (indices 0..Longueur(mot)-1)',
      'ok ← VRAI ; L ← Longueur(mot)',
      'Pour i De 0 À (L DIV 2) - 1 Faire',
      '  Si mot[i] ≠ mot[L - 1 - i] Alors ok ← FAUX ; SortirDeBoucle FinSi',
      'FinPour',
      '',
      '// 3. Compter les chiffres (récursif)',
      'Fonction compter_chiffres_rec(n : Entier) : Entier',
      'Début',
      '  Si n &lt; 10 Alors Retourner 1 FinSi',
      '  Retourner 1 + compter_chiffres_rec(n DIV 10)',
      'FinFonction'
    ].join('\n')),

    '  <h2>2. Projet intégrateur — Gestion d’un relevé de promotion</h2>',
    box('objectifs', 'Cahier des charges du projet', 'target', [
      '    <p>Écrivez un algorithme complet et modulaire en pseudo-code qui lit un entier <code>n ≥ 1</code>, puis <code>n</code> notes entières sur 20 stockées dans <code>Tableau notes[1..n] : Entiers</code>, puis produit un bilan complet à l’aide de quatre sous-programmes :</p>',
      '    <ol>',
      '      <li><code>moyenne_notes(T) : Réel</code> — renvoie la moyenne réelle du tableau ;</li>',
      '      <li><code>meilleure_note(T) : Entier</code> — renvoie le maximum (initialisé à <code>T[1]</code>) ;</li>',
      '      <li><code>nb_admis(T) : Entier</code> — renvoie le nombre de notes <code>&gt;= 10</code> ;</li>',
      '      <li><code>trier_notes(T)</code> (procédure) — trie le tableau sur place par sélection en utilisant <code>Échanger</code>.</li>',
      '    </ol>',
      '    <p>Le programme principal lit les données, appelle ces sous-programmes puis affiche la moyenne formatée à 2 décimales, la meilleure note, le nombre d’admis et les notes triées sur une ligne.</p>'
    ].join('\n')),
    '  <details>',
    '    <summary>Voir une solution de référence en pseudo-code (après avoir essayé !)</summary>',
    '    <div class="sol"><pre><code>' + [
      'Algorithme BilanPromotion',
      'Variable n, i : Entier',
      '',
      'Fonction moyenne_notes(T) : Réel',
      'Début',
      '  s ← 0',
      '  Pour k De 1 À Longueur(T) Faire s ← s + T[k] FinPour',
      '  Retourner s / Longueur(T)',
      'FinFonction',
      '',
      'Fonction meilleure_note(T) : Entier',
      'Début',
      '  m ← T[1]',
      '  Pour k De 2 À Longueur(T) Faire',
      '    Si T[k] &gt; m Alors m ← T[k] FinSi',
      '  FinPour',
      '  Retourner m',
      'FinFonction',
      '',
      'Fonction nb_admis(T) : Entier',
      'Début',
      '  c ← 0',
      '  Pour k De 1 À Longueur(T) Faire',
      '    Si T[k] &gt;= 10 Alors c ← c + 1 FinSi',
      '  FinPour',
      '  Retourner c',
      'FinFonction',
      '',
      'Procédure trier_notes(T)',
      'Début',
      '  Pour dep De 1 À Longueur(T) - 1 Faire',
      '    imin ← dep',
      '    Pour j De dep + 1 À Longueur(T) Faire',
      '      Si T[j] &lt; T[imin] Alors imin ← j FinSi',
      '    FinPour',
      '    Échanger T[dep] et T[imin]',
      '  FinPour',
      'FinProcédure',
      '',
      'Début',
      '  Lire n',
      '  Tableau notes[1..n] : Entiers',
      '  Pour i De 1 À n Faire Lire notes[i] FinPour',
      '  Écrire "Moyenne : ", Formater(moyenne_notes(notes), 2)',
      '  Écrire "Max : ", meilleure_note(notes)',
      '  Écrire "Admis : ", nb_admis(notes)',
      '  trier_notes(notes)',
      '  Pour i De 1 À n Faire',
      '    Si i &gt; 1 Alors Écrire " " (sans saut de ligne)',
      '    Écrire notes[i] (sans saut de ligne)',
      '  FinPour',
      '  Écrire ""',
      'Fin'
    ].join('\n') + '</code></pre></div>',
    '  </details>',
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: '../chapitres/simulateur-examen.html', label: 'Examens blancs' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'exercices/exercices.html': {
      title: 'Exercices & projet de synthèse — ' + course.brand,
      description: 'Exercices supplémentaires gradués et projet intégrateur d’algorithmique B1 en pseudo-code.',
      active: 'exercices',
      extraScripts: PSEUDO_SCRIPTS,
      body
    }
  };
}

/* ======================== Assemblage ======================== */

function render(kit, course, chapterList) {
  const pages = {};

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
    const body = kit.chapter(course, ch);
    pages[rel] = {
      title: 'Chapitre ' + ch.n + ' — ' + ch.title + ' | ' + course.brand,
      description: 'Chapitre ' + ch.n + ' du cours d’algorithmique B1 : ' + ch.toc + ' Théorie, exemples en pseudo-code, exercices corrigés, QCM réfutés.',
      active: 'ch' + ch.n,
      dataChapter: ch.n,
      extraScripts: PSEUDO_SCRIPTS,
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

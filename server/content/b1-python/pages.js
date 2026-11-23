'use strict';

/**
 * Pages transverses et assemblage du cours « Python B1 ».
 * Généré par scripts/generate-courses.js (Vague 2).
 */

const { ic, box, qcm, cards, bands, crumb } = require('../../../scripts/course-kit');
const examQcm = require('../../exercises/handwritten-exam-qcm')['b1-python'];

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
    '    <span class="tag tag--time">Python 3 (Skulpt navigateur)</span>',
    '    <span class="tag tag--time">' + chapterList.length + ' chapitres</span>',
    '  </div>',
    '  <h1>' + course.title + '</h1>',
    '  <p class="lead">' + course.lead + '</p>',
    box('objectifs', 'Ce que vous saurez faire à la fin du cours', 'target', [
      '    <ul>',
      '      <li>manipuler les types de base (<code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>None</code>), les divisions (<code>/</code>, <code>//</code>, <code>%</code>) et les f-strings ;</li>',
      '      <li>écrire des conditions <code>if / elif / else</code> et des boucles <code>for</code> / <code>while</code> sans boucle infinie ;</li>',
      '      <li>décomposer un programme en fonctions réutilisables (<code>def</code>, <code>return</code>, portée locale, <code>import math</code>) ;</li>',
      '      <li>choisir et exploiter listes, tuples, dictionnaires et ensembles ;</li>',
      '      <li>lire et écrire des fichiers texte, CSV et JSON avec <code>with open(...)</code> et <code>import json</code> ;</li>',
      '      <li>lire une traceback, protéger un script par <code>try / except</code> ciblé et déboguer méthodiquement.</li>',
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
      '      <a class="btn" href="atelier.html">' + ic('terminal') + ' Atelier Python</a>',
      '      <a class="btn" href="exercices/exercices.html">' + ic('blocks') + ' Exercices &amp; projet</a>',
      '      <a class="btn" href="chapitres/simulateur-examen.html">' + ic('clipboard') + ' Examens blancs</a>',
      '    </p>'
    ].join('\n')),
    disclaimer(course)
  ].join('\n\n');

  return {
    'index.html': {
      title: 'Python — Programmation B1 | Cours Interactif',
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
    '  <p class="lead">Six chapitres progressifs de Python 3, du premier <code>print()</code> à la gestion des fichiers JSON et des exceptions.</p>',
    '  <div class="toc">',
    toc,
    '  </div>',
    '  <h2>Ressources transverses</h2>',
    '  <div class="toc">',
    '    <a class="toc__item" href="chapitres/cartes.html"><span class="toc__n">' + ic('cards') + '</span><span><span class="toc__t">Cartes de révision</span><br><span class="toc__d">Toutes les notions clés des six chapitres, à retourner pour s’auto-tester.</span></span></a>',
    '    <a class="toc__item" href="chapitres/formules.html"><span class="toc__n">' + ic('file') + '</span><span><span class="toc__t">Formules &amp; mémo</span><br><span class="toc__d">Opérateurs, boucles, fonctions, structures de données, fichiers/JSON et exceptions.</span></span></a>',
    '    <a class="toc__item" href="atelier.html"><span class="toc__n">' + ic('terminal') + '</span><span><span class="toc__t">Atelier Python</span><br><span class="toc__d">Écrire et exécuter du code Python 3 directement dans le navigateur (Skulpt + VFS + JSON).</span></span></a>',
    '    <a class="toc__item" href="exercices/exercices.html"><span class="toc__n">' + ic('blocks') + '</span><span><span class="toc__t">Exercices &amp; projet de synthèse</span><br><span class="toc__d">Entraînement gradué et sujet intégrateur Python 3.</span></span></a>',
    '    <a class="toc__item" href="chapitres/simulateur-examen.html"><span class="toc__n">' + ic('clipboard') + '</span><span><span class="toc__t">Examens blancs</span><br><span class="toc__d">Deux sujets chronométrés de 2 h avec corrigés complets et QCM final sécurisé.</span></span></a>',
    '  </div>',
    chnav({ href: 'index.html', label: 'Accueil du cours' }, { href: 'chapitres/chapitre1.html', label: 'Chapitre 1 — Environnement, variables, types et opérateurs' })
  ].join('\n\n');

  return {
    'sommaire.html': {
      title: 'Sommaire — Python B1 | Cours Interactif',
      description: 'Sommaire complet des six chapitres du cours Python B1.',
      active: 'sommaire',
      body
    }
  };
}

/* ======================== Atelier ======================== */

function atelier(course) {
  const starter = [
    '# Zone libre Python 3 (Skulpt navigateur avec VFS en mémoire et module json).',
    '# Rien de ce que vous écrivez ici n\'est noté.',
    '#',
    '# Exemple proposé : moyenne et note maximale d\'une série de notes.',
    'def calcul_statistiques(notes):',
    '    total = 0',
    '    maxi = notes[0]',
    '    for note in notes:',
    '        total += note',
    '        if note > maxi:',
    '            maxi = note',
    '    return total / len(notes), maxi',
    '',
    'n = int(input())',
    'notes = [int(input()) for _ in range(n)]',
    'moyenne, maxi = calcul_statistiques(notes)',
    'print(f"Moyenne : {moyenne:.2f} | Max : {maxi}")'
  ].join('\n');

  const body = [
    crumb(course, [{ href: 'index.html', label: course.brand }, { href: 'sommaire.html', label: 'Sommaire' }, { label: 'Atelier' }]),
    '  <h1>Atelier Python 3</h1>',
    '  <p class="lead">Un éditeur Monaco et un interpréteur Python 3 intégrés dans le navigateur. Écrivez du code, fournissez son entrée standard, exécutez et observez immédiatement la sortie ou la traceback.</p>',
    box('objectifs', 'Comment fonctionne l’atelier', 'target', [
      '    <ul>',
      '      <li><strong>Exécuter</strong> lance votre code localement dans le navigateur (Skulpt Python 3, incluant <code>math</code>, <code>json</code> et des fichiers virtuels en mémoire avec <code>with open(...)</code>).</li>',
      '      <li><strong>Entrée du programme</strong> contient les lignes lues par <code>input()</code>, une valeur par ligne.</li>',
      '      <li><strong>Expliquer mon erreur</strong> détaille en mots la cause d’une erreur sans écrire la solution à votre place.</li>',
      '      <li>Le raccourci <strong>Ctrl + Entrée</strong> exécute immédiatement le script.</li>',
      '    </ul>'
    ].join('\n')),
    '  <h2>Zone libre</h2>',
    '  <div class="lab" data-lab',
    '       data-language="python"',
    '       data-height="360"',
    '       data-stdin="4&#10;12&#10;15&#10;9&#10;18">',
    '    <script type="text/plain" data-lab-starter>' + starter + '\n</script>',
    '    <div class="lab__head">',
    '      <h3 class="lab__title">Zone libre — tester vos programmes Python 3</h3>',
    '      <div class="lab__meta">',
    '        <span class="lab__lang">' + ic('terminal') + ' Python 3</span>',
    '      </div>',
    '    </div>',
    '    <div class="lab__body">',
    '      <p class="lab__goal"><strong>Objectif :</strong> expérimenter librement les notions des six chapitres (types, boucles, fonctions, structures de données, fichiers/JSON, exceptions).</p>',
    '      <div class="lab__brief">',
    '        <p>Le script d’exemple lit <code>n</code> notes puis calcule et affiche leur moyenne et leur maximum. Remplacez-le par vos propres tests.</p>',
    '      </div>',
    '      <div class="lab__sample">',
    '        <div class="lab__sample-part"><b>Entrée du programme</b><pre>4\n12\n15\n9\n18</pre></div>',
    '        <div class="lab__sample-part"><b>Sortie attendue</b><pre>Moyenne : 13.50 | Max : 18</pre></div>',
    '      </div>',
    '      <p class="lab__note">Si votre code appelle <code>input()</code>, remplissez l’entrée standard avant d’exécuter.</p>',
    '    </div>',
    '  </div>',
    box('pitfall', 'Limites connues de l’exécution locale (Skulpt)', 'warning', [
      '    <ul>',
      '      <li><strong>Bibliothèques C externes</strong> : <code>numpy</code> ou <code>pandas</code> ne tournent pas dans le navigateur (hors programme B1).</li>',
      '      <li><strong>Fichiers virtuels en mémoire</strong> : <code>open()</code> fonctionne en modes <code>"r"</code>, <code>"w"</code>, <code>"a"</code>, <code>"x"</code> pendant l’exécution et repart d’un dossier vide à chaque clic sur Exécuter.</li>',
      '      <li><strong>Entrée standard épuisée</strong> : appeler <code>input()</code> plus de fois qu’il n’y a de lignes saisies lève <code>EOFError</code>.</li>',
      '    </ul>'
    ].join('\n')),
    chnav({ href: 'sommaire.html', label: 'Sommaire' }, { href: 'chapitres/chapitre1.html', label: 'Chapitre 1 — Environnement, variables, types et opérateurs' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'atelier.html': {
      title: 'Atelier Python — tester vos programmes | Python B1',
      description: 'Atelier Python 3 du cours B1 : éditeur dans le navigateur, exécution locale Skulpt, entrée standard et console.',
      active: 'atelier',
      body
    }
  };
}

/* ======================== Cartes de révision ======================== */

function cartes(course, chapterList) {
  const modules = [];
  let totalCards = 0;
  for (const ch of chapterList) {
    const items = ch.flashcards || [];
    if (items.length > 0) {
      modules.push({ title: 'Chapitre ' + ch.n + ' — ' + ch.title, items });
      totalCards += items.length;
    }
  }

  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Cartes' }]),
    '  <h1>Cartes de révision — Python B1</h1>',
    '  <p class="lead">' + totalCards + ' flashcards Python 3 couvrant les six chapitres. Cliquez sur une carte pour la retourner, puis notez votre maîtrise (système Leitner).</p>',
    cards(modules),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: 'formules.html', label: 'Formules & mémo' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'chapitres/cartes.html': {
      title: 'Flashcards — ' + course.brand,
      description: 'Cartes de révision du cours Python B1 (système Leitner).',
      active: 'cartes',
      body
    }
  };
}

/* ======================== Formules & mémo ======================== */

function formules(course) {
  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Formules & mémo' }]),
    '  <h1>Formules &amp; mémo — Python B1</h1>',
    '  <p class="lead">Aide-mémoire synthétique des six chapitres : opérateurs, contrôle, fonctions, structures de données, fichiers/JSON et exceptions.</p>',

    '  <h2>1. Types, divisions et f-strings (Ch.1)</h2>',
    '  <table><thead><tr><th>Opération</th><th>Exemple</th><th>Résultat &amp; type</th></tr></thead><tbody>',
    '    <tr><td>Division décimale <code>/</code></td><td><code>10 / 2</code></td><td><code>5.0</code> (toujours <code>float</code>)</td></tr>',
    '    <tr><td>Division plancher <code>//</code></td><td><code>7 // 2</code> · <code>-3 // 2</code> · <code>7.0 // 2</code></td><td><code>3</code> (<code>int</code>) · <code>-2</code> (<code>int</code>) · <code>3.0</code> (<code>float</code>)</td></tr>',
    '    <tr><td>Reste <code>%</code></td><td><code>17 % 5</code></td><td><code>2</code></td></tr>',
    '    <tr><td>Conversion saisie</td><td><code>n = int(input())</code></td><td><code>input()</code> renvoie toujours <code>str</code></td></tr>',
    '    <tr><td>f-string 2 décimales</td><td><code>f"{3.14159:.2f}"</code></td><td><code>"3.14"</code></td></tr>',
    '  </tbody></table>',

    '  <h2>2. Conditions, boucles et fonctions (Ch.2–3)</h2>',
    '  <pre><code>if note &gt;= 10:\n    print("Admis")\nelif note &gt;= 8:\n    print("Rattrapage")\nelse:\n    print("Ajourné")\n\nfor i in range(1, n + 1):   # 1 .. n inclus\n    total += i\n\ndef ajouter(x, cible=None): # jamais cible=[]\n    if cible is None:\n        cible = []\n    cible.append(x)\n    return cible</code></pre>',

    '  <h2>3. Structures de données (Ch.4)</h2>',
    '  <table><thead><tr><th>Structure</th><th>Syntaxe</th><th>Usage principal</th></tr></thead><tbody>',
    '    <tr><td><code>list</code></td><td><code>[12, 15]</code></td><td>Séquence ordonnée modifiable (<code>append</code>, <code>sorted</code>, <code>[-1]</code>, <code>[1:]</code>)</td></tr>',
    '    <tr><td><code>tuple</code></td><td><code>(12, 15)</code>, <code>(7,)</code></td><td>Séquence ordonnée immuable, retour multiple <code>return a, b</code></td></tr>',
    '    <tr><td><code>dict</code></td><td><code>{"Awa": 16}</code></td><td>Association clé → valeur ; <code>d.get(k, 0)</code> évite <code>KeyError</code></td></tr>',
    '    <tr><td><code>set</code></td><td><code>set()</code>, <code>{"a", "b"}</code></td><td>Éléments uniques sans doublon</td></tr>',
    '  </tbody></table>',

    '  <h2>4. Fichiers, CSV, JSON et exceptions (Ch.5–6)</h2>',
    '  <pre><code>import json\n\nwith open("notes.json", "w", encoding="utf-8") as f:\n    json.dump(notes, f)\n\ntry:\n    with open("notes.json", "r", encoding="utf-8") as f:\n        relues = json.load(f)\nexcept FileNotFoundError:\n    relues = {}</code></pre>',

    chnav({ href: 'cartes.html', label: 'Flashcards' }, { href: 'simulateur-examen.html', label: 'Examens blancs' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'chapitres/formules.html': {
      title: 'Formules & mémo — ' + course.brand,
      description: 'Fiche mémo complète de Python 3 niveau B1.',
      active: 'formules',
      body
    }
  };
}

/* ======================== Examens blancs ======================== */

function examens(course) {
  const sujets = [
    {
      title: 'Sujet blanc 1 — Bases, boucles et fonctions (2 h)',
      intro: 'Couvre les chapitres 1 à 3 : types, opérateurs, contrôle et fonctions.',
      items: [
        {
          num: 'Exercice 1',
          badge: '/5 — Types & divisions',
          text: 'Indiquez la valeur exacte et le type de : <code>10 / 2</code>, <code>10 // 2</code>, <code>-3 // 2</code>, <code>7.0 // 2</code> et <code>"2" + "3"</code>.',
          sol: '<code>5.0</code> (<code>float</code>), <code>5</code> (<code>int</code>), <code>-2</code> (<code>int</code>, plancher vers −∞), <code>3.0</code> (<code>float</code>), <code>"23"</code> (<code>str</code>).'
        },
        {
          num: 'Exercice 2',
          badge: '/5 — Boucles & accumulateur',
          text: 'Écrivez un script lisant un entier <code>n &gt;= 0</code> puis affichant la somme des entiers impairs de <code>1</code> à <code>n</code> inclus.',
          sol: '<pre><code>n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 2 != 0:\n        total += i\nprint(total)</code></pre>'
        },
        {
          num: 'Exercice 3',
          badge: '/5 — Fonction booléenne',
          text: 'Écrivez <code>est_premier(n)</code> renvoyant <code>True</code> si <code>n</code> est premier, <code>False</code> sinon (en traitant <code>n &lt; 2</code>).',
          sol: '<pre><code>def est_premier(n):\n    if n &lt; 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True</code></pre>'
        },
        {
          num: 'Exercice 4',
          badge: '/5 — Portée & défaut mutable',
          text: 'Expliquez pourquoi <code>def f(items=[]):</code> est risqué et corrigez le code en préservant une liste vide passée par l’appelant.',
          sol: 'La liste par défaut est créée une seule fois et partagée entre les appels. Correction : <code>def f(items=None):</code> puis <code>if items is None: items = []</code> (jamais <code>if not items:</code>).'
        }
      ]
    },
    {
      title: 'Sujet blanc 2 — Structures, fichiers JSON et exceptions (2 h)',
      intro: 'Couvre les chapitres 4 à 6 : listes/dictionnaires, fichiers texte/CSV/JSON et gestion d’exceptions.',
      items: [
        {
          num: 'Exercice 1',
          badge: '/5 — Statistiques sans sum/max',
          text: 'Écrivez <code>calcul_statistiques(notes)</code> renvoyant le tuple <code>(moyenne, maximum)</code> en une passe, sans <code>sum()</code> ni <code>max()</code>.',
          sol: '<pre><code>def calcul_statistiques(notes):\n    total = 0\n    maxi = notes[0]\n    for note in notes:\n        total += note\n        if note &gt; maxi:\n            maxi = note\n    return total / len(notes), maxi</code></pre>'
        },
        {
          num: 'Exercice 2',
          badge: '/5 — Comptage par dictionnaire',
          text: 'Écrivez une fonction <code>frequences(texte)</code> qui renvoie un dictionnaire des occurrences de chaque mot en minuscules.',
          sol: '<pre><code>def frequences(texte):\n    comptes = {}\n    for mot in texte.lower().split():\n        comptes[mot] = comptes.get(mot, 0) + 1\n    return comptes</code></pre>'
        },
        {
          num: 'Exercice 3',
          badge: '/5 — Persistance JSON',
          text: 'Écrivez deux fonctions <code>sauvegarder(chemin, donnees)</code> et <code>charger(chemin)</code> utilisant <code>with open</code>, <code>json.dump</code>, <code>json.load</code> et renvoyant <code>{}</code> si le fichier n’existe pas.',
          sol: '<pre><code>import json\n\ndef sauvegarder(chemin, donnees):\n    with open(chemin, "w", encoding="utf-8") as f:\n        json.dump(donnees, f)\n\ndef charger(chemin):\n    try:\n        with open(chemin, "r", encoding="utf-8") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return {}</code></pre>'
        },
        {
          num: 'Exercice 4',
          badge: '/5 — Validation par raise',
          text: 'Écrivez <code>racine(n)</code> qui lève <code>ValueError</code> si <code>n &lt; 0</code> et renvoie <code>math.sqrt(n)</code> sinon, puis montrez l’appel protégé dans un <code>try / except ValueError</code>.',
          sol: '<pre><code>import math\n\ndef racine(n):\n    if n &lt; 0:\n        raise ValueError("nombre négatif")\n    return math.sqrt(n)\n\ntry:\n    print(f"{racine(int(input())):.2f}")\nexcept ValueError:\n    print("erreur")</code></pre>'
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
    '  <h1>Simulateur d’examen — Python B1</h1>',
    '  <p class="lead">Deux sujets blancs chronométrés de 2 h suivis d’un QCM final sécurisé couvrant les six chapitres.</p>',
    [
      '  <div class="box box--method" data-timer data-minutes="120">',
      '    <div class="box__title">' + ic('clock') + ' Chronomètre d’examen — 2 h</div>',
      '    <p>Rédigez chaque exercice sur papier ou dans l’atelier avant d’ouvrir les corrigés. Vérifiez systématiquement les cas limites (0, 1 élément, diviseur nul, fichier absent).</p>',
      '    <p><button class="btn btn--primary" data-start>' + ic('play') + ' Démarrer le chrono</button>',
      '       <span data-clock style="font-weight:800;font-size:1.1rem;margin-left:12px">120:00</span></p>',
      '  </div>'
    ].join('\n'),
    sujets.map(sujet => '  <h2>' + sujet.title + '</h2>\n\n  <p class="lead">' + sujet.intro + '</p>\n\n' +
      sujet.items.map(itemHtml).join('\n\n')).join('\n\n'),
    '  <h2>QCM final — toutes notions</h2>',
    '  ' + qcm(examQcm, { mastery: true, secure: true }),
    box('method', 'Barème de maîtrise', 'compass', '    ' + bands([
      { cls: 'low', text: '&lt; 50 % — reprenez les chapitres concernés et leurs exercices guidés avant un nouveau sujet.' },
      { cls: 'mid', text: '50–69 % — revoyez les types, les bornes de range() et .get() sur dictionnaires.' },
      { cls: 'good', text: '70–94 % — solide ; vérifiez les fichiers JSON et les exceptions ciblées.' },
      { cls: 'top', text: '≥ 95 % — maîtrise complète avant l’examen.' }
    ])),
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: '../exercices/exercices.html', label: 'Exercices & projet' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'chapitres/simulateur-examen.html': {
      title: 'Examens blancs — ' + course.brand,
      description: 'Examens blancs chronométrés de Python B1 avec corrigés détaillés et QCM final sécurisé.',
      active: 'sim',
      body
    }
  };
}

/* ======================== Exercices & projet ======================== */

function exercices(course) {
  const body = [
    crumb(course, [{ href: '../index.html', label: course.brand }, { href: '../sommaire.html', label: 'Sommaire' }, { label: 'Exercices & projet' }]),
    '  <h1>Exercices &amp; projet de synthèse — Python B1</h1>',
    '  <p class="lead">Un projet intégrateur mobilisant les six chapitres : saisie robuste, structures de données, persistance JSON et fonctions testables.</p>',
    box('objectifs', 'Cahier des charges — Carnet de notes persistant', 'target', [
      '    <p>Écrivez un script Python 3 complet qui gère un carnet de notes sauvegardé dans <code>carnet.json</code> :</p>',
      '    <ol>',
      '      <li><code>lire_notes_entree(n)</code> : lit <code>n</code> lignes <code>nom note</code>, ignore les lignes dont la note n’est pas un entier valide (<code>try / except ValueError</code>) et renvoie un dictionnaire <code>{nom: note}</code> ;</li>',
      '      <li><code>sauvegarder_carnet(chemin, carnet)</code> : enregistre le dictionnaire en JSON (UTF-8) avec <code>with open(..., "w")</code> et <code>json.dump</code> ;</li>',
      '      <li><code>charger_carnet(chemin)</code> : recharge le fichier avec <code>json.load</code> et renvoie <code>{}</code> en cas de <code>FileNotFoundError</code> ;</li>',
      '      <li><code>bilan(carnet)</code> : renvoie le tuple <code>(moyenne, meilleur_nom, meilleure_note)</code> si le carnet n’est pas vide.</li>',
      '    </ol>'
    ].join('\n')),
    '  <details>',
    '    <summary>Voir une solution de référence en Python 3 (après avoir essayé !)</summary>',
    '    <div class="sol"><pre><code>' + [
      'import json',
      '',
      'def lire_notes_entree(n):',
      '    carnet = {}',
      '    for _ in range(n):',
      '        morceaux = input().split()',
      '        if len(morceaux) != 2:',
      '            continue',
      '        try:',
      '            carnet[morceaux[0]] = int(morceaux[1])',
      '        except ValueError:',
      '            continue',
      '    return carnet',
      '',
      'def sauvegarder_carnet(chemin, carnet):',
      '    with open(chemin, "w", encoding="utf-8") as f:',
      '        json.dump(carnet, f)',
      '',
      'def charger_carnet(chemin):',
      '    try:',
      '        with open(chemin, "r", encoding="utf-8") as f:',
      '            return json.load(f)',
      '    except FileNotFoundError:',
      '        return {}',
      '',
      'def bilan(carnet):',
      '    total = 0',
      '    meilleur_nom = ""',
      '    meilleure_note = -1',
      '    for nom, note in carnet.items():',
      '        total += note',
      '        if note &gt; meilleure_note:',
      '            meilleure_note = note',
      '            meilleur_nom = nom',
      '    return total / len(carnet), meilleur_nom, meilleure_note'
    ].join('\n') + '</code></pre></div>',
    '  </details>',
    chnav({ href: '../sommaire.html', label: 'Sommaire' }, { href: '../chapitres/simulateur-examen.html', label: 'Examens blancs' }),
    disclaimer(course)
  ].join('\n\n');

  return {
    'exercices/exercices.html': {
      title: 'Exercices & projet de synthèse — ' + course.brand,
      description: 'Projet intégrateur Python 3 mobilisant les six chapitres du cours B1.',
      active: 'exercices',
      body
    }
  };
}

/* ======================== Assemblage ======================== */

const LETTER_TO_INDEX = { A: '0', B: '1', C: '2', D: '3' };

function stripTags(s) {
  return String(s || '').replace(/<[^>]+>/g, '');
}

function toV2Chapter(ch, next) {
  // Déduit les notions de chaque QCM depuis les exercices pratiqués dans le même objectif (matrice A.4)
  const exMap = new Map();
  for (const e of ch.exercises || []) {
    const c = e && e.contract ? e.contract : e;
    if (c && c.id) exMap.set(c.id, c.notions || []);
  }
  const qNotions = new Map();
  for (const obj of ch.objectives || []) {
    const covers = obj.covers || [];
    const exNotions = [];
    for (const id of covers) {
      for (const nid of exMap.get(id) || []) {
        if (!exNotions.includes(nid)) exNotions.push(nid);
      }
    }
    for (const id of covers) {
      if (/^q\d+$/.test(id)) {
        const cur = qNotions.get(id) || [];
        for (const nid of exNotions) {
          if (!cur.includes(nid)) cur.push(nid);
        }
        qNotions.set(id, cur);
      }
    }
  }

  const questions = Array.isArray(ch.questions)
    ? ch.questions
    : (ch.qcm || []).map((q, idx) => {
        const qid = q.id || ('q' + (idx + 1));
        const refs = {};
        for (const [k, v] of Object.entries(q.refutations || {})) {
          refs[LETTER_TO_INDEX[k] !== undefined ? LETTER_TO_INDEX[k] : k] = v;
        }
        return {
          stem: q.stem,
          opts: q.options || q.opts,
          answer: q.answer,
          exp: q.why || q.exp,
          refutations: refs,
          notions: q.notions || qNotions.get(qid) || []
        };
      });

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
    : 'passez aux examens blancs et au projet de synthèse.';
  const mastery = (Array.isArray(ch.mastery) && ch.mastery[0] && ch.mastery[0].cls)
    ? ch.mastery
    : [
        { cls: 'low', text: '&lt; 50 % — Reprenez les blocs de notions et refaites les exercices guidés avant de retenter le QCM.' },
        { cls: 'mid', text: '50–69 % — Relisez les pièges et la carte mémo puis retravaillez les exercices semi-guidés.' },
        { cls: 'good', text: '70–94 % — Solide : vérifiez les cas limites sur les exercices autonomes.' },
        { cls: 'top', text: '≥ 95 % — Maîtrise atteinte — ' + nextLabel }
      ];

  const exercises = (ch.exercises || []).map(e => (e && e.contract ? e.contract : e));

  return Object.assign({}, ch, {
    memo,
    questions,
    mastery,
    exercises,
    next: next
      ? { href: 'chapitre' + next.n + '.html', label: 'Chapitre ' + next.n + ' — ' + next.title }
      : { href: '../atelier.html', label: 'Atelier Python 3' }
  });
}

function render(kit, course, chapterList) {
  const pages = {};

  const chaptersWithNav = chapterList.map((ch, idx) => toV2Chapter(ch, chapterList[idx + 1]));

  for (const ch of chaptersWithNav) {
    const rel = 'chapitres/chapitre' + ch.n + '.html';
    const body = kit.chapter(course, ch);
    pages[rel] = {
      title: 'Chapitre ' + ch.n + ' — ' + ch.title + ' | ' + course.brand,
      description: 'Chapitre ' + ch.n + ' du cours Python B1 : ' + ch.toc + ' Théorie, exemples résolus, exercices exécutés, QCM réfutés.',
      active: 'ch' + ch.n,
      dataChapter: ch.n,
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

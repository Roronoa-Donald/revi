'use strict';

/**
 * Chapitre 4 de « Python B1 » au gabarit V2 (Vague 2).
 * Notions : list (indexation 0 et -1, tranches, append, sort vs sorted, sum),
 * str.split / join / strip, tuple (immutabilité, dépaquetage), dict (get, items/keys/values), set.
 */

const exercises = require('./chapitre4-exercices');

const chapter = {
  template: 2,
  n: 4,
  title: 'Structures de données : listes, tuples, dictionnaires et ensembles',
  short: 'Structures de données',
  toc: 'Listes (indices, tranches, append, sort vs sorted, sum), découpage split/join/strip, tuples et dépaquetage, dictionnaires (.get, items/keys/values) et ensembles (set).',
  time: '≈ 3 h de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Stocker trois notes dans <code>note1</code>, <code>note2</code>, <code>note3</code> fonctionne pour trois valeurs, mais pas pour une promotion de 120 étudiants ni pour compter la fréquence des mots d’un texte. ' +
      'Python propose quatre structures de données intégrées, chacune taillée pour un besoin précis : <strong><code>list</code></strong>, <strong><code>tuple</code></strong>, <strong><code>dict</code></strong> et <strong><code>set</code></strong>.</p>',
    prereqs: [
      { ref: 'Ch.2 §3', notion: 'py.for', text: 'Parcourir une séquence élément par élément avec une boucle <code>for</code>.' },
      { ref: 'Ch.3 §1', notion: 'py.def', text: 'Écrire une fonction avec <code>def</code> et <code>return</code> et appeler <code>len()</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>manipuler</strong> une liste (<code>[]</code>, indices <code>0</code> et <code>-1</code>, tranches <code>[1:]</code>, <code>append</code>, <code>sum</code>) et distinguer <code>.sort()</code> de <code>sorted()</code> ;', covers: ['q1', 'q2', 'q3', 'py-c4-e4', 'py-c4-e5', 'py-c3-e1', 'py-c4-e1'] },
    { text: '<strong>découper</strong> et <strong>assembler</strong> des chaînes avec <code>.split()</code>, <code>.strip()</code> et <code>.join()</code> ;', covers: ['q4', 'py-c4-e6', 'py-c4-e2'] },
    { text: '<strong>utiliser</strong> un <code>tuple</code> pour figer une séquence ou renvoyer plusieurs valeurs par dépaquetage ;', covers: ['q5', 'q6', 'py-c4-e4', 'py-c3-e1', 'py-c4-e1'] },
    { text: '<strong>exploiter</strong> un dictionnaire (<code>dict</code>, <code>.get()</code>, <code>.items()</code>) pour compter ou indexer, et un <code>set</code> pour supprimer les doublons.', covers: ['q7', 'q8', 'q9', 'q10', 'py-c4-e4', 'py-c4-e6', 'py-c4-e7', 'py-c4-e3'] }
  ],

  blocks: [
    {
      title: 'Les listes : indexation, tranches, append, sort vs sorted et sum',
      notions: ['py.list', 'py.list-methods'],
      explanation:
        '<p>Une <strong>liste</strong> (<code>list</code>) est une collection <strong>ordonnée et modifiable</strong>, écrite entre crochets <code>[...]</code>. ' +
        'On y ajoute un élément en fin de liste avec <code>liste.append(x)</code> et la fonction intégrée <code>sum(liste)</code> additionne directement ses valeurs numériques. ' +
        'Les indices commencent toujours à <strong><code>0</code></strong> ; les indices négatifs comptent depuis la fin (<code>notes[-1]</code> est le dernier élément). Une <strong>tranche</strong> <code>notes[debut:fin]</code> extrait une sous-liste (<code>fin</code> exclu ; <code>notes[1:]</code> prend tout à partir de l’indice 1).</p>' +
        '<pre><code>notes = [12, 15, 9]\nnotes.append(18)           # [12, 15, 9, 18] (modifie sur place)\nprint(notes[0], notes[-1]) # 12 18\nprint(notes[1:])           # [15, 9, 18]\nprint(sum(notes))          # 54</code></pre>' +
        '<p><strong>Piège classique — <code>.sort()</code> contre <code>sorted()</code> :</strong></p>' +
        '<ul>' +
        '<li><code>notes.sort()</code> trie la liste <strong>sur place</strong> et renvoie <strong><code>None</code></strong> ;</li>' +
        '<li><code>sorted(notes)</code> renvoie une <strong>nouvelle liste triée</strong> sans modifier l’originale.</li>' +
        '</ul>',
      analogy:
        'un classeur à anneaux numérotés à partir de la page 0 : on peut ajouter une feuille à la fin (<code>append</code>), consulter la dernière feuille directement (<code>[-1]</code>), ou réorganiser le classeur sur place (<code>.sort()</code>) plutôt que d’en faire une photocopie triée (<code>sorted()</code>).',
      worked: {
        title: 'filtrer et trier les notes >= 10 de [8, 15, 10, 6]',
        steps: [
          { label: 'Initialisation', before: 'notes = [8, 15, 10, 6]', after: 'admis = [] (liste vide).' },
          { label: 'Boucle for note in notes', before: 'Teste chaque note >= 10', after: '15 et 10 sont ajoutés : admis = [15, 10].' },
          { label: 'Tri sans perte', before: 'tries = sorted(admis)', after: 'tries = [10, 15], admis reste [15, 10].' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>tries = notes.sort()</code> puis afficher <code>None</code>, ou lire <code>notes[len(notes)]</code> (<code>IndexError</code>).',
        correction: 'Écrivez soit <code>tries = sorted(notes)</code>, soit <code>notes.sort()</code> sur une ligne seule. Le dernier indice valide est <code>len(notes) - 1</code> (ou <code>-1</code>).',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>sorted()</code> sert une nouvelle liste ; <code>.sort()</code> trie sur place et rend <code>None</code>. »',
      practice: ['py-c4-e5']
    },
    {
      title: 'Découper et recoller des chaînes : split, strip et join',
      notions: ['py.str-split'],
      explanation:
        '<p>Lorsque des données arrivent sur une seule ligne (comme <code>"Jean 12 15 14"</code>), trois méthodes de <code>str</code> font le pont entre texte et liste :</p>' +
        '<ul>' +
        '<li><code>ligne.split()</code> découpe sur les espaces (un ou plusieurs) et renvoie une <code>list</code> de <code>str</code> ; <code>ligne.split(",")</code> découpe sur une virgule ;</li>' +
        '<li><code>ligne.strip()</code> retire les espaces et sauts de ligne au début et à la fin d’une chaîne ;</li>' +
        '<li><code>", ".join(liste_de_str)</code> recolle une liste de chaînes en une seule chaîne en insérant le séparateur <code>", "</code> entre chaque élément.</li>' +
        '</ul>' +
        '<pre><code>ligne = "  Jean 12 15 14  "\nmorceaux = ligne.strip().split()  # ["Jean", "12", "15", "14"]\nnom = morceaux[0]                 # "Jean"\nnotes_txt = morceaux[1:]          # ["12", "15", "14"]\nprint("-".join(notes_txt))        # "12-15-14"</code></pre>',
      analogy:
        'des ciseaux (<code>split</code>) qui découpent un ruban de texte en étiquettes rangées dans une liste, un massicot (<code>strip</code>) qui rogne les marges blanches aux extrémités, et de la colle (<code>join</code>) qui réassemble les étiquettes avec un intercalaire choisi.',
      worked: {
        title: 'extraire nom et moyenne de la ligne "Jean 12 15 14"',
        steps: [
          { label: 'Découpage', before: 'morceaux = "Jean 12 15 14".split()', after: '["Jean", "12", "15", "14"] (tous de type str).' },
          { label: 'Séparation nom / notes', before: 'morceaux[0] et morceaux[1:]', after: 'nom = "Jean" ; notes_txt = ["12", "15", "14"].' },
          { label: 'Conversion et calcul', before: 'int("12") + int("15") + int("14")', after: 'total = 41 ; moyenne = 41 / 3 = 13.666… → "13.67".' }
        ]
      },
      pitfall: {
        symptom: 'Additionner directement les éléments issus de <code>.split()</code> (ce sont des <code>str</code>, pas des <code>int</code>) ou appeler <code>", ".join([1, 2])</code> (<code>TypeError</code> sur des entiers).',
        correction: 'Convertissez chaque morceau numérique avec <code>int()</code> ou <code>float()</code> ; pour <code>.join()</code>, vérifiez que tous les éléments sont des <code>str</code>.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>split</code> coupe une chaîne en liste ; <code>join</code> colle une liste de chaînes en chaîne. »',
      practice: ['py-c4-e2']
    },
    {
      title: 'Les tuples : immuabilité et retour multiple',
      notions: ['py.tuple'],
      explanation:
        '<p>Un <strong>tuple</strong> est une séquence ordonnée <strong>immuable</strong> (non modifiable après création), écrite entre parenthèses <code>(a, b)</code> ou construite avec <code>tuple(ma_liste)</code>. ' +
        'Attention : un tuple vide s’écrit <code>()</code> et un tuple d’un seul élément exige une virgule <code>(42,)</code>.</p>' +
        '<p>En Python, les tuples servent couramment à <strong>renvoyer plusieurs valeurs</strong> depuis une fonction puis à les récupérer par <strong>dépaquetage</strong> (<em>unpacking</em>) :</p>' +
        '<pre><code>def bornes(valeurs):\n    return min(valeurs), max(valeurs)\n\npetit, grand = bornes([12, 4, 19])  # petit = 4, grand = 19</code></pre>',
      analogy:
        'un dossier plastifié à chaud : on peut lire chaque page par son numéro d’indice, mais on ne peut ni en arracher ni en insérer une nouvelle — idéal pour transmettre un couple de coordonnées ou un résultat de fonction garanti intact.',
      worked: {
        title: 'dépaqueter le couple renvoyé par calcul_statistiques([12, 18])',
        steps: [
          { label: 'return total / len(liste), maximum', before: 'total = 30, len = 2, max = 18', after: 'La fonction renvoie le tuple (15.0, 18).' },
          { label: 'moyenne, maximum = ...', before: 'Dépaquetage en deux variables', after: 'moyenne reçoit 15.0, maximum reçoit 18.' },
          { label: 'Tentative de modification', before: 't = (15.0, 18) ; t[0] = 16', after: 'TypeError : un tuple ne supporte pas l’affectation par indice.' }
        ]
      },
      pitfall: {
        symptom: 'Tenter d’appeler <code>.append()</code> ou de modifier <code>t[0] = ...</code> sur un tuple (<code>AttributeError</code> ou <code>TypeError</code>).',
        correction: 'Travaillez dans une <code>list</code> tant que vous ajoutez ou modifiez des éléments, puis convertissez avec <code>tuple(liste)</code> à la fin si vous devez figer le résultat.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« Crochets <code>[]</code> = liste modifiable ; parenthèses <code>()</code> = tuple figé ; virgule après <code>return</code> = tuple dépaquetable. »',
      practice: ['py-c3-e1', 'py-c4-e1']
    },
    {
      title: 'Dictionnaires (dict) et ensembles (set)',
      notions: ['py.dict', 'py.dict-methods', 'py.set'],
      explanation:
        '<p>Un <strong>dictionnaire</strong> (<code>dict</code>) associe des <strong>clés uniques</strong> à des valeurs entre accolades <code>{cle: valeur}</code> (depuis Python 3.7, il conserve l’ordre d’insertion des clés). ' +
        'Accéder à une clé absente via <code>d[cle]</code> lève <code>KeyError</code> ; la méthode <strong><code>d.get(cle, defaut)</code></strong> renvoie <code>defaut</code> sans erreur. Les vues <code>.keys()</code>, <code>.values()</code> et <code>.items()</code> (couples <code>(cle, valeur)</code>) permettent de le parcourir.</p>' +
        '<pre><code>comptes = {}\nfor mot in "le chat le rat".split():\n    comptes[mot] = comptes.get(mot, 0) + 1\nfor mot, nb in comptes.items():\n    print(mot, nb)</code></pre>' +
        '<p>Un <strong>ensemble</strong> (<code>set</code>) stocke des éléments <strong>uniques</strong> sans ordre garanti : on l’écrit avec <code>set(["a", "b", "a"])</code> ou en forme littérale non vide entre accolades <code>{"a", "b"}</code> (attention : un ensemble vide s’écrit toujours <code>set()</code>, car <code>{}</code> crée un dictionnaire vide).</p>',
      analogy:
        'un dictionnaire est un annuaire téléphonique (on cherche directement par le nom-clé pour trouver le numéro-valeur), tandis qu’un <code>set</code> est une liste d’émargement où chaque nom ne peut figurer qu’une seule fois.',
      worked: {
        title: 'compter les occurrences dans "a b a" avec comptes.get(mot, 0)',
        steps: [
          { label: 'mot = "a" (1re fois)', before: 'comptes = {}', after: 'comptes.get("a", 0) vaut 0 → comptes["a"] = 1.' },
          { label: 'mot = "b"', before: 'comptes = {"a": 1}', after: 'comptes.get("b", 0) vaut 0 → comptes["b"] = 1.' },
          { label: 'mot = "a" (2e fois)', before: 'comptes = {"a": 1, "b": 1}', after: 'comptes.get("a", 0) vaut 1 → comptes["a"] = 2.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire <code>comptes[mot] += 1</code> sur une clé pas encore présente (<code>KeyError</code>), ou croire que <code>{}</code> crée un <code>set</code> vide.',
        correction: 'Utilisez <code>comptes[mot] = comptes.get(mot, 0) + 1</code> pour compter ; écrivez <code>set()</code> pour un ensemble vide et <code>{}</code> pour un dictionnaire vide.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>.get(cle, 0)</code> pare <code>KeyError</code> ; <code>{}</code> est un <code>dict</code> vide, <code>set()</code> est un ensemble vide. »',
      practice: ['py-c4-e4', 'py-c4-e6', 'py-c4-e7', 'py-c4-e3']
    }
  ],

  memo: [
    { notion: 'list', line: 'Ordonnée, modifiable : [a, b], [-1] dernier, [1:] tranche, append(), sum(), sorted() (copie) vs .sort() (None).', example: 'sorted([3, 1, 2]) → [1, 2, 3]' },
    { notion: 'split / strip / join', line: 'split() coupe un str en list ; strip() nettoie les bords ; sep.join(L) recolle des str.', example: '", ".join(["a", "b"]) → "a, b"' },
    { notion: 'tuple', line: 'Ordonnée, immuable : (a, b), tuple(L), retour multiple return a, b + dépaquetage.', example: 'm, M = stats(notes)' },
    { notion: 'dict', line: 'Clé→valeur (ordre d’insertion) : d.get(k, 0) sans KeyError ; .keys(), .values(), .items().', example: 'c[m] = c.get(m, 0) + 1' },
    { notion: 'set', line: 'Éléments uniques sans doublon ; ensemble vide = set() (pas {}).', example: 'sorted(set(["b", "a", "b"]))' }
  ],

  qcm: [
    {
      id: 'q1',
      stem: 'Avec <code>notes = [10, 14, 18]</code>, que vaut <code>notes[-1]</code> ?',
      options: [
        '10',
        '18',
        'IndexError',
        '-1'
      ],
      answer: 1,
      why: 'En Python, l’indice -1 désigne toujours le dernier élément de la liste, ici 18.',
      refutations: {
        A: '10 est le premier élément, accessible par l’indice 0 (ou -3), pas par -1.',
        C: 'Les indices négatifs de -1 à -len(liste) sont valides et ne lèvent pas IndexError.',
        D: '-1 est l’indice demandé, pas la valeur stockée dans la liste.'
      }
    },
    {
      id: 'q2',
      stem: 'Que contient la variable <code>r</code> après <code>L = [3, 1, 2]; r = L.sort()</code> ?',
      options: [
        '[1, 2, 3]',
        '[3, 1, 2]',
        'None',
        '3'
      ],
      answer: 2,
      why: 'La méthode .sort() trie la liste L sur place et renvoie systématiquement None (contrairement à sorted(L)).',
      refutations: {
        A: '[1, 2, 3] est désormais le contenu de L elle-même, pas la valeur de retour affectée à r.',
        B: 'L a bien été modifiée sur place ; de plus .sort() ne renvoie pas une copie de l’ancienne liste.',
        D: '.sort() ne renvoie pas la longueur de la liste ; c’est le rôle de len(L).'
      }
    },
    {
      id: 'q3',
      stem: 'Avec <code>vals = [10, 20, 30, 40]</code>, que renvoie la tranche <code>vals[1:3]</code> ?',
      options: [
        '[20, 30]',
        '[10, 20, 30]',
        '[20, 30, 40]',
        '[10, 20]'
      ],
      answer: 0,
      why: 'La tranche [1:3] inclut l’indice 1 (20) et l’indice 2 (30), et exclut la borne haute 3 (40).',
      refutations: {
        B: 'L’indice 0 (10) n’est pas inclus quand la tranche démarre à 1.',
        C: 'La borne haute 3 est toujours exclue en Python, comme dans range(1, 3).',
        D: '[10, 20] correspond à vals[0:2] (ou vals[:2]), pas à vals[1:3].'
      }
    },
    {
      id: 'q4',
      stem: 'Quel est le type des éléments de la liste renvoyée par <code>"12 15 18".split()</code> ?',
      options: [
        'Des entiers (int) car la chaîne ne contient que des chiffres',
        'Des flottants (float) prêts pour le calcul d’une moyenne',
        'Un seul tuple contenant trois nombres entiers',
        'Des chaînes de caractères (str) à convertir avant de calculer'
      ],
      answer: 3,
      why: '.split() découpe un str en une list de str : ["12", "15", "18"] ; il faut appeler int() sur chaque élément pour calculer.',
      refutations: {
        A: '.split() ne convertit jamais les morceaux en nombres, même s’ils ne contiennent que des chiffres.',
        B: 'Aucune conversion automatique en float n’est faite par .split().',
        C: '.split() renvoie toujours une list de chaînes, jamais un tuple d’entiers.'
      }
    },
    {
      id: 'q5',
      stem: 'Quelle opération échoue avec <code>TypeError</code> sur un <code>tuple</code> <code>t = (10, 20, 30)</code> ?',
      options: [
        '<code>len(t)</code>',
        '<code>t[0] = 99</code>',
        '<code>t[-1]</code>',
        '<code>a, b, c = t</code>'
      ],
      answer: 1,
      why: 'Un tuple est immuable : tenter de remplacer un élément par indice (t[0] = 99) lève TypeError.',
      refutations: {
        A: 'len(t) lit simplement la taille du tuple (3) sans le modifier.',
        C: 't[-1] lit le dernier élément (30) ; la lecture par indice est totalement autorisée.',
        D: 'Le dépaquetage a, b, c = t lit les trois valeurs sans modifier le tuple.'
      }
    },
    {
      id: 'q6',
      stem: 'Comment écrire un <code>tuple</code> contenant uniquement l’entier <code>7</code> ?',
      options: [
        '<code>(7,)</code>',
        '<code>(7)</code>',
        '<code>[7]</code>',
        '<code>{7}</code>'
      ],
      answer: 0,
      why: 'C’est la virgule qui fabrique le tuple à un élément : (7,) est un tuple, alors que (7) est un simple entier entre parenthèses.',
      refutations: {
        B: 'Sans virgule, (7) est évalué comme l’entier 7 (type int) avec des parenthèses mathématiques.',
        C: '[7] entre crochets crée une liste (list), pas un tuple.',
        D: '{7} entre accolades crée un ensemble (set), pas un tuple.'
      }
    },
    {
      id: 'q7',
      stem: 'Que vaut <code>{"a": 1}.get("b", 0)</code> ?',
      options: [
        'KeyError',
        'None',
        '1',
        '0'
      ],
      answer: 3,
      why: 'La clé "b" est absente du dictionnaire : .get("b", 0) renvoie la valeur par défaut fournie (0) sans erreur.',
      refutations: {
        A: 'KeyError se produirait avec {"a": 1}["b"], justement évité par .get().',
        B: 'None serait renvoyé par .get("b") sans second argument, pas quand 0 est fourni.',
        C: '1 est la valeur associée à la clé "a", pas à la clé absente "b".'
      }
    },
    {
      id: 'q8',
      stem: 'Que renvoie <code>d.items()</code> sur un dictionnaire <code>d = {"Awa": 16, "Tom": 12}</code> ?',
      options: [
        'Uniquement la liste des clés ["Awa", "Tom"]',
        'Uniquement la somme de toutes les valeurs numériques',
        'Les paires (clé, valeur) prêtes pour for nom, note in d.items()',
        'Un nouveau dictionnaire dont clés et valeurs sont inversées'
      ],
      answer: 2,
      why: '.items() fournit les couples (clé, valeur), directement dépaquetables dans une boucle for cle, val in d.items().',
      refutations: {
        A: 'Obtenir uniquement les clés est le rôle de .keys(), pas de .items().',
        B: 'Pour sommer les valeurs, on utilise sum(d.values()), pas .items().',
        D: '.items() n’inverse rien et ne crée pas de dictionnaire.'
      }
    },
    {
      id: 'q9',
      stem: 'Quel est le type de <code>x = {}</code> en Python ?',
      options: [
        'dict (dictionnaire vide)',
        'set (ensemble vide)',
        'tuple vide',
        'list vide'
      ],
      answer: 0,
      why: 'En Python, {} crée toujours un dictionnaire vide (dict) ; pour un ensemble vide il faut écrire set().',
      refutations: {
        B: 'Un ensemble vide s’écrit obligatoirement set(), jamais {}.',
        C: 'Un tuple vide s’écrit avec des parenthèses (), jamais avec des accolades.',
        D: 'Une liste vide s’écrit avec des crochets [], jamais avec des accolades.'
      }
    },
    {
      id: 'q10',
      stem: 'Que vaut <code>len(set(["py", "sql", "py", "git"]))</code> ?',
      options: [
        '4',
        '2',
        '3',
        '1'
      ],
      answer: 2,
      why: 'Un set élimine les doublons : "py" n’est conservé qu’une seule fois, il reste 3 éléments distincts ("py", "sql", "git").',
      refutations: {
        A: '4 est la longueur de la liste initiale avec le doublon "py" compté deux fois.',
        B: 'Seul le doublon "py" est fusionné ; les trois mots distincts restent tous présents.',
        D: 'Trois mots différents figurent dans la liste, pas un seul.'
      }
    }
  ],

  exercises,

  flashcards: [
    { q: 'Quelle est la différence entre L.sort() et sorted(L) ?', a: '<code>L.sort()</code> trie la liste <strong>sur place</strong> et renvoie <code>None</code> ; <code>sorted(L)</code> renvoie une <strong>nouvelle liste triée</strong> sans modifier <code>L</code>.' },
    { q: 'Que renvoie d.get("b", 0) si "b" n’est pas dans d ?', a: 'Il renvoie <code>0</code> sans lever <code>KeyError</code> (contrairement à <code>d["b"]</code>).' },
    { q: 'Comment créer un ensemble (set) vide vs un dictionnaire (dict) vide ?', a: '<code>{}</code> crée un <code>dict</code> vide ; un <code>set</code> vide s’écrit obligatoirement <code>set()</code>.' },
    { q: 'À quoi sert la tranche L[1:] et l’indice L[-1] ?', a: '<code>L[-1]</code> renvoie le dernier élément ; <code>L[1:]</code> renvoie une sous-liste contenant tous les éléments à partir de l’indice 1.' }
  ],

  mastery: [
    'Je manipule les listes (indices 0/-1, tranches, append, sum) sans confondre .sort() et sorted().',
    'Je découpe et recolle du texte avec .split(), .strip() et .join() en convertissant les nombres.',
    'J’utilise les tuples pour figer une séquence ou renvoyer plusieurs valeurs par dépaquetage.',
    'J’utilise dict (.get, .items) pour indexer/compter sans KeyError et set pour dédoublonner.'
  ]
};

module.exports = chapter;

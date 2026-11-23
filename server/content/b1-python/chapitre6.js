'use strict';

/**
 * Chapitre 6 de « Python B1 » au gabarit V2 (Vague 2).
 * Notions : trois familles d'erreurs, lecture de traceback de bas en haut,
 * gestion des exceptions (try / except ciblé / else / finally / raise),
 * démarche de débogage et bonnes pratiques (PEP 8, docstrings).
 */

const exercises = require('./chapitre6-exercices');

const chapter = {
  template: 2,
  n: 6,
  title: 'Erreurs, exceptions et débogage',
  short: 'Exceptions & débogage',
  toc: 'Les trois familles d’erreurs, lire une traceback de bas en haut, try / except ciblé / else / finally et raise, démarche de débogage et conventions PEP 8.',
  time: '≈ 2 h 30 de travail',

  before: {
    why:
      '<p><strong>Situation.</strong> Un utilisateur tape <code>"abc"</code> quand votre programme attend une note, un fichier <code>config.txt</code> manque au démarrage, ou votre boucle renvoie 20 au lieu de 30 sans afficher le moindre message d’erreur. ' +
      'Savoir <strong>lire une traceback</strong>, <strong>protéger les opérations risquées</strong> avec <code>try / except</code> ciblé et <strong>déboguer méthodiquement</strong> fait la différence entre un script fragile et un programme fiable.</p>',
    prereqs: [
      { ref: 'Ch.3 §4', notion: 'py.math', text: 'Écrire une fonction avec <code>def</code> et utiliser <code>import math</code>.' },
      { ref: 'Ch.4 §1', notion: 'py.list', text: 'Connaître les indices valides d’une liste (<code>0</code> à <code>len(L) - 1</code>) et les clés d’un dictionnaire.' },
      { ref: 'Ch.5 §1', notion: 'py.open', text: 'Ouvrir et lire un fichier avec <code>with open(...)</code>.' }
    ]
  },

  objectives: [
    { text: '<strong>distinguer</strong> les trois familles d’erreurs (syntaxe, exécution, logique) et reconnaître les exceptions courantes (<code>ValueError</code>, <code>IndexError</code>, <code>KeyError</code>, <code>ZeroDivisionError</code>, <code>FileNotFoundError</code>) ;', covers: ['q1', 'q2', 'q3', 'py-c6-e4', 'py-c6-e8', 'py-c6-e1', 'py-c6-e2'] },
    { text: '<strong>lire</strong> une traceback Python de bas en haut pour localiser rapidement le type d’erreur et la ligne fautive ;', covers: ['q4', 'py-c6-e5', 'py-c6-e1'] },
    { text: '<strong>protéger</strong> un traitement avec <code>try / except</code> ciblé (plus <code>else</code> / <code>finally</code>) et <strong>signaler</strong> une précondition violée avec <code>raise</code> ;', covers: ['q5', 'q6', 'q7', 'q8', 'py-c6-e5', 'py-c6-e6', 'py-c6-e7', 'py-c6-e2', 'py-c6-e3'] },
    { text: '<strong>appliquer</strong> une méthode de débogage (cas minimal, inspection, cas limites) et les conventions lisibles de <strong>PEP 8</strong>.', covers: ['q9', 'q10', 'py-c6-e8', 'py-c6-e1'] }
  ],

  blocks: [
    {
      title: 'Les trois familles d’erreurs et les exceptions usuelles',
      notions: ['concept.erreurs'],
      explanation:
        '<p>Tout bug Python appartient à l’une de ces <strong>trois familles</strong> :</p>' +
        '<ul>' +
        '<li><strong>Erreur de syntaxe</strong> (<code>SyntaxError</code>, <code>IndentationError</code>) : détectée <em>avant</em> l’exécution (deux-points manquants, parenthèse non fermée, mauvais alignement) ; le programme ne démarre même pas.</li>' +
        '<li><strong>Erreur d’exécution</strong> (<em>exception</em>) : le code est syntaxiquement correct, mais une opération échoue pendant le déroulement.</li>' +
        '<li><strong>Erreur logique</strong> : le programme tourne jusqu’au bout sans aucun message d’erreur, mais calcule un résultat faux (ex. <code>range(1, n)</code> au lieu de <code>range(1, n + 1)</code>).</li>' +
        '</ul>' +
        '<table><thead><tr><th>Exception</th><th>Cause typique</th><th>Exemple déclencheur</th></tr></thead><tbody>' +
        '<tr><td><code>ValueError</code></td><td>Type correct mais valeur invalide</td><td><code>int("abc")</code>, <code>math.sqrt(-4)</code></td></tr>' +
        '<tr><td><code>ZeroDivisionError</code></td><td>Division ou modulo par zéro</td><td><code>10 / 0</code>, <code>7 % 0</code></td></tr>' +
        '<tr><td><code>IndexError</code></td><td>Indice hors <code>[0, len(L) - 1]</code></td><td><code>[10, 20][2]</code></td></tr>' +
        '<tr><td><code>KeyError</code></td><td>Clé absente d’un dictionnaire</td><td><code>{"a": 1}["z"]</code></td></tr>' +
        '<tr><td><code>TypeError</code></td><td>Opération entre types incompatibles</td><td><code>15 + "/20"</code></td></tr>' +
        '<tr><td><code>FileNotFoundError</code></td><td>Fichier introuvable en mode <code>"r"</code></td><td><code>open("absent.txt", "r")</code></td></tr>' +
        '</tbody></table>',
      analogy:
        'une recette de cuisine : une faute d’orthographe illisible sur la fiche empêche même de commencer (<strong>syntaxe</strong>) ; casser le saladier en plein milieu arrête la préparation (<strong>exception</strong>) ; mettre du sel à la place du sucre va jusqu’au bout mais donne un gâteau immangeable (<strong>erreur logique</strong>).',
      worked: {
        title: 'classer trois incidents rencontrés dans un TP',
        steps: [
          { label: 'Incident 1 : if x == 5 (sans :)', before: 'Avant lancement', after: 'SyntaxError : Python refuse même de lancer la ligne 1.' },
          { label: 'Incident 2 : notes[len(notes)]', before: 'Liste de 3 notes (indices 0..2)', after: 'IndexError à l’exécution : l’indice 3 n’existe pas.' },
          { label: 'Incident 3 : total = 0 dans la boucle', before: 'Pas de message d’erreur', after: 'Erreur logique : total est écrasé à chaque tour et le résultat est faux.' }
        ]
      },
      pitfall: {
        symptom: 'Croire qu’un programme « marche » parce qu’il ne déclenche aucune exception rouge dans la console.',
        correction: 'Testez toujours votre programme sur des cas simples vérifiés à la main et sur les cas limites (0, 1 élément, bornes exactes) pour débusquer les erreurs logiques.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« Syntaxe bloque avant, Exception stoppe pendant, Logique ment à la fin. »',
      practice: ['py-c6-e4']
    },
    {
      title: 'Lire une traceback de bas en haut',
      notions: ['concept.traceback'],
      explanation:
        '<p>Quand une exception interrompt le programme, Python affiche une <strong>traceback</strong> (trace de la pile d’appels). Beaucoup de débutants paniquent devant ses cinq lignes alors qu’elle donne la solution en deux secondes si on la lit <strong>de bas en haut</strong> :</p>' +
        '<pre><code>Traceback (most recent call last):\n  File "programme.py", line 4, in &lt;module&gt;\n    print(scores["Tom"])\nKeyError: \'Tom\'</code></pre>' +
        '<ol>' +
        '<li><strong>Dernière ligne (tout en bas)</strong> : le type exact de l’exception (<code>KeyError</code>) et la raison précise (<code>\'Tom\'</code>).</li>' +
        '<li><strong>Ligne juste au-dessus</strong> : le numéro de ligne (<code>line 4</code>) et l’instruction exacte où l’erreur s’est produite.</li>' +
        '<li><strong>Lignes plus haut (si fonctions imbriquées)</strong> : la chaîne d’appels qui a mené jusqu’à cette fonction.</li>' +
        '</ol>',
      analogy:
        'un constat d’accident lu à l’envers : on regarde d’abord la conclusion en bas de page (« quel dégât et où »), puis on remonte seulement si nécessaire pour savoir quel appel a conduit à cette fonction.',
      worked: {
        title: 'diagnostiquer KeyError sur scores = {"Awa": 15} ; print(scores["Tom"])',
        steps: [
          { label: 'Étape 1 : bas de la trace', before: 'KeyError: \'Tom\'', after: 'La clé "Tom" n’existe pas dans le dictionnaire.' },
          { label: 'Étape 2 : ligne fautive', before: 'print(scores["Tom"])', after: 'L’accès direct par crochets échoue dès qu’une clé est absente.' },
          { label: 'Étape 3 : correction', before: 'print(scores.get("Tom", 0))', after: 'Utiliser .get() ou tester if "Tom" in scores: supprime l’exception.' }
        ]
      },
      pitfall: {
        symptom: 'Ignorer le message de la traceback et modifier des lignes au hasard en espérant que l’erreur disparaisse.',
        correction: 'Commencez systématiquement par la toute dernière ligne (nom + message), puis rendez-vous au numéro de ligne indiqué juste au-dessus.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« Traceback = lecture par le BAS : d’abord QUOI (exception), ensuite OÙ (numéro de ligne). »',
      practice: []
    },
    {
      title: 'Gérer et déclencher des exceptions : try, except, else, finally et raise',
      notions: ['py.try'],
      explanation:
        '<p>Un bloc <code>try / except</code> intercepte une exception <strong>attendue et ciblée</strong> pour éviter l’arrêt brutal du programme. On peut enchaîner plusieurs clauses <code>except</code> distinctes, un <code>else</code> (exécuté uniquement si aucune exception n’a eu lieu) et un <code>finally</code> (exécuté <strong>dans tous les cas</strong>, erreur ou non).</p>' +
        '<pre><code>try:\n    age = int(input())\nexcept ValueError:\n    print("âge non entier")\nelse:\n    print("Âge enregistré :", age)\nfinally:\n    print("fin du contrôle")</code></pre>' +
        '<p><strong>Règle d’or :</strong> n’écrivez jamais un <code>except:</code> nu (sans type d’exception) : il avalerait silencieusement une faute de frappe (<code>NameError</code>) ou un vrai bug au lieu de le signaler.</p>' +
        '<p><strong>Signaler une précondition violée avec <code>raise</code> :</strong> dans une fonction, <code>raise ValueError("message")</code> interrompt la fonction et transmet l’alarme à l’appelant, qui choisit ensuite comment la rattraper :</p>' +
        '<pre><code>def valider_note(note):\n    if note &lt; 0 or note &gt; 20:\n        raise ValueError("note hors [0, 20]")\n    return note</code></pre>',
      analogy:
        'un disjoncteur différentiel sur un tableau électrique : chaque <code>except</code> protège un circuit précis (<code>ValueError</code>, <code>FileNotFoundError</code>) sans éteindre toute la maison ; <code>raise</code> est le détecteur qui déclenche l’alarme dès qu’une entrée interdite arrive.',
      worked: {
        title: 'suivre valider_note(25) appelé dans try / except ValueError',
        steps: [
          { label: 'Appel dans try', before: 'valider_note(25)', after: 'La condition note > 20 est vraie dans valider_note().' },
          { label: 'raise ValueError', before: 'raise ValueError("note hors [0, 20]")', after: 'La fonction s’interrompt avant return et remonte ValueError.' },
          { label: 'except ValueError', before: 'Rattrapage côté appelant', after: 'Le bloc except s’exécute et le programme se termine proprement.' }
        ]
      },
      pitfall: {
        symptom: 'Écrire un <code>except:</code> nu qui cache toutes les erreurs, ou confondre <code>return "erreur"</code> avec <code>raise ValueError(...)</code> quand la fonction doit signaler une exception.',
        correction: 'Spécifiez toujours la classe exacte après <code>except</code> (<code>ValueError</code>, <code>FileNotFoundError</code>, <code>ZeroDivisionError</code>) et utilisez <code>raise</code> pour déclencher l’exception.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« <code>raise</code> sonne l’alarme, <code>except TypePrécis:</code> la rattrape, <code>finally</code> passe toujours après. »',
      practice: ['py-c6-e5', 'py-c6-e6', 'py-c6-e7', 'py-c6-e2', 'py-c6-e3']
    },
    {
      title: 'Démarche de débogage et bonnes pratiques PEP 8',
      notions: ['concept.debogage'],
      explanation:
        '<p>Face à un programme qui produit un mauvais résultat, la méthode scientifique en <strong>quatre étapes</strong> fait gagner un temps considérable :</p>' +
        '<ol>' +
        '<li><strong>Reproduire</strong> sur la plus petite entrée qui échoue (ex. <code>n = 2</code> plutôt que <code>n = 1000</code>).</li>' +
        '<li><strong>Formuler une hypothèse</strong> (borne de <code>range</code> ? variable réinitialisée dans la boucle ? mauvaise condition ?).</li>' +
        '<li><strong>Inspecter</strong> l’état intermédiaire en ajoutant temporairement un <code>print(f"DEBUG i={i}, total={total}")</code> (puis le retirer une fois corrigé).</li>' +
        '<li><strong>Vérifier les cas limites</strong> : 0, liste d’un seul élément, nombres négatifs, égalité exacte sur un seuil.</li>' +
        '</ol>' +
        '<p>Enfin, respecter <strong>PEP 8</strong> (le guide de style officiel de Python) prévient de nombreux bugs : indentation de <strong>4 espaces</strong> (jamais un mélange tabulations/espaces), noms explicites en <code>snake_case</code> (<code>calculer_moyenne</code>), espaces autour des opérateurs (<code>a + b</code>), imports en haut du fichier et une courte <strong>docstring</strong> entre triples guillemets sous <code>def</code> (<code>"""Calcule la moyenne."""</code>).</p>',
      analogy:
        'un mécanicien qui ne change pas tout le moteur au hasard : il reproduit le bruit à l’arrêt (cas minimal), mesure une pression précise (<code>print</code> de trace), remplace la seule pièce fautive, puis teste à froid et à chaud (cas limites).',
      worked: {
        title: 'déboguer compter_positifs([3, -1, 5]) qui renvoie 1 au lieu de 2',
        steps: [
          { label: 'Reproduire sur 3 valeurs', before: 'Attendu : 2 (3 et 5)', after: 'Le code renvoie 1.' },
          { label: 'Inspecter par print', before: 'print(v, nb) dans la boucle', after: 'On observe que nb repart à 0 à chaque tour parce que nb = 0 a été placé dans le for.' },
          { label: 'Corriger et vérifier', before: 'Déplacer nb = 0 avant la boucle', after: '[3, -1, 5] → 2, [-2, -5] → 0, [] → 0 : corrigé !' }
        ]
      },
      pitfall: {
        symptom: 'Oublier de retirer ses <code>print("DEBUG ...")</code> temporaires avant de soumettre le programme (ce qui fait échouer la comparaison de sortie exacte).',
        correction: 'Une fois le bug corrigé, supprimez chaque affichage de trace temporaire et relancez le test sur l’exemple de l’énoncé.',
        source: 'constat récurrent en TP B1'
      },
      mnemonic: '« Reproduire petit → Observer → Corriger → Tester les bornes (et nettoyer ses <code>print</code> de debug). »',
      practice: ['py-c6-e8', 'py-c6-e1']
    }
  ],

  memo: [
    { notion: '3 familles d’erreurs', line: 'SyntaxError (avant exécution) · Exception (pendant) · Erreur logique (tourne mais résultat faux).', example: 'range(1, n) oublie n' },
    { notion: 'Exceptions clés', line: 'ValueError · ZeroDivisionError · IndexError · KeyError · TypeError · FileNotFoundError.', example: 'int("abc") → ValueError' },
    { notion: 'Traceback', line: 'Lire de BAS en HAUT : dernière ligne = type + cause ; au-dessus = numéro de ligne fautive.', example: 'IndexError: list index out of range' },
    { notion: 'try / except / raise', line: 'Toujours cibler l’exception (jamais except: nu) ; else si succès ; finally toujours ; raise signale.', example: 'if n < 0: raise ValueError("...")' },
    { notion: 'Débogage & PEP 8', line: 'Cas minimal, print de trace temporaire, cas limites (0, 1 élément, bornes). 4 espaces, snake_case.', example: 'def calculer_moyenne(notes):' }
  ],

  qcm: [
    {
      id: 'q1',
      stem: 'Quelle exception Python lève l’expression <code>int("abc")</code> ?',
      options: [
        'TypeError',
        'ValueError',
        'SyntaxError',
        'NameError'
      ],
      answer: 1,
      why: 'L’argument est bien du bon type (str), mais sa valeur "abc" ne peut pas être convertie en entier : Python lève ValueError.',
      refutations: {
        A: 'TypeError survient quand le type même de l’argument est inadapté (ex. 15 + "/20"), pas pour un str non numérique.',
        C: 'SyntaxError concerne une faute de grammaire Python détectée avant exécution, alors que int("abc") est syntaxiquement valide.',
        D: 'NameError concerne un identifiant non défini ; ici int est un builtin existant et "abc" est un str.'
      }
    },
    {
      id: 'q2',
      stem: 'Un programme s’exécute jusqu’au bout sans aucun message d’erreur, mais affiche <code>20</code> alors que le résultat exact est <code>30</code>. De quel type d’erreur s’agit-il ?',
      options: [
        'Une erreur logique',
        'Une erreur de syntaxe (SyntaxError)',
        'Une erreur d’indentation (IndentationError)',
        'Une exception FileNotFoundError'
      ],
      answer: 0,
      why: 'Le code est valide et ne lève aucune exception, mais l’algorithme ou une borne est erroné : c’est une erreur logique.',
      refutations: {
        B: 'Une SyntaxError empêcherait le programme de démarrer et afficherait un message avant toute sortie.',
        C: 'Une IndentationError est une erreur de syntaxe bloquante avant exécution.',
        D: 'FileNotFoundError interromprait le programme avec une traceback à l’ouverture d’un fichier.'
      }
    },
    {
      id: 'q3',
      stem: 'Pour une liste <code>notes = [12, 15, 18]</code>, quelle instruction provoque une <code>IndexError</code> ?',
      options: [
        '<code>notes[0]</code>',
        '<code>notes[-1]</code>',
        '<code>notes[len(notes)]</code>',
        '<code>notes[len(notes) - 1]</code>'
      ],
      answer: 2,
      why: 'len(notes) vaut 3, alors que les indices valides sont 0, 1 et 2 : notes[3] sort des bornes et lève IndexError.',
      refutations: {
        A: 'notes[0] est le premier élément (12), parfaitement valide.',
        B: 'notes[-1] est le dernier élément (18), parfaitement valide.',
        D: 'notes[len(notes) - 1] vaut notes[2] (18), c’est le dernier indice valide.'
      }
    },
    {
      id: 'q4',
      stem: 'Dans quel ordre faut-il lire une traceback Python pour identifier le bug le plus vite ?',
      options: [
        'Du haut vers le bas en commençant par la première ligne du fichier',
        'De bas en haut : d’abord le type d’exception et le message, puis la ligne fautive',
        'Uniquement la ligne du milieu en ignorant le message final',
        'Dans l’ordre alphabétique des noms de fichiers cités'
      ],
      answer: 1,
      why: 'La dernière ligne de la traceback donne immédiatement la nature exacte de l’erreur et sa cause ; la ligne juste au-dessus indique où elle s’est produite.',
      refutations: {
        A: 'Le haut de la traceback commence par le point d’entrée le plus externe, loin de la cause immédiate.',
        C: 'Ignorer le message final prive de l’information la plus précise (le nom et la raison de l’exception).',
        D: 'La traceback suit l’ordre chronologique des appels, jamais l’ordre alphabétique.'
      }
    },
    {
      id: 'q5',
      stem: 'Pourquoi faut-il préférer <code>except ValueError:</code> à un <code>except:</code> sans nom d’exception ?',
      options: [
        'Parce qu’un except nu ne fonctionne que dans Python 2',
        'Parce qu’un except nu empêche toute boucle for dans le try',
        'Parce qu’un except nu est interdit par la syntaxe de Python 3',
        'Parce qu’un except ciblé laisse remonter les bugs imprévus au lieu de les cacher'
      ],
      answer: 3,
      why: 'Un except nu avale tout (y compris NameError sur une faute de frappe), rendant les vrais bugs invisibles ; cibler ValueError protège uniquement le cas prévu.',
      refutations: {
        A: 'Un except nu existe encore techniquement en Python 3, mais c’est une mauvaise pratique dangereuse.',
        B: 'Les boucles for fonctionnent parfaitement dans un bloc try quel que soit le except.',
        C: 'La syntaxe except: est acceptée par Python 3 ; le problème est la dissimulation d’erreurs.'
      }
    },
    {
      id: 'q6',
      stem: 'Dans un bloc <code>try / except / else / finally</code>, quand la clause <code>else</code> s’exécute-t-elle ?',
      options: [
        'Uniquement si le bloc try a réussi sans lever aucune exception',
        'Uniquement lorsqu’une exception a été attrapée par except',
        'Systématiquement à la fin, qu’il y ait eu une exception ou non',
        'Uniquement si aucune clause finally n’est présente'
      ],
      answer: 0,
      why: 'La clause else ne s’exécute que si le bloc try s’est terminé normalement sans déclencher d’exception.',
      refutations: {
        B: 'Quand une exception est attrapée, c’est le bloc except qui s’exécute et else est sauté.',
        C: 'S’exécuter dans tous les cas est le rôle de finally, pas de else.',
        D: 'else et finally peuvent coexister sans problème dans la même structure try.'
      }
    },
    {
      id: 'q7',
      stem: 'Dans la même structure <code>try / except / finally</code>, quand s’exécute la clause <code>finally</code> ?',
      options: [
        'Uniquement si le bloc try a échoué',
        'Uniquement si le bloc try a réussi',
        'Toujours, qu’une exception ait été levée ou non',
        'Jamais si une instruction return figure dans le try'
      ],
      answer: 2,
      why: 'finally est garanti de s’exécuter dans tous les cas (succès, exception rattrapée, exception non rattrapée ou return).',
      refutations: {
        A: 'finally s’exécute aussi lorsque le bloc try réussit sans erreur.',
        B: 'finally s’exécute aussi lorsqu’une exception survient dans le bloc try.',
        D: 'Même en présence d’un return dans le try, Python exécute finally juste avant de quitter la fonction.'
      }
    },
    {
      id: 'q8',
      stem: 'À quoi sert l’instruction <code>raise ValueError("nombre négatif")</code> dans une fonction ?',
      options: [
        'À rattraper une ValueError déjà produite plus haut dans la fonction',
        'À déclencher explicitement une exception pour signaler un argument invalide à l’appelant',
        'À afficher le message sans interrompre l’exécution de la fonction',
        'À convertir automatiquement le nombre négatif en nombre positif'
      ],
      answer: 1,
      why: 'raise interrompt la fonction et lance une exception explicite que l’appelant pourra intercepter avec try / except.',
      refutations: {
        A: 'Rattraper une exception est le rôle de except, pas de raise.',
        C: 'raise interrompt immédiatement la fonction si l’exception n’est pas rattrapée localement.',
        D: 'Pour obtenir une valeur absolue on utilise abs(n) ; raise signale une erreur, il ne corrige pas la donnée.'
      }
    },
    {
      id: 'q9',
      stem: 'Quelle est la meilleure première action quand votre programme affiche un faux résultat sur un gros jeu de 500 lignes ?',
      options: [
        'Réduire l’entrée à un cas minimal de 2 ou 3 éléments et tracer les valeurs intermédiaires',
        'Entourer tout le fichier d’un bloc try / except: pass',
        'Réécrire le programme depuis zéro sans identifier la cause du bug',
        'Ajouter des variables globales pour éviter les paramètres de fonction'
      ],
      answer: 0,
      why: 'Un cas minimal de 2 ou 3 éléments permet de tracer chaque tour à la main ou par print() et d’isoler exactement la ligne fautive.',
      refutations: {
        B: 'try / except: pass ne corrige pas une erreur logique et masquerait en plus toute exception réelle.',
        C: 'Réécrire sans diagnostiquer risque fort de reproduire exactement la même erreur de borne ou d’initialisation.',
        D: 'Les variables globales compliquent la compréhension de l’état et provoquent souvent des effets de bord.'
      }
    },
    {
      id: 'q10',
      stem: 'Selon le guide de style <strong>PEP 8</strong>, quelle convention est recommandée pour nommer une fonction et indenter son corps ?',
      options: [
        'Nom en MAJUSCULES et indentation de 2 espaces',
        'Nom en snake_case (calculer_moyenne) et indentation de 4 espaces',
        'Mélange libre de tabulations et d’espaces selon la longueur des lignes',
        'Aucune espace autour des opérateurs = et + pour raccourcir le fichier'
      ],
      answer: 1,
      why: 'PEP 8 recommande les noms de fonctions/variables en minuscules séparées par des tirets bas (snake_case) et une indentation stricte de 4 espaces.',
      refutations: {
        A: 'Les MAJUSCULES sont réservées aux constantes (ex. TAUX_TVA) et PEP 8 fixe l’indentation à 4 espaces.',
        C: 'Mélanger tabulations et espaces provoque même une TabError en Python 3.',
        D: 'PEP 8 recommande au contraire des espaces autour des opérateurs binaires (a + b, x = 5) pour la lisibilité.'
      }
    }
  ],

  exercises,

  flashcards: [
    { q: 'Quelles sont les trois familles d’erreurs en Python ?', a: '1) <strong>Syntaxe</strong> (<code>SyntaxError</code>, bloque avant exécution) ; 2) <strong>Exécution</strong> (exceptions : <code>ValueError</code>, <code>IndexError</code>…) ; 3) <strong>Logique</strong> (ne plante pas, mais mauvais résultat).' },
    { q: 'Par où lire une traceback Python ?', a: 'De <strong>bas en haut</strong> : la dernière ligne donne le type d’exception et la cause ; la ligne juste au-dessus indique le numéro de ligne fautive.' },
    { q: 'Pourquoi éviter un except: nu ?', a: 'Il intercepte aveuglément toutes les erreurs, masquant des fautes de frappe (<code>NameError</code>) ou des bugs réels ; ciblez toujours l’exception attendue (ex. <code>except ValueError:</code>).' },
    { q: 'Différence entre raise et except ?', a: '<code>raise</code> <strong>déclenche</strong> une exception pour signaler une erreur ; <code>except</code> <strong>intercepte</strong> une exception levée dans le bloc <code>try</code>.' }
  ],

  mastery: [
    'Je distingue erreur de syntaxe, exception d’exécution et erreur logique, et je reconnais ValueError, IndexError, KeyError, ZeroDivisionError et FileNotFoundError.',
    'Je lis une traceback de bas en haut pour corriger rapidement la ligne fautive.',
    'J’écris des blocs try / except ciblés (avec else / finally au besoin) et je valide mes fonctions avec raise ValueError.',
    'Je débogue sur cas minimal, je vérifie les cas limites et je respecte les règles de lisibilité PEP 8.'
  ]
};

module.exports = chapter;

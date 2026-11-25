'use strict';

/**
 * Exercices du chapitre 1 de « Linux B1 » (pilote Vague 1) : source UNIQUE.
 *
 * Chaque entrée porte à la fois
 *  - le contrat pédagogique (A.5 : level, notions, format, context, given, expected, example, success),
 *    lu par le gabarit de chapitre V2 (scripts/chapter-template.js) pour la matrice Notion et la validation ;
 *  - la forme du catalogue (brief, starter, tests cachés, solution…) lue par server/exercises/index.js.
 * L'énoncé affiché (`brief`) est GÉNÉRÉ à partir du contrat : il ne peut pas diverger.
 *
 * Identifiants : lx-c1-e4 à lx-c1-e12. Les trois identifiants historiques lx-c1-e1..e3 (scripts Bash de chemins,
 * hors programme du chapitre 1) ne sont ni supprimés ni renumérotés (règle R6) : ils restent dans le catalogue,
 * rattachés au chapitre 2 (voir server/exercises/b1-linux.js).
 *
 * Formats : « analyse » (saisie, avec composants ordre / association / menu : assets/js/lab-widgets.js) et
 * « shell-sim » (terminal simulé : liste blanche whoami, pwd, echo, uname, ls ; correction par sortie ET commandes tapées).
 * Aucun test, aucune solution ne part au navigateur (toClient() est la seule projection).
 *
 * Machine simulée : utilisateur awa, machine debian, dossier /home/awa contenant cours, notes.txt, photos.
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 1);

// Machine « voisine » des exemples visibles (autre utilisateur, autres fichiers) : l'exemple est une vraie séance rejouée par les tests.
const TOM_FS = {
  '/': { type: 'dir' }, '/home': { type: 'dir' }, '/home/tom': { type: 'dir' },
  '/home/tom/docs': { type: 'dir' }, '/home/tom/film.avi': { type: 'file', content: '' }
};
const MACHINE_TOM = { user: 'tom', host: 'debian', fs: TOM_FS };
const MACHINE_TOM_NOYAU_ANCIEN = { user: 'tom', host: 'debian', kernel: '5.10.0-9-amd64', fs: TOM_FS };

const TERMINAL_STARTER = (lines) => ['# Terminal simulé : machine debian, utilisateur awa.', '# Une commande par ligne ; lancez pour voir le résultat.']
  .concat(lines || []).join('\n') + '\n';

const exercises = [
  entry({
    id: 'lx-c1-e4',
    title: 'Remettre la frise en ordre',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.dates'],
      format: 'Ordre et champ numérique',
      context: 'Un stagiaire a noté quatre événements dans le désordre et vous demande de les remettre en ordre.',
      given: '(a) Linus Torvalds crée le noyau Linux ; (b) UNIX est réécrit en C ; (c) Stallman lance le projet GNU ; (d) UNIX naît aux laboratoires Bell.',
      expected: 'Cas 1 : replacez les quatre événements dans l’ordre chronologique. Cas 2 : saisissez le nombre seul d’années entre la naissance d’UNIX et la création du noyau Linux.',
      example: 'Pour « (a) l’an 2000 (b) l’an 1990 », l’ordre est 2 1 ; l’écart entre ces deux années est 10. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : quatre événements en ordre chronologique ; cas 2 : un seul nombre.',
      hints: [
        '« naît » désigne le tout début de l’histoire : la date la plus ancienne.',
        'Le noyau (le moteur) vient après les outils du projet GNU.',
        'Pour le cas 2, une soustraction entre deux années de la frise suffit.'
      ]
    },
    starter: grid('lx-c1-e4', 'Remettre la frise en ordre', [
      {
        label: 'Les quatre événements dans l’ordre',
        data: ['Replacez les quatre événements dans l’ordre chronologique.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Linus Torvalds crée le noyau Linux',
            'UNIX est réécrit en C',
            'Stallman lance le projet GNU',
            'UNIX naît aux laboratoires Bell'
          ]
        })
      },
      {
        label: 'Écart entre deux dates',
        data: ['Combien d’années séparent la naissance d’UNIX de la création du noyau Linux ? Saisissez le nombre seul.'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Pour « (a) l’an 2000 (b) l’an 1990 », l’ordre est : 2 1 ; l’écart est 10.', expected: '2 1' }],
    tests: [
      { label: 'Ordre chronologique', stdin: 'cas:1', expected: '4 2 3 1' },
      { label: 'Écart UNIX - noyau Linux', stdin: 'cas:2', expected: '22' }
    ],
    solution: gridSolution(['4 2 3 1', '22']),
    takeaway: 'La frise place UNIX en 1969, le projet GNU en 1984, la FSF en 1985, la première GPL en 1989 et Linux en 1991.'
  }),

  entry({
    id: 'lx-c1-e5',
    title: 'Qui a fait quoi ?',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.dates', 'concept.noyau'],
      format: 'QCM d’association',
      context: 'Vous complétez le tableau d’équipe d’un musée virtuel de l’informatique.',
      given: 'Personnes : Thompson et Ritchie, Stallman, Torvalds. Réalisations : projet GNU (outils libres), noyau Linux, UNIX (1969), le langage Python. Une réalisation est un intrus.',
      expected: 'Cas 1 : associez chaque personne à sa réalisation. Cas 2 : associez chaque année à l’événement correspondant.',
      example: 'Pour « Marie Curie » et « radioactivité », on relie la personne à sa propre réalisation, une seule. Ce cas voisin n’est pas celui évalué.',
      success: 'Chaque personne et chaque année a la bonne réalisation ; l’intrus reste non associé.',
      hints: [
        'Qui a lancé les outils libres, et qui a écrit le moteur ?',
        'UNIX et le noyau Linux n’ont pas la même date : relisez la frise.'
      ]
    },
    starter: grid('lx-c1-e5', 'Qui a fait quoi ?', [
      {
        label: 'Personnes et réalisations',
        data: ['Reliez chaque personne à sa réalisation. Une réalisation est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['Thompson et Ritchie', 'Stallman', 'Torvalds'],
          right: ['Projet GNU (outils libres)', 'Noyau Linux', 'UNIX', 'Le langage Python'],
          allowNone: true
        })
      },
      {
        label: 'Années et événements',
        data: ['Reliez chaque année à l’événement correspondant.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['1969', '1984', '1991'],
          right: ['Naissance d’UNIX', 'Naissance du projet GNU', 'Création du noyau Linux', 'Réécriture d’UNIX en C'],
          allowNone: true
        })
      }
    ]),
    examples: [{ stdin: 'Pour « Marie Curie » et « radioactivité », on relie la personne à sa réalisation : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Personnes et réalisations', stdin: 'cas:1', expected: '1=3 2=1 3=2' },
      { label: 'Années et événements', stdin: 'cas:2', expected: '1=1 2=2 3=3' }
    ],
    solution: gridSolution(['1=3 2=1 3=2', '1=1 2=2 3=3']),
    takeaway: 'Chaque acteur a sa pièce : Thompson et Ritchie pour UNIX, Stallman pour GNU et la GPL, Torvalds pour le noyau Linux.'
  }),

  entry({
    id: 'lx-c1-e6',
    title: 'Terminal : qui, où, quoi ?',
    language: 'shell-sim',
    contract: {
      level: 'guidé',
      notions: ['concept.terminal', 'cmd.whoami', 'cmd.pwd', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Vous venez d’ouvrir un terminal sur une machine du stage et vous voulez vous repérer.',
      given: 'Le prompt « awa@debian:~$ » est affiché. Dans l’éditeur, tapez une commande par ligne.',
      expected: 'Tapez, dans cet ordre : whoami (qui suis-je), pwd (où suis-je), puis ls (qu’y a-t-il ici).',
      example: 'Sur une autre machine, l’utilisateur « tom » obtiendrait : « tom », puis « /home/tom », puis « docs film.avi ». Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois commandes sont tapées dans l’ordre ; la console affiche « awa », « /home/awa », puis « cours notes.txt photos ».',
      hints: [
        'Trois questions, dans cet ordre : qui, où, quoi.',
        'Une commande par ligne, sans rien d’autre sur la ligne.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Qui suis-je ?', '# 2. Où suis-je ?', '# 3. Qu’y a-t-il ici ?']),
    examples: [{ stdin: '', expected: 'tom@debian:~$ whoami\ntom\ntom@debian:~$ pwd\n/home/tom\ntom@debian:~$ ls\ndocs film.avi', machine: MACHINE_TOM }],
    tests: [
      { label: 'Sortie des trois commandes', stdin: '', expected: 'awa\n/home/awa\ncours notes.txt photos' },
      { label: 'Commandes tapées dans l’ordre', stdin: '', expected: 'awa\n/home/awa\ncours notes.txt photos', hint: 'La sortie est correcte, mais les commandes attendues n’ont pas toutes été tapées : on ne répond pas de mémoire.', state: { expectCmds: ['whoami', 'pwd', 'ls'] } }
    ],
    solution: 'whoami\npwd\nls\n',
    takeaway: 'whoami dit qui l’on est, pwd où l’on est, ls ce qui s’y trouve : trois questions, trois commandes.'
  }),

  entry({
    id: 'lx-c1-e7',
    title: 'Terminal : dire bonjour à Linux',
    language: 'shell-sim',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.echo', 'cmd.uname', 'opt.uname-r'],
      format: 'Terminal simulé',
      context: 'Le chef d’équipe veut voir un message, puis la version du noyau, sur l’écran de test.',
      given: 'Terminal vide, prompt « awa@debian:~$ ». Une commande hors du cours est refusée avec un message d’aide.',
      expected: 'Affichez exactement « Bonjour Linux » avec echo, puis la version du noyau avec uname et son option -r.',
      example: 'La commande « echo Salut » affiche « Salut » ; « uname » seul affiche « Linux ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « Bonjour Linux » puis « 6.1.0-18-amd64 », et les deux commandes ont bien été tapées.',
      hints: [
        'La commande qui répète un texte : le texte vient après une espace.',
        'L’option -r s’écrit après le nom de la commande, séparée par une espace.'
      ]
    },
    starter: TERMINAL_STARTER(),
    examples: [{ stdin: '', expected: 'awa@debian:~$ echo Salut\nSalut\nawa@debian:~$ uname\nLinux' }],
    tests: [
      { label: 'Sortie exacte', stdin: '', expected: 'Bonjour Linux\n6.1.0-18-amd64' },
      { label: 'Commandes tapées', stdin: '', expected: 'Bonjour Linux\n6.1.0-18-amd64', hint: 'La sortie est correcte, mais les commandes attendues n’ont pas toutes été tapées : on ne répond pas de mémoire.', state: { expectCmds: ['echo Bonjour Linux', 'uname -r'] } }
    ],
    solution: 'echo Bonjour Linux\nuname -r\n',
    takeaway: 'echo écrit un texte, uname -r donne la version du noyau : une option précise ce que la commande affiche.'
  }),

  entry({
    id: 'lx-c1-e8',
    title: 'Quelle liberté est en jeu ?',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.libertes'],
      format: 'Association et champ numérique',
      context: 'Quatre situations tirées de licences réelles ou imaginaires doivent être classées.',
      given: '(a) « Interdit d’installer sur plus d’un ordinateur. » (b) « Le code source est secret. » (c) « Interdit de donner une copie à un ami. » (d) « Interdit d’améliorer le programme et de partager l’amélioration. »',
      expected: 'Cas 1 : associez chaque situation (a) à (d) au numéro de la liberté violée. Cas 2 : saisissez le nombre seul correspondant au numéro de la liberté violée par une licence qui interdit tout usage commercial du programme.',
      example: 'Pour « Interdit de lancer le programme le week-end », on l’associe à la liberté 0 (utiliser), soit le nombre seul 0. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : quatre associations justes ; cas 2 : un nombre seul.',
      hints: [
        'Pour chaque situation : quel verbe est interdit (utiliser, étudier, redistribuer ou améliorer) ?',
        'Les libertés sont numérotées dans l’ordre de l’escalier : utiliser, étudier, partager, améliorer.'
      ]
    },
    starter: grid('lx-c1-e8', 'Quelle liberté est en jeu ?', [
      {
        label: 'Quatre situations',
        data: ['Associez chaque restriction à la liberté violée.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Interdit d’installer sur plus d’un ordinateur',
            'Le code source est secret',
            'Interdit de donner une copie à un ami',
            'Interdit d’améliorer et de partager l’amélioration'
          ],
          right: [
            'Liberté 2 (redistribuer)',
            'Liberté 0 (utiliser)',
            'Liberté 3 (améliorer et diffuser)',
            'Liberté 1 (étudier et adapter)'
          ]
        })
      },
      {
        label: 'Usage commercial',
        data: ['Une licence interdit tout usage commercial du programme.', 'Saisissez le nombre seul (numéro de la liberté violée).'],
        widget: 'number'
      }
    ]),
    examples: [{ stdin: 'Pour « Interdit de lancer le programme le week-end », la liberté violée est associée à la liberté 0 : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Quatre situations', stdin: 'cas:1', expected: '1=2 2=4 3=1 4=3' },
      { label: 'Usage commercial', stdin: 'cas:2', expected: '0' }
    ],
    solution: gridSolution(['1=2 2=4 3=1 4=3', '0']),
    takeaway: 'Chaque liberté de la GPL a un numéro : 0 utiliser, 1 étudier et adapter, 2 redistribuer, 3 améliorer et diffuser.'
  }),

  entry({
    id: 'lx-c1-e9',
    title: 'GPL ou BSD ? Choisir',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.gpl-bsd'],
      format: 'Menus fermés',
      context: 'Une startup veut publier son logiciel : « Tout le monde doit pouvoir l’améliorer, mais personne ne doit pouvoir en faire une version fermée. »',
      given: 'Deux licences au choix : GPL ou BSD. La notion de copyleft est expliquée dans le bloc 3.',
      expected: 'Cas 1 : choisissez la licence qui convient. Cas 2 : indiquez si cette licence impose le copyleft (oui ou non).',
      example: 'Pour « n’importe qui, y compris une entreprise concurrente, peut en faire un produit fermé », la licence est BSD et le copyleft est non. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : la licence qui interdit les versions fermées ; cas 2 : la valeur de copyleft qui lui correspond.',
      hints: [
        'Qui peut fermer le code : toutes les licences, ou seulement certaines ?',
        'Le copyleft oblige à redistribuer sous les mêmes conditions.'
      ]
    },
    starter: grid('lx-c1-e9', 'GPL ou BSD ? Choisir', [
      { label: 'Licence', data: ['« Tout le monde peut l’améliorer, personne ne peut en faire une version fermée. »', 'Choisissez la licence.'], widget: 'select ' + JSON.stringify({ options: ['GPL', 'BSD'], placeholder: 'Choisir une licence…' }) },
      { label: 'Copyleft', data: ['Cette licence impose-t-elle le copyleft ?'], widget: 'select ' + JSON.stringify({ options: ['oui', 'non'], placeholder: 'Choisir…' }) }
    ]),
    examples: [{ stdin: 'Pour « n’importe qui peut en faire un produit fermé » : licence BSD, copyleft non.', expected: 'BSD' }],
    tests: [
      { label: 'Licence', stdin: 'cas:1', expected: 'GPL' },
      { label: 'Copyleft', stdin: 'cas:2', expected: 'oui' }
    ],
    solution: gridSolution(['GPL', 'oui']),
    takeaway: 'La GPL impose le copyleft, la BSD non : le choix de licence dépend de ce que l’on veut permettre aux réutilisateurs.'
  }),

  entry({
    id: 'lx-c1-e11',
    title: 'Terminal : fiche d’une machine inconnue',
    language: 'shell-sim',
    contract: {
      level: 'autonome',
      notions: ['cmd.whoami', 'cmd.pwd', 'opt.uname-r', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Vous arrivez sur un serveur inconnu et devez remplir sa fiche d’identité avant toute action.',
      given: 'Terminal prêt. La fiche demande, dans cet ordre : l’utilisateur, le dossier courant, la version du noyau, le contenu du dossier.',
      expected: 'Tapez les quatre commandes qui donnent ces quatre informations, dans l’ordre de la fiche : la console affiche alors la fiche.',
      example: 'Fiche d’une autre machine : tom, /home/tom, 5.10.0-9-amd64, docs film.avi. Les valeurs diffèrent ici. Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche awa, /home/awa, 6.1.0-18-amd64, puis cours notes.txt photos ; les quatre commandes ont bien été tapées : on ne peut pas répondre de mémoire.',
      hints: [
        'Une commande par information, dans l’ordre de la fiche.',
        'Pour la version du noyau, relisez la commande avec option du bloc 5.'
      ]
    },
    starter: TERMINAL_STARTER(['# Fiche : 1. utilisateur  2. dossier courant  3. noyau  4. contenu']),
    examples: [{ stdin: '', expected: 'tom@debian:~$ whoami\ntom\ntom@debian:~$ pwd\n/home/tom\ntom@debian:~$ uname -r\n5.10.0-9-amd64\ntom@debian:~$ ls\ndocs film.avi', machine: MACHINE_TOM_NOYAU_ANCIEN }],
    tests: [
      { label: 'Sortie de la fiche', stdin: '', expected: 'awa\n/home/awa\n6.1.0-18-amd64\ncours notes.txt photos' },
      { label: 'Commandes tapées dans l’ordre', stdin: '', expected: 'awa\n/home/awa\n6.1.0-18-amd64\ncours notes.txt photos', hint: 'La sortie est correcte, mais les commandes attendues n’ont pas toutes été tapées : on ne répond pas de mémoire.', state: { expectCmds: ['whoami', 'pwd', 'uname -r', 'ls'] } }
    ],
    solution: 'whoami\npwd\nuname -r\nls\n',
    takeaway: 'Pour décrire une machine inconnue, on enchaîne les commandes dont on connaît le rôle, dans l’ordre demandé.'
  }),

  entry({
    id: 'lx-c1-e10',
    title: 'Le trajet d’une commande',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.os', 'concept.couches', 'concept.shell', 'concept.noyau'],
      format: 'Ordre',
      context: 'Vous décrivez à un collègue ce qui se passe quand on tape ls, puis quand on ouvre un fichier.',
      given: 'Cas 1 : cinq étapes désordonnées du trajet de ls. Cas 2 : cinq étapes désordonnées de l’ouverture d’un fichier.',
      expected: 'Pour chaque cas, remettez les étapes dans l’ordre avec les boutons de déplacement.',
      example: 'Pour « (1) on décroche (2) on compose (3) on parle », l’ordre est 1, 2, 3. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : la demande descend les couches puis la réponse remonte ; cas 2 : l’application passe toujours par le système.',
      hints: [
        'La demande descend, la réponse remonte : relisez l’exemple résolu du bloc 4.',
        'Une application ne parle jamais directement au matériel : relisez l’exemple du bloc 1.'
      ]
    },
    starter: grid('lx-c1-e10', 'Le trajet d’une commande', [
      {
        label: 'Le trajet de ls',
        data: ['Remettez dans l’ordre ce qui se passe quand on tape ls.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Le noyau lit le disque',
          'Le shell lit la ligne tapée',
          'Le matériel fournit les données',
          'Les bibliothèques formulent la demande',
          'La liste remonte et s’affiche'
        ] })
      },
      {
        label: 'Ouvrir un fichier',
        data: ['Remettez dans l’ordre ce qui se passe quand l’éditeur ouvre un fichier.'],
        widget: 'order ' + JSON.stringify({ items: [
          'Le système vérifie que vous avez le droit de lire',
          'L’application demande le contenu du fichier au système',
          'L’éditeur affiche le texte',
          'Le disque lit les bonnes cases',
          'Le système rend le texte à l’éditeur'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour « (1) on décroche (2) on compose (3) on parle », l’ordre est : 1 2 3.', expected: '1 2 3' }],
    tests: [
      { label: 'Trajet de ls', stdin: 'cas:1', expected: '2 4 1 3 5' },
      { label: 'Ouverture d’un fichier', stdin: 'cas:2', expected: '2 1 4 5 3' }
    ],
    solution: gridSolution(['2 4 1 3 5', '2 1 4 5 3']),
    takeaway: 'Une commande traverse le shell, le noyau puis le matériel, et la réponse fait le chemin inverse.'
  }),

  entry({
    id: 'lx-c1-e12',
    title: 'Corriger la note d’un collègue',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.dates', 'concept.libertes', 'concept.shell', 'concept.noyau'],
      format: 'Menus fermés',
      context: 'Un collègue a rédigé pour la documentation : « Linux a été créé par Stallman en 1984 ; c’est gratuit donc c’est libre ; le shell gère la mémoire. »',
      given: 'Trois erreurs, une par partie de la phrase. Pour chacune, quatre corrections sont proposées dont trois sont fausses.',
      expected: 'Pour chaque erreur, choisissez la correction exacte dans le menu.',
      example: 'Pour « UNIX est de 1991 », la correction est « UNIX date de 1969 ». Ce cas voisin n’est pas celui évalué.',
      success: 'Les trois menus portent la correction exacte : noyau et GNU, libre et gratuit, noyau et mémoire.',
      hints: [
        'Pour chaque phrase, demandez-vous quelle notion du chapitre elle confond avec une autre.',
        'Linux, c’est le moteur (le noyau) ; GNU, ce sont les outils.'
      ]
    },
    starter: grid('lx-c1-e12', 'Corriger la note d’un collègue', [
      { label: 'Linux créé par Stallman en 1984', data: ['« Linux a été créé par Stallman en 1984. »'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir la correction…', options: [
        'Linux a été créé par Torvalds en 1969.',
        'Le noyau Linux est de Torvalds (1991) ; Stallman a lancé GNU en 1984.',
        'Linux a été créé par Thompson en 1973.',
        'Stallman a créé le noyau Linux en 1991.'
      ] }) },
      { label: 'Gratuit donc libre', data: ['« C’est gratuit donc c’est libre. »'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir la correction…', options: [
        'Libre veut dire gratuit, la note est exacte.',
        'Un logiciel gratuit est toujours sous licence GPL.',
        'Libre se définit par les quatre libertés, pas par le prix.',
        'Un logiciel libre ne peut jamais être vendu.'
      ] }) },
      { label: 'Le shell gère la mémoire', data: ['« Le shell gère la mémoire. »'], widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir la correction…', options: [
        'Les bibliothèques gèrent la mémoire à la place du shell.',
        'Le matériel gère la mémoire sans aucun logiciel.',
        'Le shell gère la mémoire, mais seulement pour les applications.',
        'Le noyau gère la mémoire ; le shell transmet les commandes.'
      ] }) }
    ]),
    examples: [{ stdin: 'Pour « UNIX est de 1991 », la correction est « UNIX date de 1969 ».', expected: 'UNIX date de 1969' }],
    tests: [
      { label: 'Noyau et GNU', stdin: 'cas:1', expected: '2' },
      { label: 'Libre et gratuit', stdin: 'cas:2', expected: '3' },
      { label: 'Shell et mémoire', stdin: 'cas:3', expected: '4' }
    ],
    solution: gridSolution(['2', '3', '4']),
    takeaway: 'Relire une note avec les dates, les noms et les libertés exacts évite de propager des erreurs courantes sur Linux.'
  })
];

// Le catalogue s'ouvre sur les exercices de code (terminal simulé), puis les grilles : le cours est classé d'après son premier exercice
// (tests/native-exercise-component.test.js). L'affichage, lui, est trié par identifiant par le générateur de labs.
module.exports = [
  ...exercises.filter((exercise) => exercise.language !== 'analyse'),
  ...exercises.filter((exercise) => exercise.language === 'analyse')
];

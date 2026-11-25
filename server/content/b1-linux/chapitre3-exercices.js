'use strict';

/**
 * Exercices du chapitre 3 de « Linux B1 » (Vague 2) : source UNIQUE, même structure que ./chapitre2-exercices.js.
 *
 * Chaque entrée porte à la fois
 *  - le contrat pédagogique (A.5 : level, notions, format, context, given, expected, example, success),
 *    lu par le gabarit de chapitre V2 (scripts/chapter-template.js) pour la matrice Notion et la validation ;
 *  - la forme du catalogue (brief, starter, tests cachés, solution…) lue par server/exercises/index.js.
 * L'énoncé affiché (`brief`) est GÉNÉRÉ à partir du contrat : il ne peut pas diverger.
 *
 * Identifiants : lx-c3-e4 à lx-c3-e15. Les identifiants lx-c3-e1..e3 existent déjà au catalogue (anciens ateliers Bash : find simulé,
 * find par taille, /etc/passwd, hors programme de ce chapitre) : ils NE SONT PAS réutilisés, car la progression est stockée par
 * identifiant (un nouvel énoncé sous un ancien identifiant ferait croire à un élève qu'il l'a déjà réussi). Même règle que pour
 * lx-c1-e4..e12 et lx-c2-e4..e14.
 *
 * Formats : « analyse » (saisie, avec composants ordre / association / menu : assets/js/lab-widgets.js) et
 * « shell-sim » (terminal simulé : liste blanche par exercice ; correction par sortie ET état final de l'arbre, dossier courant ou
 * commandes tapées). Aucun test, aucune solution ne part au navigateur (toClient() est la seule projection).
 *
 * Machines simulées : utilisateur awa, machine debian. Les exemples « voisins » montrent une AUTRE machine (utilisateur tom), avec
 * d'autres noms de fichiers, et sont rejoués par tests/exercise-solutions.test.js. Les contenus des fichiers des machines sont
 * courts (limite du catalogue : 2000 caractères) et se terminent par un saut de ligne, comme ceux que « echo » écrit.
 *
 * Ordre d'affichage de « ls -a » : « . » et « .. » en tête, puis les noms ; les fichiers cachés des machines sont choisis pour que
 * l'ordre soit le même que l'on ignore ou non le point initial (locale UTF-8 ou locale « C »).
 */

const { entry: contractEntry, grid, gridSolution } = require('../lib/exercise-contract');

const entry = (spec) => contractEntry(spec, 3);

const dir = { type: 'dir' };
const file = { type: 'file', content: '' };
const text = (content) => ({ type: 'file', content });

// Squelette commun des machines (arbre d'une Debian minimale) ; chaque exercice y ajoute son dossier personnel.
const SYSTEM = {
  '/': dir, '/bin': dir, '/boot': dir, '/dev': dir, '/etc': dir, '/home': dir, '/lib': dir, '/proc': dir, '/root': dir,
  '/sbin': dir, '/tmp': dir, '/usr': dir, '/var': dir,
  '/etc/hostname': file, '/etc/passwd': file
};

const machine = (fs, extra) => ({ user: 'awa', host: 'debian', fs: { ...SYSTEM, ...fs }, tilde: true, ...extra });

const TERMINAL_STARTER = (lines) => ['# Terminal simulé : machine debian, utilisateur awa. Commandes disponibles : voir l’énoncé.', '# Une commande par ligne ; lancez pour voir le résultat.']
  .concat(lines || []).join('\n') + '\n';

const STATE_HINT = 'La sortie est correcte, mais l’état attendu n’est pas atteint : on ne répond pas de mémoire, il faut taper les commandes.';

// e5 : dossier personnel avec un fichier caché (.bashrc) ; allow = ls, cd, mkdir, touch (+ pwd).
const M_E5 = machine({
  '/home/awa': dir, '/home/awa/.bashrc': file, '/home/awa/cours': dir, '/home/awa/notes.txt': text('revoir le chapitre 2\n'), '/home/awa/photos': dir
}, { allow: ['pwd', 'ls', 'cd', 'mkdir', 'touch'] });

// e7 : copier, déplacer, renommer.
const M_E7 = machine({
  '/home/awa': dir, '/home/awa/archives': dir, '/home/awa/devoir.txt': text('dm de maths\n'), '/home/awa/projet': dir,
  '/home/awa/projet/main.txt': text('code\n'), '/home/awa/projet/doc.txt': text('notice\n')
}, { allow: ['pwd', 'ls', 'cd', 'cp', 'mv'] });

// e9 : redirection (> et >>) et cat.
const M_E9 = machine({
  '/home/awa': dir, '/home/awa/todo.txt': text('ranger le bureau\n')
}, { allow: ['pwd', 'ls', 'cd', 'cat', 'echo'], redirect: true });

// e12 : lien symbolique et redirection.
const M_E12 = machine({
  '/home/awa': dir, '/home/awa/cours': dir, '/home/awa/cours/linux': dir, '/home/awa/cours/linux/plan.txt': text('chapitre 1\n')
}, { allow: ['pwd', 'ls', 'cd', 'cat', 'echo', 'ln'], redirect: true });

// e14 : tri d'un dossier de téléchargements, départ dans ce dossier.
const M_E14 = machine({
  '/home/awa': dir, '/home/awa/telechargements': dir,
  '/home/awa/telechargements/brouillon.tmp': file, '/home/awa/telechargements/cache.tmp': file,
  '/home/awa/telechargements/facture.pdf': file, '/home/awa/telechargements/rapport.pdf': file,
  '/home/awa/telechargements/musique': dir, '/home/awa/telechargements/musique/chanson.mp3': file,
  '/home/awa/telechargements/musique/vieux.tmp': file
}, { allow: ['pwd', 'ls', 'cd', 'mkdir', 'touch', 'cp', 'mv', 'rm', 'cat', 'find'], cwd: '/home/awa/telechargements' });

// Machines « voisines » des exemples visibles : autre utilisateur, autres noms ; chaque séance montrée est rejouée par les tests.
const TOM = { '/': dir, '/home': dir, '/home/tom': dir, '/tmp': dir };
const tom = (fs, extra) => ({ user: 'tom', host: 'debian', fs: { ...TOM, ...fs }, tilde: true, ...extra });

const exercises = [
  entry({
    id: 'lx-c3-e4',
    title: 'Lire une commande',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.syntaxe-commande', 'cmd.ls', 'opt.ls-a', 'cmd.man'],
      format: 'QCM d’association et menus fermés',
      context: 'Un collègue vous dicte des commandes au téléphone : avant de les taper, vous les décomposez, puis vous cherchez où lire la documentation d’une option.',
      given: 'Cas 1 : la ligne « rm -r vieux », trois éléments à reconnaître et quatre rôles ; l’un des rôles est un intrus. Cas 2 : le fichier .profile n’apparaît pas dans le résultat de ls. Cas 3 : trois façons de taper la demande « afficher le manuel de ls ».',
      expected: 'Cas 1 : associez chaque élément de la ligne à son rôle. Cas 2 : choisissez ce que change l’option -a. Cas 3 : choisissez la commande qui ouvre le manuel de ls.',
      example: 'Pour la ligne « ls /usr », ls est la commande, /usr est l’argument et il n’y a pas d’option : on relie chaque élément à son seul rôle. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : trois éléments reliés au bon rôle, l’intrus laissé de côté ; cas 2 : l’effet de -a ; cas 3 : la commande du manuel.',
      hints: [
        'Dans une commande, le premier mot est le verbe : ce que l’on demande de faire.',
        'Une option commence par un tiret et modifie le comportement ; l’argument désigne sur quoi la commande agit.',
        'Pour lire la documentation d’une commande, on tape man suivi du nom de cette commande.'
      ]
    },
    starter: grid('lx-c3-e4', 'Lire une commande', [
      {
        label: 'Les trois éléments de la ligne',
        data: ['Ligne : rm -r vieux', 'Reliez chaque élément à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['rm', '-r', 'vieux'],
          right: [
            'L’option : elle modifie le comportement de la commande',
            'Le résultat que la commande affiche à l’écran',
            'L’argument : l’endroit sur lequel la commande agit',
            'La commande : ce que l’on demande de faire'
          ],
          allowNone: true
        })
      },
      {
        label: 'Effet de -a',
        data: ['Le dossier personnel contient un fichier caché, .profile, que « ls » seul n’affiche pas.', 'Que change l’option -a ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Elle affiche aussi les fichiers cachés, dont le nom commence par un point',
          'Elle trie les noms dans l’ordre alphabétique inverse',
          'Elle n’affiche que le premier fichier du dossier'
        ] })
      },
      {
        label: 'Ouvrir le manuel',
        data: ['Vous voulez lire toutes les options de ls.', 'Choisissez la commande qui ouvre le manuel de ls.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'ls manuel',
          'man ls',
          'ls --lire'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la ligne « ls /usr », ls est la commande : on relie l’élément à son rôle, 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Les trois éléments', stdin: 'cas:1', expected: '1=4 2=1 3=3' },
      { label: 'Effet de -a', stdin: 'cas:2', expected: '1' },
      { label: 'Manuel de ls', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=4 2=1 3=3', '1', '2']),
    takeaway: 'Une commande se lit comme une phrase : le verbe, les options (avec un tiret), les arguments ; man donne la documentation, ls -a montre aussi les fichiers cachés.'
  }),

  entry({
    id: 'lx-c3-e5',
    title: 'Terminal : voir le caché, créer un dossier et des fichiers',
    language: 'shell-sim',
    machine: M_E5,
    contract: {
      level: 'guidé',
      notions: ['cmd.ls', 'opt.ls-a', 'cmd.mkdir', 'cmd.touch', 'cmd.cd'],
      format: 'Terminal simulé',
      context: 'Vous démarrez un nouveau trimestre : vous voulez un dossier pour vos devoirs, avec un fichier par matière, après avoir regardé ce que contient déjà votre dossier personnel.',
      given: 'Le prompt « awa@debian:~$ » est affiché : vous êtes dans votre dossier personnel. Vous disposez de pwd, ls, cd, mkdir et touch.',
      expected: 'Tapez, dans cet ordre : ls avec l’option qui montre aussi les fichiers cachés ; mkdir devoirs ; cd devoirs ; une seule commande touch qui crée les deux fichiers maths.txt et histoire.txt ; ls. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom taperait « ls -a », puis « mkdir musique », « cd musique », « touch rock.txt » et « ls » : le dernier affichage est « rock.txt ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « . .. .bashrc cours notes.txt photos » puis « histoire.txt maths.txt » ; le dossier devoirs existe, contient les deux fichiers, et vous y êtes.',
      hints: [
        'L’option qui montre les fichiers cachés s’écrit -a : ls -a.',
        'mkdir crée un dossier ; cd y entre ; touch crée un fichier vide.',
        'touch accepte plusieurs noms à la suite : touch premier.txt second.txt.'
      ]
    },
    starter: TERMINAL_STARTER(['# 1. Lister avec les fichiers cachés', '# 2. Créer le dossier devoirs et y entrer', '# 3. Créer les deux fichiers, puis lister']),
    examples: [{
      stdin: '',
      expected: 'tom@debian:~$ ls -a\n. .. .bash_history docs film.avi\ntom@debian:~$ mkdir musique\ntom@debian:~$ cd musique\ntom@debian:~/musique$ touch rock.txt\ntom@debian:~/musique$ ls\nrock.txt',
      machine: tom({ '/home/tom/.bash_history': file, '/home/tom/docs': dir, '/home/tom/film.avi': file }, { allow: ['pwd', 'ls', 'cd', 'mkdir', 'touch'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: '. .. .bashrc cours notes.txt photos\nhistoire.txt maths.txt' },
      {
        label: 'Dossier et fichiers créés',
        stdin: '',
        expected: '. .. .bashrc cours notes.txt photos\nhistoire.txt maths.txt',
        hint: 'Le dossier devoirs et ses deux fichiers n’existent pas encore tels que demandés : mkdir crée le dossier, touch les fichiers.',
        state: { expectFs: [
          { path: '/home/awa/devoirs', type: 'dir' },
          { path: '/home/awa/devoirs/maths.txt', type: 'file' },
          { path: '/home/awa/devoirs/histoire.txt', type: 'file' }
        ] }
      },
      { label: 'Dossier final', stdin: '', expected: '. .. .bashrc cours notes.txt photos\nhistoire.txt maths.txt', hint: 'Il faut terminer dans le dossier devoirs : /home/awa/devoirs.', state: { expectCwd: '/home/awa/devoirs' } }
    ],
    solution: 'ls -a\nmkdir devoirs\ncd devoirs\ntouch maths.txt histoire.txt\nls\n',
    takeaway: 'ls -a montre les fichiers cachés (nom commençant par un point) ; mkdir crée un dossier, touch un fichier vide.'
  }),

  entry({
    id: 'lx-c3-e6',
    title: 'Chaque commande à son rôle',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['cmd.mkdir', 'cmd.touch', 'cmd.cp', 'cmd.mv', 'cmd.rm'],
      format: 'QCM d’association et menus fermés',
      context: 'Vous préparez votre fiche de révision sur les commandes qui créent, copient, déplacent et suppriment.',
      given: 'Cinq commandes : mkdir, touch, cp, mv, rm, et six rôles dont un est un intrus (il décrit une autre commande). Deux situations concrètes à résoudre.',
      expected: 'Cas 1 : associez chaque commande à son rôle. Cas 2 : choisissez la commande qui crée un fichier vide nommé budget.txt. Cas 3 : choisissez la commande qui renomme brouillon.txt en final.txt dans le même dossier, sans en laisser de copie.',
      example: 'Pour la commande ln et le rôle « créer un lien », on relie la commande à son propre rôle, un seul. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : cinq commandes reliées au bon rôle, l’intrus laissé de côté ; cas 2 : la commande qui crée un fichier ; cas 3 : la commande qui renomme.',
      hints: [
        'Un fichier se crée vide avec touch ; un dossier se crée avec mkdir.',
        'Déplacer et renommer sont la même opération : mv.',
        'Une copie laisse l’original en place ; renommer, non.'
      ]
    },
    starter: grid('lx-c3-e6', 'Chaque commande à son rôle', [
      {
        label: 'Cinq commandes, cinq rôles',
        data: ['Reliez chaque commande à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['mkdir', 'touch', 'cp', 'mv', 'rm'],
          right: [
            'Copier un fichier ou un dossier',
            'Afficher le dossier où l’on se trouve',
            'Créer un fichier vide',
            'Déplacer ou renommer',
            'Supprimer',
            'Créer un dossier'
          ],
          allowNone: true
        })
      },
      {
        label: 'Créer un fichier vide',
        data: ['Vous voulez créer un fichier vide nommé budget.txt.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'mkdir budget.txt',
          'touch budget.txt',
          'rm budget.txt',
          'mv budget.txt'
        ] })
      },
      {
        label: 'Renommer un fichier',
        data: ['Le fichier brouillon.txt doit s’appeler final.txt, dans le même dossier ; il ne doit rester qu’un fichier.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'cp brouillon.txt final.txt',
          'mv brouillon.txt final.txt',
          'touch brouillon.txt final.txt',
          'mkdir brouillon.txt final.txt'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la commande ln et le rôle « créer un lien », on relie la commande à son rôle : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Cinq commandes', stdin: 'cas:1', expected: '1=6 2=3 3=1 4=4 5=5' },
      { label: 'Créer un fichier vide', stdin: 'cas:2', expected: '2' },
      { label: 'Renommer', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=6 2=3 3=1 4=4 5=5', '2', '2']),
    takeaway: 'mkdir crée un dossier, touch un fichier vide, cp copie, mv déplace ou renomme, rm supprime.'
  }),

  entry({
    id: 'lx-c3-e7',
    title: 'Terminal : sauvegarder puis renommer',
    language: 'shell-sim',
    machine: M_E7,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.cp', 'opt.cp-r', 'cmd.mv', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Avant de retravailler votre devoir, vous en faites une sauvegarde dans le dossier archives, avec le dossier du projet, puis vous renommez le devoir.',
      given: 'Le terminal démarre dans /home/awa. Il contient devoir.txt, le dossier projet (avec deux fichiers) et le dossier archives, vide. Vous disposez de pwd, ls, cd, cp et mv.',
      expected: '1) Copiez devoir.txt dans archives, sans changer son nom. 2) Copiez le dossier projet, avec tout son contenu, dans archives. 3) Renommez devoir.txt en devoir-v2.txt. 4) Listez le contenu de archives, puis celui de votre dossier personnel. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom copierait film.avi dans son dossier sauvegarde avec « cp film.avi sauvegarde », puis le renommerait avec « mv film.avi vacances.avi » ; « ls sauvegarde » afficherait « film.avi ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « devoir.txt projet » puis « archives devoir-v2.txt projet » ; archives contient la copie du devoir et celle du dossier projet ; le dossier projet d’origine est toujours là.',
      hints: [
        'cp source destination : si la destination est un dossier existant, la copie y est placée.',
        'Un dossier ne se copie pas avec cp seul : le terminal vous dira quelle option manque, comme le ferait un vrai terminal.',
        'Renommer, c’est déplacer vers un autre nom dans le même dossier : mv ancien nouveau.'
      ]
    },
    starter: TERMINAL_STARTER(['# Vous êtes dans /home/awa : devoir.txt, projet (dossier), archives (dossier).']),
    examples: [{
      stdin: '',
      expected: 'tom@debian:~$ cp film.avi sauvegarde\ntom@debian:~$ mv film.avi vacances.avi\ntom@debian:~$ ls sauvegarde\nfilm.avi\ntom@debian:~$ ls\ndocs sauvegarde vacances.avi',
      machine: tom({ '/home/tom/docs': dir, '/home/tom/film.avi': file, '/home/tom/sauvegarde': dir }, { allow: ['pwd', 'ls', 'cd', 'cp', 'mv'] })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'devoir.txt projet\narchives devoir-v2.txt projet' },
      {
        label: 'Copies et renommage faits',
        stdin: '',
        expected: 'devoir.txt projet\narchives devoir-v2.txt projet',
        hint: 'Les copies ou le renommage attendus ne sont pas tous faits : un dossier se copie avec l’option -r.',
        state: { expectFs: [
          { path: '/home/awa/archives/devoir.txt', type: 'file' },
          { path: '/home/awa/archives/projet', type: 'dir' },
          { path: '/home/awa/archives/projet/main.txt', type: 'file' },
          { path: '/home/awa/archives/projet/doc.txt', type: 'file' },
          { path: '/home/awa/devoir-v2.txt', type: 'file' },
          { path: '/home/awa/devoir.txt', exists: false }
        ] }
      },
      {
        label: 'Original conservé',
        stdin: '',
        expected: 'devoir.txt projet\narchives devoir-v2.txt projet',
        hint: 'Le dossier projet d’origine doit rester en place : on le copie, on ne le déplace pas.',
        state: { expectFs: [{ path: '/home/awa/projet/main.txt', type: 'file' }, { path: '/home/awa/projet/doc.txt', type: 'file' }] }
      }
    ],
    solution: 'cp devoir.txt archives\ncp -r projet archives\nmv devoir.txt devoir-v2.txt\nls archives\nls\n',
    takeaway: 'cp copie (cp -r pour un dossier), mv déplace ou renomme ; le premier argument est la source, le dernier la destination.'
  }),

  entry({
    id: 'lx-c3-e8',
    title: 'Supprimer avec méthode',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.rm', 'opt.rm-r', 'cmd.rmdir'],
      format: 'Menus fermés',
      context: 'Vous faites le ménage dans votre dossier personnel avant un rendu : il n’y a pas de corbeille, chaque suppression compte.',
      given: 'Le dossier brouillons contient deux fichiers : a.txt et b.txt.',
      expected: 'Cas 1 : choisissez ce que provoque « rm brouillons ». Cas 2 : choisissez la commande qui supprime brouillons ET son contenu. Cas 3 : indiquez, par oui ou non, si « rmdir brouillons » réussit tant que les deux fichiers y sont.',
      example: 'Pour un dossier vide nommé vide, « rmdir vide » le supprime ; pour un fichier simple, « rm fichier » suffit. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : le refus de rm pour un dossier ; cas 2 : la commande récursive ; cas 3 : la réponse sur rmdir.',
      hints: [
        'rm seul s’arrête devant un dossier : il faut lui dire de descendre dans le dossier.',
        'L’option qui rend rm récursif s’écrit -r.',
        'rmdir ne supprime que les dossiers vides.'
      ]
    },
    starter: grid('lx-c3-e8', 'Supprimer avec méthode', [
      {
        label: 'rm sur un dossier',
        data: ['On tape : rm brouillons', 'brouillons est un dossier qui contient a.txt et b.txt.', 'Que se passe-t-il ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'rm refuse : brouillons est un dossier',
          'Le dossier et ses deux fichiers sont supprimés',
          'Seuls les deux fichiers sont supprimés, le dossier reste'
        ] })
      },
      {
        label: 'Supprimer dossier et contenu',
        data: ['Vous voulez supprimer brouillons ET ce qu’il contient.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'rmdir brouillons',
          'rm brouillons',
          'rm -r brouillons',
          'mv brouillons'
        ] })
      },
      {
        label: 'rmdir sur un dossier non vide',
        data: ['« rmdir brouillons » réussit-il tant que a.txt et b.txt sont dans brouillons ?', 'Répondez par oui ou non.'],
        widget: 'select ' + JSON.stringify({ options: ['oui', 'non'], placeholder: 'Choisir…' })
      }
    ]),
    examples: [{ stdin: 'Pour un dossier vide nommé vide, « rmdir vide » le supprime ; pour un fichier simple, « rm fichier » suffit.', expected: 'rmdir vide' }],
    tests: [
      { label: 'rm sur un dossier', stdin: 'cas:1', expected: '1' },
      { label: 'Dossier et contenu', stdin: 'cas:2', expected: '3' },
      { label: 'rmdir non vide', stdin: 'cas:3', expected: 'non' }
    ],
    solution: gridSolution(['1', '3', 'non']),
    takeaway: 'rm supprime un fichier ; pour un dossier avec son contenu : rm -r ; rmdir ne supprime qu’un dossier vide ; rien ne va dans une corbeille.'
  }),

  entry({
    id: 'lx-c3-e9',
    title: 'Terminal : compléter une liste',
    language: 'shell-sim',
    machine: M_E9,
    contract: {
      level: 'semi-guidé',
      notions: ['construct.redirect', 'cmd.cat', 'cmd.echo'],
      format: 'Terminal simulé',
      context: 'Vous tenez une liste de tâches dans un fichier texte : il faut y ajouter une ligne sans effacer l’existant, puis noter une tâche faite dans un second fichier.',
      given: 'Le terminal démarre dans /home/awa. Le fichier todo.txt contient une ligne : « ranger le bureau ». Vous disposez de pwd, ls, cd, cat et echo, avec les redirections > et >>.',
      expected: '1) Ajoutez à la fin de todo.txt la ligne « payer la facture », sans effacer ce qui y est. 2) Créez, avec une redirection, un nouveau fichier fait.txt qui contient la ligne « revoir le chapitre ». 3) Affichez todo.txt, puis fait.txt, avec cat. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom écrirait « echo "lait" > courses.txt » pour créer le fichier, « echo "pain" >> courses.txt » pour ajouter une ligne, puis « cat courses.txt » afficherait « lait » et « pain ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « ranger le bureau », « payer la facture » puis « revoir le chapitre » ; todo.txt a gardé sa première ligne ; fait.txt contient une seule ligne.',
      hints: [
        'Un seul chevron (>) écrase le fichier ; deux chevrons (>>) ajoutent à la fin.',
        'Pour une ligne avec des espaces, mettez le texte entre guillemets : echo "du texte" >> fichier.',
        'Le fichier fait.txt n’existe pas : la redirection le crée.'
      ]
    },
    starter: TERMINAL_STARTER(['# todo.txt contient déjà une ligne.', '# Ajouter sans effacer, créer fait.txt, puis tout afficher.']),
    examples: [{
      stdin: '',
      expected: 'tom@debian:~$ echo "lait" > courses.txt\ntom@debian:~$ echo "pain" >> courses.txt\ntom@debian:~$ cat courses.txt\nlait\npain',
      machine: tom({}, { allow: ['pwd', 'ls', 'cd', 'cat', 'echo'], redirect: true })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'ranger le bureau\npayer la facture\nrevoir le chapitre' },
      {
        label: 'todo.txt complété sans perte',
        stdin: '',
        expected: 'ranger le bureau\npayer la facture\nrevoir le chapitre',
        hint: 'todo.txt doit contenir ses deux lignes, dans l’ordre : > écrase le fichier, >> ajoute à la fin.',
        state: { expectFs: [{ path: '/home/awa/todo.txt', type: 'file', content: 'ranger le bureau\npayer la facture\n' }] }
      },
      {
        label: 'fait.txt créé',
        stdin: '',
        expected: 'ranger le bureau\npayer la facture\nrevoir le chapitre',
        hint: 'fait.txt doit exister et contenir exactement la ligne « revoir le chapitre ».',
        state: { expectFs: [{ path: '/home/awa/fait.txt', type: 'file', content: 'revoir le chapitre\n' }] }
      }
    ],
    solution: 'echo "payer la facture" >> todo.txt\necho "revoir le chapitre" > fait.txt\ncat todo.txt\ncat fait.txt\n',
    takeaway: '> crée ou écrase un fichier, >> ajoute à la fin ; cat affiche le résultat pour vérifier.'
  }),

  entry({
    id: 'lx-c3-e10',
    title: 'Lire un fichier, écraser ou ajouter',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.cat', 'cmd.head', 'cmd.tail', 'cmd.more', 'construct.redirect', 'cmd.echo'],
      format: 'QCM d’association et menus fermés',
      context: 'Vous lisez de longs fichiers de journaux et vous en alimentez de plus petits : il faut choisir la bonne commande de lecture et le bon chevron.',
      given: 'Cas 1 : quatre commandes de lecture et cinq rôles, dont un intrus. Cas 2 : un fichier notes.txt contient une ligne (alpha) ; on tape « echo beta > notes.txt » puis « echo gamma >> notes.txt ». Cas 3 : un fichier de configuration à compléter.',
      expected: 'Cas 1 : associez chaque commande à son rôle. Cas 2 : choisissez le contenu final de notes.txt. Cas 3 : choisissez l’opérateur qui ajoute une ligne sans perdre le contenu actuel.',
      example: 'Pour le fichier vide.txt, « echo un > vide.txt » le crée avec une ligne, et « cat vide.txt » l’affiche : un. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : quatre commandes reliées au bon rôle ; cas 2 : le contenu après écrasement puis ajout ; cas 3 : l’opérateur qui ajoute.',
      hints: [
        'head montre le début d’un fichier, tail la fin : dix lignes par défaut.',
        'Un seul chevron remplace le contenu ; le résultat de la première commande est donc écrasé par la seconde.',
        'Deux chevrons ajoutent à la fin du fichier.'
      ]
    },
    starter: grid('lx-c3-e10', 'Lire un fichier, écraser ou ajouter', [
      {
        label: 'Quatre commandes de lecture',
        data: ['Reliez chaque commande à son rôle. Un rôle est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['cat', 'head', 'tail', 'more'],
          right: [
            'Afficher les dix premières lignes',
            'Afficher tout le fichier, page par page',
            'Compter les mots du fichier',
            'Afficher tout le fichier d’un coup',
            'Afficher les dix dernières lignes'
          ],
          allowNone: true
        })
      },
      {
        label: 'Contenu final',
        data: ['notes.txt contient une ligne : alpha.', 'On tape : echo beta > notes.txt', 'puis : echo gamma >> notes.txt', 'Que contient notes.txt à la fin ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'alpha, beta, gamma',
          'beta, gamma',
          'gamma seulement',
          'alpha, gamma'
        ] })
      },
      {
        label: 'Ajouter sans perdre',
        data: ['Vous ajoutez une ligne à un fichier de configuration et vous ne voulez rien perdre de son contenu actuel.', 'Choisissez l’opérateur de redirection.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: ['>', '>>', '<', '|'] })
      }
    ]),
    examples: [{ stdin: 'Pour le fichier vide.txt, « echo un > vide.txt » le crée avec une ligne, « cat vide.txt » l’affiche : un.', expected: 'un' }],
    tests: [
      { label: 'Commandes de lecture', stdin: 'cas:1', expected: '1=4 2=1 3=5 4=2' },
      { label: 'Contenu final', stdin: 'cas:2', expected: '2' },
      { label: 'Opérateur d’ajout', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=4 2=1 3=5 4=2', '2', '2']),
    takeaway: 'cat affiche tout, head le début, tail la fin, more page par page ; > écrase, >> ajoute.'
  }),

  entry({
    id: 'lx-c3-e11',
    title: 'Deux sortes de liens',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.ln', 'opt.ln-s', 'concept.lien-symbolique', 'concept.lien-physique', 'concept.inode'],
      format: 'QCM d’association et menus fermés',
      context: 'Vous devez créer des raccourcis vers vos notes et vous voulez savoir ce qui les casse.',
      given: 'Cas 1 : deux commandes, « ln fichier nom » et « ln -s fichier nom », et trois descriptions dont une est un intrus. Cas 2 : depuis /home/awa, on tape « ln -s notes.txt /tmp/raccourci ». Cas 3 : un lien symbolique raccourci pointe vers /home/awa/notes.txt ; on renomme ensuite notes.txt en anciennes-notes.txt avec mv.',
      expected: 'Cas 1 : associez chaque commande à ce qu’elle crée. Cas 2 : choisissez ce que donne la lecture de /tmp/raccourci. Cas 3 : choisissez ce que donne « cat raccourci » après le renommage.',
      example: 'Pour la commande find et la description « cherche des fichiers dans une arborescence », on relie la commande à sa propre description, un seul lien. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : chaque commande reliée à la bonne sorte de lien ; cas 2 : le comportement d’une cible relative ; cas 3 : le comportement d’un lien dont la cible a changé de nom.',
      hints: [
        'Sans l’option -s, ln crée un second nom pour le même inode ; avec -s, un fichier spécial qui contient un chemin.',
        'Une cible écrite sans barre oblique initiale est lue à partir du dossier où se trouve le lien, pas du dossier où l’on tape la commande.',
        'Un lien symbolique retient le chemin de sa cible : si ce chemin ne mène plus nulle part, le lien est cassé.'
      ]
    },
    starter: grid('lx-c3-e11', 'Deux sortes de liens', [
      {
        label: 'Que crée chaque commande ?',
        data: ['Reliez chaque commande à ce qu’elle crée. Une description est un intrus.'],
        widget: 'assoc ' + JSON.stringify({
          left: ['ln fichier nom', 'ln -s fichier nom'],
          right: [
            'Un lien physique : un second nom pour le même inode',
            'Un lien symbolique : un raccourci qui contient le chemin de sa cible',
            'Une copie indépendante, qui ne suit plus les modifications'
          ],
          allowNone: true
        })
      },
      {
        label: 'Cible relative',
        data: ['Depuis /home/awa, on tape : ln -s notes.txt /tmp/raccourci', 'Que donne ensuite la lecture de /tmp/raccourci ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Le contenu de /home/awa/notes.txt',
          'Une erreur : le lien cherche notes.txt dans /tmp, où il n’existe pas',
          'Rien : la création du lien est refusée'
        ] })
      },
      {
        label: 'Cible renommée',
        data: ['raccourci est un lien symbolique vers /home/awa/notes.txt.', 'On tape : mv /home/awa/notes.txt /home/awa/anciennes-notes.txt', 'Que donne ensuite « cat raccourci » ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'Le contenu du fichier, car le lien suit le fichier renommé',
          'Une erreur : le lien vise un chemin qui n’existe plus'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour la commande find et la description « cherche des fichiers dans une arborescence », on relie la commande à sa description : 1=1.', expected: '1=1' }],
    tests: [
      { label: 'Que crée chaque commande ?', stdin: 'cas:1', expected: '1=1 2=2' },
      { label: 'Cible relative', stdin: 'cas:2', expected: '2' },
      { label: 'Cible renommée', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=1 2=2', '2', '2']),
    takeaway: 'ln crée un lien physique (même inode), ln -s un lien symbolique (un chemin) ; une cible relative se lit depuis le dossier du lien, et un lien symbolique casse si sa cible disparaît ou change de nom.'
  }),

  entry({
    id: 'lx-c3-e12',
    title: 'Terminal : un raccourci vers le plan du cours',
    language: 'shell-sim',
    machine: M_E12,
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.ln', 'opt.ln-s', 'concept.lien-symbolique', 'cmd.cat', 'construct.redirect', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Le plan de votre cours est enterré dans cours/linux : vous voulez un raccourci dans votre dossier personnel, et vérifier qu’il reflète les modifications du plan.',
      given: 'Le terminal démarre dans /home/awa. Le fichier cours/linux/plan.txt contient une ligne : « chapitre 1 ». Vous disposez de pwd, ls, cd, cat, echo (avec >>) et ln.',
      expected: '1) Créez dans votre dossier personnel un lien symbolique nommé plan qui pointe vers cours/linux/plan.txt. 2) Affichez le contenu de plan avec cat. 3) Ajoutez la ligne « chapitre 2 » à la fin de cours/linux/plan.txt. 4) Affichez de nouveau plan avec cat. 5) Listez votre dossier personnel. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom écrirait « ln -s docs/rapport.txt dernier » ; « cat dernier » afficherait alors le contenu de docs/rapport.txt, ici « bilan annuel ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « chapitre 1 », puis « chapitre 1 » et « chapitre 2 » à travers le lien, puis « cours plan » ; plan est un lien symbolique et non une copie.',
      hints: [
        'ln -s cible nom : la cible d’abord, le nom du lien ensuite.',
        'Écrivez la cible depuis le dossier où vous placez le lien : cours/linux/plan.txt.',
        'Si plan était une copie, la deuxième lecture ne montrerait pas la ligne ajoutée.'
      ]
    },
    starter: TERMINAL_STARTER(['# Le plan est dans cours/linux/plan.txt.', '# Créer un lien symbolique plan dans le dossier personnel, le lire, modifier le plan, le relire.']),
    examples: [{
      stdin: '',
      expected: 'tom@debian:~$ ln -s docs/rapport.txt dernier\ntom@debian:~$ cat dernier\nbilan annuel',
      machine: tom({ '/home/tom/docs': dir, '/home/tom/docs/rapport.txt': text('bilan annuel\n') }, { allow: ['pwd', 'ls', 'cd', 'cat', 'echo', 'ln'], redirect: true })
    }],
    tests: [
      { label: 'Sortie des commandes', stdin: '', expected: 'chapitre 1\nchapitre 1\nchapitre 2\ncours plan' },
      {
        label: 'plan est un lien symbolique',
        stdin: '',
        expected: 'chapitre 1\nchapitre 1\nchapitre 2\ncours plan',
        hint: 'plan doit être un lien symbolique (ln -s), pas une copie du fichier.',
        state: { expectFs: [{ path: '/home/awa/plan', type: 'link' }] }
      },
      {
        label: 'Plan complété',
        stdin: '',
        expected: 'chapitre 1\nchapitre 1\nchapitre 2\ncours plan',
        hint: 'cours/linux/plan.txt doit contenir ses deux lignes : la ligne ajoutée vient à la suite de la première.',
        state: { expectFs: [{ path: '/home/awa/cours/linux/plan.txt', type: 'file', content: 'chapitre 1\nchapitre 2\n' }] }
      }
    ],
    solution: 'ln -s cours/linux/plan.txt plan\ncat plan\necho "chapitre 2" >> cours/linux/plan.txt\ncat plan\nls\n',
    takeaway: 'Un lien symbolique reflète toujours le contenu courant de sa cible ; la cible, écrite en relatif, se lit depuis le dossier du lien.'
  }),

  entry({
    id: 'lx-c3-e13',
    title: 'Lire une recherche find',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['cmd.find', 'opt.find-name', 'opt.find-type', 'concept.joker'],
      format: 'Menus fermés et saisie numérique',
      context: 'Vous cherchez des pages dans le dossier d’un site : vous prévoyez le résultat de find avant de le lancer.',
      given: 'Contenu de /srv/site :\n/srv/site/index.html\n/srv/site/notes.html\n/srv/site/style.css\n/srv/site/images (dossier)\n/srv/site/images/logo.png\n/srv/site/images/fond.png',
      expected: 'Cas 1 : saisissez combien de lignes affiche find /srv/site -name "*.html". Cas 2 : choisissez la commande qui liste uniquement les dossiers de /srv/site. Cas 3 : choisissez ce que signifie l’étoile dans "*.png".',
      example: 'Pour un dossier /var/tmp qui ne contient qu’un seul fichier ordinaire et aucun sous-dossier, « find /var/tmp -type f » affiche une ligne. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : un nombre de lignes ; cas 2 : la commande avec le bon critère de type ; cas 3 : le sens du joker.',
      hints: [
        '-name filtre sur le nom : « *.html » retient tout nom qui finit par .html, dans tous les sous-dossiers.',
        '-type d retient les dossiers, -type f les fichiers ordinaires.',
        'Le joker * remplace n’importe quelle suite de caractères.'
      ]
    },
    starter: grid('lx-c3-e13', 'Lire une recherche find', [
      {
        label: 'Combien de résultats ?',
        data: ['/srv/site/index.html', '/srv/site/notes.html', '/srv/site/style.css', '/srv/site/images (dossier)', '/srv/site/images/logo.png', '/srv/site/images/fond.png', 'On tape : find /srv/site -name "*.html"', 'Saisissez le nombre seul de lignes affichées.'],
        widget: 'number'
      },
      {
        label: 'Lister les dossiers',
        data: ['Vous voulez lister uniquement les dossiers qui se trouvent sous /srv/site.', 'Choisissez la commande.'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir une commande…', options: [
          'find /srv/site -type f',
          'find /srv/site -type d',
          'find /srv/site -name d',
          'find -type /srv/site d'
        ] })
      },
      {
        label: 'Sens de l’étoile',
        data: ['Dans find /srv/site -name "*.png", que signifie l’étoile ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'N’importe quelle suite de caractères (un joker)',
          'Le caractère étoile lui-même',
          'Tous les sous-dossiers'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour un dossier /var/tmp qui ne contient qu’un seul fichier ordinaire et aucun sous-dossier, « find /var/tmp -type f » affiche une ligne.', expected: '1' }],
    tests: [
      { label: 'Combien de résultats ?', stdin: 'cas:1', expected: '2' },
      { label: 'Lister les dossiers', stdin: 'cas:2', expected: '2' },
      { label: 'Sens de l’étoile', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['2', '2', '1']),
    takeaway: 'find chemin -name "motif" filtre sur le nom (le joker * remplace n’importe quelle suite) ; -type f ou -type d filtre sur la nature.'
  }),

  entry({
    id: 'lx-c3-e14',
    title: 'Terminal : trier les téléchargements',
    language: 'shell-sim',
    machine: M_E14,
    contract: {
      level: 'autonome',
      notions: ['cmd.find', 'opt.find-name', 'opt.find-type', 'concept.joker', 'cmd.rm', 'cmd.mkdir', 'cmd.mv', 'cmd.ls'],
      format: 'Terminal simulé',
      context: 'Votre dossier de téléchargements déborde : vous supprimez les fichiers temporaires, vous rangez les PDF et vous vérifiez la structure obtenue.',
      given: 'Le terminal démarre dans /home/awa/telechargements. Il contient des fichiers .tmp, deux fichiers .pdf et un dossier musique (qui contient lui aussi un fichier .tmp). Vous disposez de pwd, ls, cd, mkdir, touch, cp, mv, rm, cat et find ; les jokers non protégés par des guillemets sont refusés par ce simulateur : nommez les fichiers un par un.',
      expected: '1) Depuis le dossier courant, affichez avec find tous les fichiers dont le nom se termine par .tmp, y compris dans les sous-dossiers. 2) Supprimez ces fichiers .tmp. 3) Créez le dossier documents et déplacez-y les deux fichiers .pdf. 4) Affichez avec find la liste des dossiers, toujours depuis le dossier courant. Ne touchez pas au contenu de musique, sauf son fichier .tmp. La console est comparée en entier : n’ajoutez aucune commande qui affiche quelque chose en plus de celles demandées (ls, pwd, cat…).',
      example: 'Sur une autre machine, tom chercherait ses fichiers .txt avec « find docs -name "*.txt" » et le terminal afficherait « docs/notes.txt » puis « docs/rapports/bilan.txt ». Ce cas voisin n’est pas celui évalué.',
      success: 'La console affiche « ./brouillon.tmp », « ./cache.tmp », « ./musique/vieux.tmp », puis « . », « ./documents » et « ./musique » ; les .tmp ont disparu, les deux PDF sont dans documents, chanson.mp3 est toujours dans musique.',
      hints: [
        'find chemin -name "motif" : le motif entre guillemets, avec * pour « n’importe quoi » ; le point désigne le dossier courant.',
        'rm accepte plusieurs noms à la suite, avec leur chemin si le fichier est dans un sous-dossier.',
        'Pour ne lister que les dossiers, le critère de nature est -type suivi de la lettre d.'
      ]
    },
    starter: TERMINAL_STARTER(['# Vous êtes dans /home/awa/telechargements.', '# 1. find : les .tmp  2. rm  3. mkdir + mv des PDF  4. find : les dossiers']),
    examples: [{
      stdin: '',
      expected: 'tom@debian:~$ find docs -name "*.txt"\ndocs/notes.txt\ndocs/rapports/bilan.txt',
      machine: tom({ '/home/tom/docs': dir, '/home/tom/docs/notes.txt': file, '/home/tom/docs/photo.jpg': file, '/home/tom/docs/rapports': dir, '/home/tom/docs/rapports/bilan.txt': file }, { allow: ['pwd', 'ls', 'cd', 'find'] })
    }],
    tests: [
      { label: 'Sortie des deux find', stdin: '', expected: './brouillon.tmp\n./cache.tmp\n./musique/vieux.tmp\n.\n./documents\n./musique' },
      {
        label: 'Fichiers .tmp supprimés',
        stdin: '',
        expected: './brouillon.tmp\n./cache.tmp\n./musique/vieux.tmp\n.\n./documents\n./musique',
        hint: 'Les trois fichiers .tmp (dont celui de musique) doivent avoir disparu.',
        state: { expectFs: [
          { path: '/home/awa/telechargements/brouillon.tmp', exists: false },
          { path: '/home/awa/telechargements/cache.tmp', exists: false },
          { path: '/home/awa/telechargements/musique/vieux.tmp', exists: false }
        ] }
      },
      {
        label: 'PDF rangés, musique intacte',
        stdin: '',
        expected: './brouillon.tmp\n./cache.tmp\n./musique/vieux.tmp\n.\n./documents\n./musique',
        hint: 'Les deux PDF doivent être dans documents (et plus à la racine du dossier) ; musique/chanson.mp3 doit rester en place.',
        state: { expectFs: [
          { path: '/home/awa/telechargements/documents', type: 'dir' },
          { path: '/home/awa/telechargements/documents/rapport.pdf', type: 'file' },
          { path: '/home/awa/telechargements/documents/facture.pdf', type: 'file' },
          { path: '/home/awa/telechargements/rapport.pdf', exists: false },
          { path: '/home/awa/telechargements/facture.pdf', exists: false },
          { path: '/home/awa/telechargements/musique/chanson.mp3', type: 'file' }
        ] }
      }
    ],
    solution: 'find . -name "*.tmp"\nrm brouillon.tmp cache.tmp musique/vieux.tmp\nmkdir documents\nmv rapport.pdf facture.pdf documents\nfind . -type d\n',
    takeaway: 'find localise (par nom ou par type), puis rm, mkdir et mv agissent : on cherche d’abord, on supprime ensuite, on vérifie à la fin.'
  }),

  entry({
    id: 'lx-c3-e15',
    title: 'Diagnostic d’une séance',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['construct.redirect', 'cmd.cp', 'cmd.rm', 'cmd.cat', 'opt.ln-s', 'concept.lien-symbolique'],
      format: 'Menus fermés et saisie numérique',
      context: 'Un camarade a tapé une série de commandes dans /home/awa/projet et ne comprend ni ce qu’il y a dans sa sauvegarde, ni pourquoi son lien ne marche pas.',
      given: 'Départ : /home/awa/projet contient journal.txt (deux lignes) et un dossier sauvegarde, vide. Commandes dans /home/awa/projet :\n1. echo "debut" > journal.txt\n2. echo "milieu" >> journal.txt\n3. cp journal.txt sauvegarde\n4. echo "fin" >> journal.txt\n5. rm journal.txt\nPuis, depuis /home/awa/projet : ln -s ../notes.txt /tmp/n ; /home/awa/notes.txt existe.',
      expected: 'Cas 1 : saisissez le nombre de lignes de sauvegarde/journal.txt à la fin des cinq commandes. Cas 2 : choisissez ce que contient /home/awa/projet à la fin des cinq commandes. Cas 3 : choisissez pourquoi « cat /tmp/n » répond « Aucun fichier ou dossier de ce type ».',
      example: 'Pour un fichier recréé avec > (une ligne), puis complété trois fois avec >>, il compte quatre lignes. Ce cas voisin n’est pas celui évalué.',
      success: 'Cas 1 : un nombre ; cas 2 : le contenu du dossier ; cas 3 : la cause de l’erreur du lien.',
      hints: [
        'La commande 1 utilise un seul chevron : que devient le contenu de départ ?',
        'cp fait une copie à l’instant où on la tape : elle ne suit pas les modifications suivantes ; rm ne touche qu’au fichier désigné.',
        'Une cible de lien écrite en relatif se lit depuis le dossier du lien, ici /tmp.'
      ]
    },
    starter: grid('lx-c3-e15', 'Diagnostic d’une séance', [
      {
        label: 'Lignes de la sauvegarde',
        data: ['1. echo "debut" > journal.txt', '2. echo "milieu" >> journal.txt', '3. cp journal.txt sauvegarde', '4. echo "fin" >> journal.txt', '5. rm journal.txt', 'journal.txt avait deux lignes au départ.', 'Combien de lignes contient sauvegarde/journal.txt à la fin ? Saisissez le nombre seul.'],
        widget: 'number'
      },
      {
        label: 'Contenu du dossier',
        data: ['Après les cinq commandes, que contient /home/awa/projet ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'journal.txt et sauvegarde',
          'sauvegarde seulement',
          'journal.txt seulement'
        ] })
      },
      {
        label: 'Lien qui ne marche pas',
        data: ['Depuis /home/awa/projet, on tape : ln -s ../notes.txt /tmp/n', '/home/awa/notes.txt existe, mais « cat /tmp/n » répond : Aucun fichier ou dossier de ce type.', 'Pourquoi ?'],
        widget: 'select ' + JSON.stringify({ value: 'index', placeholder: 'Choisir…', options: [
          'La cible ../notes.txt est lue depuis /tmp, où elle ne mène à aucun fichier',
          'ln -s ne fonctionne que dans le dossier courant',
          'cat ne sait pas lire à travers un lien symbolique'
        ] })
      }
    ]),
    examples: [{ stdin: 'Pour un fichier recréé avec > (une ligne), puis complété trois fois avec >>, il compte quatre lignes.', expected: '4' }],
    tests: [
      { label: 'Lignes de la sauvegarde', stdin: 'cas:1', expected: '2' },
      { label: 'Contenu du dossier', stdin: 'cas:2', expected: '2' },
      { label: 'Cause de l’erreur', stdin: 'cas:3', expected: '1' }
    ],
    solution: gridSolution(['2', '2', '1']),
    takeaway: '> écrase, >> ajoute ; une copie est figée à l’instant du cp ; un lien symbolique relatif se lit depuis le dossier où il est placé.'
  })
];

// Le catalogue s'ouvre sur les exercices de code (terminal simulé), puis les grilles : le cours est classé d'après son premier exercice
// (tests/native-exercise-component.test.js). Les positions 1..12 maintiennent les exercices V2 en tête du chapitre 3, devant l'atelier
// historique lx-c2-e3 (liens symboliques, sans position) déplacé au chapitre 3 sur décision du propriétaire (2026-11-22).
const positioned = exercises.map((exercise, index) => ({ ...exercise, position: index + 1 }));
module.exports = [
  ...positioned.filter((exercise) => exercise.language !== 'analyse'),
  ...positioned.filter((exercise) => exercise.language === 'analyse')
];

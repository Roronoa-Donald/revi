'use strict';

/**
 * Exercices du chapitre 2 de « Windows Server B3 » (Vague 2).
 * 100 % format `analyse`, alignés sur Support de cours Module 2.pdf (p. 1–20).
 * Toute console/attribut/procédure Windows citée est NON VÉRIFIÉE sur hôte Windows réel.
 * Identifiants : ws3-c2-e4 à ws3-c2-e9 (ws3-c2-e1..e3 archivés sans report dans aliases.js).
 */

const { entry: contractEntry, grid: rawGrid, gridSolution } = require('../lib/exercise-contract');
const grid = (id, title, cases) => rawGrid(id, title, cases).replace('# Grille de saisie', '# Grille d’analyse');
const entry = (spec) => contractEntry(spec, 2);

const exercises = [
  /* ---------- 1. Guidé : objets AD, attributs ADUC et RBAC ---------- */
  entry({
    id: 'ws3-c2-e4',
    position: 1,
    title: 'Identifier les objets Active Directory, les attributs ADUC et le modèle RBAC',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.identites-adds-objets'],
      format: 'Grille d’appariement et choix fermé (ADUC NON VÉRIFIÉ)',
      context: 'Vous intégrez l’équipe d’administration AD DS d’une PME et devez maîtriser les objets de l’annuaire et les champs critiques d’ADUC (p. 3–5, 8, 12–13).',
      given: 'Cas 1 : quatre définitions d’objets Active Directory (p. 3).\nCas 2 : quatre propriétés utilisateur issues d’ADUC / Attribute Editor (p. 4, 12, NON VÉRIFIÉ).\nCas 3 : protocole d’authentification par défaut dans AD et logique d’attribution des droits (p. 3–4, 8).',
      expected: 'Associez chaque description à son objet ou attribut exact aux cas 1 et 2, puis choisissez la règle exacte au cas 3.',
      example: 'Exemple voisin (non évalué) : l’onglet Environment dans ADUC permet de configurer le démarrage automatique d’applications (p. 13).',
      success: 'Huit appariements justes (4 + 4) et choix exact au cas 3.',
      hints: [
        'Relisez la liste des quatre objets AD en section 1.2 (p. 3) : employé, ensemble d’utilisateurs, machine et conteneur à GPO.',
        'Consultez la liste des 11 attributs de la section 9.1 (p. 12) et les paramètres de création de la section 2.1 (p. 4).',
        'En page 8, quel protocole est par défaut face à NTLM, et quelle règle s’applique en page 4 ?'
      ]
    },
    starter: grid('ws3-c2-e4', 'Objets AD, attributs ADUC et RBAC', [
      {
        label: 'Associer chaque définition à son objet Active Directory (p. 3)',
        data: ['Reliez chaque rôle de gauche à l’objet AD exact à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Représente un employé dans l’annuaire',
            'Regroupe logiquement plusieurs utilisateurs',
            'Représente une machine intégrée au domaine',
            'Conteneur servant à organiser et appliquer des GPO'
          ],
          right: [
            'Computer',
            'OU (Unité Organisationnelle)',
            'User',
            'Group'
          ]
        })
      },
      {
        label: 'Associer chaque rôle à son champ ou attribut ADUC (p. 4, 12, NON VÉRIFIÉ)',
        data: ['Reliez chaque besoin à son attribut exact dans Attribute Editor / ADUC.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Identifiant de connexion du compte',
            'Chemin du script d’ouverture de session',
            'Date d’expiration du compte',
            'Lecteur ou dossier personnel de l’utilisateur'
          ],
          right: [
            'accountExpires',
            'homeDrive / homeDirectory',
            'sAMAccountName',
            'scriptPath'
          ]
        })
      },
      {
        label: 'Protocole d’authentification et règle d’attribution des droits (p. 3–4, 8)',
        data: ['Quelle combinaison respecte le modèle ADDS du support ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Authentification NTLM par défaut et permissions attribuées directement à chaque User',
            'Authentification Kerberos par défaut (NTLM legacy) et droits via des groupes (RBAC)',
            'Authentification sans contrôleur de domaine et suppression réversible dans ADUC'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'L’attribut listant les groupes d’un compte → memberOf (NON VÉRIFIÉ).', expected: 'attribut AD' }],
    tests: [
      { label: 'Quatre objets AD', stdin: 'cas:1', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Attributs ADUC', stdin: 'cas:2', expected: '1=3 2=4 3=1 4=2' },
      { label: 'Kerberos + RBAC', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=4 3=1 4=2', '1=3 2=4 3=1 4=2', '2']),
    takeaway: 'ADDS gère User, Group, Computer et OU autour de Kerberos (défaut) et d’une gestion RBAC par groupes ; ADUC / Attribute Editor contrôle les attributs clés (sAMAccountName, scriptPath, accountExpires, homeDirectory).'
  }),

  /* ---------- 2. Guidé : règles OU et délégation ---------- */
  entry({
    id: 'ws3-c2-e5',
    position: 2,
    title: 'Appliquer les règles d’OU, leurs usages et la délégation de contrôle',
    language: 'analyse',
    contract: {
      level: 'guidé',
      notions: ['concept.ou-delegation'],
      format: 'Grille d’appariement et choix fermés (outils NON VÉRIFIÉS)',
      context: 'Lors de la structuration de l’arborescence Entreprise.local (p. 6), vous vérifiez les règles des Unités Organisationnelles, leurs finalités et la délégation aux techniciens (p. 5–6, 18).',
      given: 'Cas 1 : quatre règles et outils d’organisation d’OU (p. 6, 18).\nCas 2 : les trois raisons d’utiliser des OU dans le support (p. 5).\nCas 3 : périmètre exact de la délégation via Delegate Control Wizard (p. 18, NON VÉRIFIÉ).',
      expected: 'Cas 1 : associez chaque règle ou outil à son terme exact. Cas 2 et Cas 3 : choisissez les réponses exactes.',
      example: 'Exemple voisin (non évalué) : dans l’arborescence Entreprise.local de la page 6, les sous-OU Bureaux, Laptops et Serveurs sont rangées sous Ordinateurs.',
      success: 'Quatre appariements justes au cas 1 et deux choix exacts aux cas 2 et 3.',
      hints: [
        'Relisez les trois règles importantes du § 4.3 (p. 6) concernant Built-in/Users, les groupes et le nommage.',
        'La section 4.1 (p. 5) énumère exactement trois utilités d’une Unité Organisationnelle.',
        'Relisez la section 15 (p. 18) : quelles tâches le technicien délégué peut-il accomplir sans être administrateur du domaine ?'
      ]
    },
    starter: grid('ws3-c2-e5', 'Règles d’OU et délégation', [
      {
        label: 'Associer chaque règle ou composant d’OU à son terme exact (p. 6, 18)',
        data: ['Reliez chaque description à sa notion exacte.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Conteneurs AD par défaut auxquels il ne faut jamais toucher',
            'Emplacement à utiliser pour ranger les groupes au lieu d’une OU',
            'Assistant permettant de confier une OU à un technicien',
            'Règle de nommage recommandée pour toute nouvelle OU'
          ],
          right: [
            'Dossier logique',
            'Delegate Control Wizard',
            'Built-in et Users',
            'Noms clairs, courts et normalisés'
          ]
        })
      },
      {
        label: 'Les trois utilités d’une Unité Organisationnelle (p. 5)',
        data: ['Pourquoi crée-t-on des OU dans Active Directory selon le § 4.1 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Organiser logiquement utilisateurs/machines, appliquer des GPO spécifiques et déléguer la gestion',
            'Remplacer les Domain Controllers, désactiver Kerberos et n’autoriser que NTLM',
            'Créer une OU distincte pour chaque groupe et renommer le conteneur Built-in'
          ]
        })
      },
      {
        label: 'Effet d’une délégation sur une OU (p. 18)',
        data: ['Quelles actions la délégation permet-elle à un technicien sans le rendre administrateur du domaine ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Accès illimité aux conteneurs Built-in pour supprimer toute la forêt AD',
            'Contournement complet de toutes les GPO sur l’ensemble des sites AD',
            'Réinitialiser des mots de passe ou créer/déplacer des objets dans l’OU'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Sous Entreprise.local, Direction/RH/IT/Comptabilité sont regroupées sous l’OU → Utilisateurs.', expected: 'organisation logique' }],
    tests: [
      { label: 'Règles OU et délégation', stdin: 'cas:1', expected: '1=3 2=1 3=2 4=4' },
      { label: 'Trois usages OU', stdin: 'cas:2', expected: '1' },
      { label: 'Délégation Delegate Control Wizard', stdin: 'cas:3', expected: '3' }
    ],
    solution: gridSolution(['1=3 2=1 3=2 4=4', '1', '3']),
    takeaway: 'On laisse Built-in et Users intacts, on range les groupes dans un dossier logique avec noms clairs/courts/normalisés, les OU servent à organiser, appliquer des GPO et déléguer (Delegate Control Wizard, NON VÉRIFIÉ).'
  }),

  /* ---------- 3. Semi-guidé : groupes GG/DL/UG et AGDLP/AGUDLP ---------- */
  entry({
    id: 'ws3-c2-e6',
    position: 3,
    title: 'Ordonner AGDLP, classer les portées de groupes et arbitrer AGUDLP',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.groupes-agdlp'],
      format: 'Grille de mise en ordre, appariement et choix fermé',
      context: 'Vous devez harmoniser les groupes de sécurité sur une entreprise passée d’un domaine unique à une forêt multi-domaines (p. 8–12).',
      given: 'Cas 1 : les quatre maillons du modèle AGDLP à ordonner de l’utilisateur jusqu’à la ressource (p. 8, 11).\nCas 2 : quatre usages à associer aux portées/types de groupes (GG, DL, UG, Distribution, p. 9–10).\nCas 3 : adaptation en forêt multi-domaines (AGUDLP) et précaution sur la réplication (p. 10–12).',
      expected: 'Cas 1 : remettez les quatre étapes AGDLP dans l’ordre. Cas 2 : associez chaque usage à son type de groupe. Cas 3 : choisissez la règle exacte.',
      example: 'Exemple voisin (non évalué) : GG_RH regroupe par fonction les utilisateurs du service RH d’un même domaine (p. 9).',
      success: 'Ordre AGDLP exact, quatre appariements justes au cas 2 et choix conforme au cas 3.',
      hints: [
        'Suivez les lettres de l’acronyme A-G-DL-P dans l’ordre (p. 8, 11).',
        'Relisez la section 7 (p. 9–10) : quel groupe porte la permission sur la ressource, quel groupe regroupe un service, lequel utilise le Global Catalog et lequel vise Exchange ?',
        'Repérez la mise en garde en bas du § 7.1.3 (p. 10) à propos de la réplication dans la forêt.'
      ]
    },
    starter: grid('ws3-c2-e6', 'Portées de groupes et AGDLP/AGUDLP', [
      {
        label: 'Ordonner les quatre maillons du modèle AGDLP (p. 8, 11)',
        data: ['Placez les maillons du modèle standard dans l’ordre (du compte utilisateur vers la ressource).'],
        widget: 'order ' + JSON.stringify({
          items: [
            'Domain Local Group (DL) sur le serveur de ressources',
            'Accounts (A) : comptes utilisateurs individuels',
            'Permissions (P) accordées sur le dossier ou l’imprimante',
            'Global Group (GG) regroupant le métier/service'
          ]
        })
      },
      {
        label: 'Associer chaque usage à la portée ou catégorie de groupe (p. 9–10)',
        data: ['Reliez chaque rôle de gauche au type de groupe exact à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Regrouper des utilisateurs du même domaine par service (ex. GG_IT)',
            'Donner la permission sur un serveur hébergeant la ressource',
            'Attribuer des droits inter-domaines répliqués dans le Global Catalog',
            'Envoyer des listes de diffusion Exchange sans droit de sécurité'
          ],
          right: [
            'Universal Group (UG)',
            'Distribution Group',
            'Domain Local Group (DL)',
            'Global Group (GG)'
          ]
        })
      },
      {
        label: 'Passage à AGUDLP en forêt multi-domaines (p. 10–12)',
        data: ['Comment adapte-t-on AGDLP en forêt multi-domaines et quelle précaution faut-il garder ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Placer le groupe universel après les permissions (A → G → DL → P → U) sans aucune réplication',
            'Insérer U entre G et DL (A → G → U → DL → P) et ne pas abuser des UG (forte réplication en forêt)',
            'Remplacer les Security Groups par des Distribution Groups dans tout le domaine racine'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'DL_Acces_Imprimante_RH → Domain Local Group configuré pour la ressource.', expected: 'DL' }],
    tests: [
      { label: 'Ordre AGDLP', stdin: 'cas:1', expected: '2 4 1 3' },
      { label: 'Portées et types de groupes', stdin: 'cas:2', expected: '1=4 2=3 3=1 4=2' },
      { label: 'AGUDLP et réplication forêt', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['2 4 1 3', '1=4 2=3 3=1 4=2', '2']),
    takeaway: 'AGDLP (A→GG→DL→P) structure un domaine unique et AGUDLP (A→GG→UG→DL→P) une forêt multi-domaines ; les groupes de sécurité gèrent 99 % des cas et il faut limiter les groupes universels (réplication Global Catalog).'
  }),

  /* ---------- 4. Semi-guidé : calcul des permissions NTFS + Partage et ACL ---------- */
  entry({
    id: 'ws3-c2-e7',
    position: 4,
    title: 'Calculer les permissions effectives entre Partage et NTFS et distinguer DACL / SACL',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.acl-ntfs-partage'],
      format: 'Grille d’analyse à choix fermés',
      context: 'À la suite du TP4 (p. 19), plusieurs utilisateurs se plaignent de ne pas pouvoir enregistrer de modifications sur un dossier partagé. Vous vérifiez les ACL et le cumul Partage + NTFS (p. 8, 13–14).',
      given: 'Cas 1 : Partage réseau = Full Control ; NTFS = Read (accès via le réseau).\nCas 2 : Partage réseau = Read ; NTFS = Modify (accès via le réseau).\nCas 3 : Règles d’héritage et d’attribution des permissions NTFS (p. 13–14).\nCas 4 : Rôle respectif de la DACL et de la SACL dans une ACL (p. 8).',
      expected: 'Déterminez la permission effective résultante pour les cas 1 et 2, puis identifiez la règle NTFS exacte au cas 3 et le rôle DACL/SACL au cas 4.',
      example: 'Exemple voisin (non évalué) : si Partage = Modify et NTFS = Modify, la permission effective reste Modify ; si NTFS autorise Write seul et Partage Read seul, l’écriture via le réseau est bloquée (p. 14).',
      success: 'Quatre analyses exactes conformes à la règle du plus restrictif et au modèle ACL.',
      hints: [
        'Relisez la règle encadrée en page 14 : « Permission effective = la plus restrictive des deux ».',
        'Vérifiez les trois règles fondamentales listées en page 14 sur les groupes et l’héritage.',
        'Au § 6.2 (p. 8), une ACL sépare une liste dédiée aux droits d’accès et une autre dédiée à la journalisation d’audit.'
      ]
    },
    starter: grid('ws3-c2-e7', 'Permissions NTFS, Partage et ACL', [
      {
        label: 'Partage = Full Control et NTFS = Read (accès réseau, p. 14)',
        data: ['Quelle est la permission finale effective de l’utilisateur via le réseau ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Full Control',
            'Modify',
            'Read'
          ]
        })
      },
      {
        label: 'Partage = Read et NTFS = Modify (accès réseau, p. 14)',
        data: ['Quelle est la permission finale effective de l’utilisateur via le réseau ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Read',
            'Modify',
            'Full Control'
          ]
        })
      },
      {
        label: 'Règles d’héritage et de ciblage des droits NTFS (p. 13–14)',
        data: ['Quelle proposition résume exactement les règles fondamentales du § 10 ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Les permissions s’héritent automatiquement sauf si désactivé et visent toujours des groupes',
            'Les permissions NTFS doivent viser directement des utilisateurs sans passer par des groupes',
            'L’héritage NTFS n’existe jamais et le partage réseau écrase toujours la règle NTFS'
          ]
        })
      },
      {
        label: 'Rôle respectif de la DACL et de la SACL dans une ACL (p. 8)',
        data: ['Quelle proposition décrit exactement les deux composants d’une Access Control List ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La DACL porte les permissions (Read, Write, Modify…) et la SACL porte l’audit',
            'La DACL réplique les Domain Controllers et la SACL désactive l’héritage NTFS',
            'La DACL sert à la messagerie Exchange et la SACL stocke les sauvegardes'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Partage = Full Control et NTFS = Modify → Modify.', expected: 'Modify' }],
    tests: [
      { label: 'Full Control + Read -> Read', stdin: 'cas:1', expected: '3' },
      { label: 'Read + Modify -> Read', stdin: 'cas:2', expected: '1' },
      { label: 'Héritage automatique et groupes', stdin: 'cas:3', expected: '1' },
      { label: 'DACL vs SACL', stdin: 'cas:4', expected: '1' }
    ],
    solution: gridSolution(['3', '1', '1', '1']),
    takeaway: 'Les ACL distinguent DACL (permissions) et SACL (audit) ; les six droits NTFS standard s’héritent sauf désactivation, visent des groupes et la permission effective réseau vaut toujours la plus restrictive entre Partage et NTFS.'
  }),

  /* ---------- 5. Semi-guidé : GPO L-S-D-O, Computer/User, filtrage WMI, scripts & redirection ---------- */
  entry({
    id: 'ws3-c2-e8',
    position: 5,
    title: 'Arbitrer l’ordre L-S-D-O des GPO, le filtrage WMI et les environnements logon',
    language: 'analyse',
    contract: {
      level: 'semi-guidé',
      notions: ['concept.gpo-lsdou', 'concept.environnements-audit-ad'],
      format: 'Grille de mise en ordre, appariement et choix fermés (GPMC NON VÉRIFIÉE)',
      context: 'Dans la console GPMC, plusieurs stratégies de groupe se superposent entre domaine, site et OU ; vous devez prévoir leur résolution, répartir les paramètres et préparer scripts logon et redirection de dossiers (p. 6–7, 14–17).',
      given: 'Cas 1 : les quatre niveaux d’application L-S-D-O à ranger du premier exécuté au dernier (p. 7, 15).\nCas 2 : quatre réglages GPO à classer entre Computer Configuration et User Configuration (p. 14–15, NON VÉRIFIÉ).\nCas 3 : règle de conflit, exceptions d’application et filtrage WMI (p. 7, 15–16).\nCas 4 : articulation entre Logon Scripts et Folder Redirection (p. 16–17, NON VÉRIFIÉ).',
      expected: 'Cas 1 : ordonnez les quatre niveaux. Cas 2 : associez chaque réglage à sa section GPMC. Cas 3 et Cas 4 : choisissez les analyses exactes.',
      example: 'Exemple voisin (non évalué) : interdire l’accès aux applications appartient à User Configuration, tandis que le pare-feu Windows relève de Computer Configuration (p. 15).',
      success: 'Ordre L-S-D-O exact, quatre classifications GPMC justes, règle de conflit/WMI exacte et combinaison logon script / Folder Redirection conforme.',
      hints: [
        'Développez l’acronyme L-S-D-O cité aux pages 7 et 15.',
        'Distinguez les réglages qui agissent sur le matériel ou le démarrage du PC de ceux liés à la session utilisateur (pare-feu et mises à jour côté machine ; menu Démarrer côté session).',
        'Relisez les sections 11.2–11.3, 12 et 13 (p. 15–17) pour les exceptions GPO, les extensions de logon scripts et les quatre dossiers redirigés.'
      ]
    },
    starter: grid('ws3-c2-e8', 'GPO : L-S-D-O, portées, filtrage et environnements', [
      {
        label: 'Ordonner l’application L-S-D-O du premier au dernier (p. 7, 15)',
        data: ['Rangez les quatre niveaux du tout premier appliqué jusqu’au dernier appliqué.'],
        widget: 'order ' + JSON.stringify({
          items: [
            'OU (Unité Organisationnelle)',
            'Domaine',
            'Local',
            'Site'
          ]
        })
      },
      {
        label: 'Classer quatre paramètres GPO dans GPMC (p. 14–15, NON VÉRIFIÉ)',
        data: ['Associez chaque paramètre à sa section de configuration GPO.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Désactivation des ports USB sur la machine',
            'Désactivation du Panneau de configuration pour le compte',
            'Installation automatique de logiciels (GPO MSI)',
            'Redirection de Documents et Bureau pour la session'
          ],
          right: [
            'Computer Configuration (Paramètres ordinateur)',
            'User Configuration (Paramètres utilisateur)'
          ]
        })
      },
      {
        label: 'Résolution de conflit et filtrage WMI (p. 7, 15–16)',
        data: ['Quelle analyse reflète exactement le fonctionnement des GPO dans le support ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'La GPO Locale gagne toujours par défaut, sans exception No Override, et WMI ne cible qu’un seul groupe AD',
            'La dernière gagne sauf No Override / Block Inheritance / Enforced ; WMI cible OS, RAM > 4 GB ou portable',
            'Une GPO s’applique automatiquement sans aucune liaison à un site, un domaine ou une OU du domaine AD'
          ]
        })
      },
      {
        label: 'Logon Scripts et Folder Redirection (p. 16–17, NON VÉRIFIÉ)',
        data: ['Comment combiner scripts d’ouverture de session et redirection de dossiers selon le support ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Limiter les scripts logon au format texte .TXT sans aucun serveur centralisé pour stocker Documents et Bureau',
            'Script (.BAT/.CMD/.VBS/.ps1) pour lecteurs/imprimantes et redirection Documents, Bureau, Images, AppData',
            'Supprimer tous les scripts d’ouverture de session pour imposer le filtrage de sécurité sur les profils locaux'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Gérer les mises à jour Windows et scripts au démarrage → Computer Configuration.', expected: 'paramètre ordinateur' }],
    tests: [
      { label: 'Ordre L-S-D-O', stdin: 'cas:1', expected: '3 4 2 1' },
      { label: 'Computer vs User Configuration', stdin: 'cas:2', expected: '1=1 2=2 3=1 4=2' },
      { label: 'Conflits, exceptions et WMI', stdin: 'cas:3', expected: '2' },
      { label: 'Logon script et Folder Redirection', stdin: 'cas:4', expected: '2' }
    ],
    solution: gridSolution(['3 4 2 1', '1=1 2=2 3=1 4=2', '2', '2']),
    takeaway: 'Une GPO liée suit L-S-D-O (la dernière gagne sauf No Override / Block Inheritance / Enforced), cible par sécurité ou WMI, et s’articule avec les Logon Scripts (.BAT/.CMD/.VBS/.ps1) et Folder Redirection (Documents, Bureau, Images, AppData).'
  }),

  /* ---------- 6. Autonome : environnements, scripts logon et audit AD ---------- */
  entry({
    id: 'ws3-c2-e9',
    position: 6,
    title: 'Orchestrer profils itinérants, Folder Redirection, Logon Scripts et audit AD',
    language: 'analyse',
    contract: {
      level: 'autonome',
      notions: ['concept.environnements-audit-ad'],
      format: 'Grille d’appariement et choix fermés (Event Viewer NON VÉRIFIÉ)',
      context: 'Vous finalisez l’environnement des postes clients et mettez en place l’audit de conformité demandé au TP4 (p. 16–20).',
      given: 'Cas 1 : quatre mécanismes d’environnement et d’audit (p. 16–18).\nCas 2 : avantages de la Folder Redirection face au Roaming Profile seul (p. 17).\nCas 3 : événements audités par Active Directory dans Security Log (p. 18, NON VÉRIFIÉ).',
      expected: 'Cas 1 : associez chaque mécanisme à sa description. Cas 2 et Cas 3 : choisissez les réponses conformes au support.',
      example: 'Exemple voisin (non évalué) : mapper un lecteur réseau ou nettoyer un dossier temp automatise la tâche dès l’ouverture de session (p. 16, NON VÉRIFIÉ).',
      success: 'Quatre appariements justes au cas 1 et deux sélections exactes aux cas 2 et 3.',
      hints: [
        'Relisez les sections 12, 13 et 14 (p. 16–18) : extensions de scripts, inconvénient du roaming profile, 4 dossiers redirigés et nom exact du journal.',
        'En page 17, listez les trois bénéfices explicites de Folder Redirection.',
        'En page 18, repérez les quatre catégories d’actions tracées par l’audit AD.'
      ]
    },
    starter: grid('ws3-c2-e9', 'Environnements utilisateurs et audit AD', [
      {
        label: 'Associer mécanismes d’environnement et audit AD (p. 16–18)',
        data: ['Reliez chaque description de gauche au mécanisme exact à droite.'],
        widget: 'assoc ' + JSON.stringify({
          left: [
            'Profil qui suit l’utilisateur sur chaque poste mais peut créer des lenteurs',
            'Redirige Documents, Bureau, Images et AppData vers un serveur centralisé',
            'Exécute un fichier .BAT, .CMD, .VBS ou .ps1 à l’ouverture de session',
            'Journal de Event Viewer où vérifier création et suppression de comptes AD'
          ],
          right: [
            'Folder Redirection',
            'Security Log',
            'Roaming Profile',
            'Logon Scripts'
          ]
        })
      },
      {
        label: 'Bénéfices de Folder Redirection face au Roaming Profile (p. 17)',
        data: ['Quels trois avantages explicites le § 13 associe-t-il à Folder Redirection ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Chiffrement matériel automatique, suppression des serveurs de fichiers et suppression des GPO',
            'Accès centralisé aux fichiers, compatibilité avec les sauvegardes et réduction de taille du profil roaming',
            'Exécution exclusive de scripts .BAT sans passer par un serveur centralisé'
          ]
        })
      },
      {
        label: 'Événements audités dans Active Directory (p. 18, NON VÉRIFIÉ)',
        data: ['Quels événements Active Directory peut-il tracer dans Event Viewer → Security Log ?'],
        widget: 'select ' + JSON.stringify({
          value: 'index',
          placeholder: 'Choisir…',
          options: [
            'Uniquement les pannes matérielles de disque dur local, les erreurs RAM et l’état des cartes réseau physiques',
            'Création/suppression d’utilisateurs, modification de groupe, connexions et accès aux fichiers sensibles',
            'Uniquement l’historique de navigation web externe des postes clients hors du contrôleur de domaine'
          ]
        })
      }
    ]),
    examples: [{ stdin: 'Tracer une connexion échouée ou un accès à un fichier sensible → audit Active Directory (NON VÉRIFIÉ).', expected: 'audit AD' }],
    tests: [
      { label: 'Mécanismes environnement et Security Log', stdin: 'cas:1', expected: '1=3 2=1 3=4 4=2' },
      { label: 'Avantages Folder Redirection', stdin: 'cas:2', expected: '2' },
      { label: 'Audit AD Security Log', stdin: 'cas:3', expected: '2' }
    ],
    solution: gridSolution(['1=3 2=1 3=4 4=2', '2', '2']),
    takeaway: 'Logon Scripts (.BAT, .CMD, .VBS, .ps1 — NON VÉRIFIÉS), Roaming Profile, Folder Redirection (Documents, Bureau, Images, AppData) et audit AD via Event Viewer → Security Log (NON VÉRIFIÉ) complètent la gestion centralisée.'
  })
];

module.exports = exercises;

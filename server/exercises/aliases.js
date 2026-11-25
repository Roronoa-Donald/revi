'use strict';

/**
 * Exercices RETIRÉS du catalogue et report de progression (décision du propriétaire, pilote Vague 1).
 *
 * Pourquoi : la progression est stockée par (utilisateur, identifiant d'exercice). Réécrire un exercice en gardant son identifiant
 * ferait croire à un élève qu'il a réussi un autre énoncé. Les exercices réécrits reçoivent donc de NOUVEAUX identifiants ; les
 * anciens sont retirés du catalogue et listés ici. Leurs lignes en base ne sont JAMAIS supprimées ni modifiées.
 *
 * Règles de lecture (pures, sans écriture) :
 *  - un identifiant retiré avec `carriesProgress: true` et `replacedBy` : sa progression est reportée sur le remplaçant, car la
 *    TÂCHE est la même (preuve exécutable : `sameTaskCases`, rejoués contre la solution du remplaçant par les tests) ;
 *  - un identifiant retiré sans report : sa progression est conservée en base mais ne compte nulle part (ni exercices résolus, ni
 *    essais, ni moyenne), dans aucun cours ;
 *  - jamais reporté : `last_code` (l'ancien code est écrit dans l'ancienne notation et se rapporte à l'ancien énoncé).
 *
 * Aucun identifiant retiré ne peut recevoir de nouvelle progression : toute écriture est validée contre le catalogue
 * (routes/progress.js, routes/exercises.js), et un identifiant retiré n'y figure plus.
 */

const RETIRED_EXERCISES = Object.freeze({
  'algo-c1-e1': Object.freeze({
    course: 'b1-algo',
    title: 'Le rectangle de la cantine',
    retiredOn: '2026-11-21',
    replacedBy: 'algo-c1-e10',
    carriesProgress: true,
    reason: 'Même tâche (aire puis périmètre d’un rectangle, deux entiers en entrée) reformulée dans la notation du cours.',
    // Jeu de l'ancien exercice (exemple + tests cachés), rejoué contre la solution du remplaçant : même entrée, même sortie.
    sameTaskCases: Object.freeze([
      Object.freeze({ stdin: '5\n3', expected: '15\n16' }),
      Object.freeze({ stdin: '4\n4', expected: '16\n16' }),
      Object.freeze({ stdin: '10\n2', expected: '20\n24' }),
      Object.freeze({ stdin: '1\n7', expected: '7\n16' })
    ])
  }),
  'algo-c1-e2': Object.freeze({
    course: 'b1-algo',
    title: 'Repas et commandes (avec remise en pourcentage)',
    retiredOn: '2026-11-21',
    replacedBy: null,
    carriesProgress: false,
    returnsIn: 'Vague 2, Ch.2 de b1-algo (division entière DIV)',
    reason: 'Tâche différente de l’exercice qui la remplace dans le Ch.1 (frais fixes, sans remise) : aucun report.'
  }),
  'algo-c1-e3': Object.freeze({
    course: 'b1-algo',
    title: 'Découper une durée (heures, minutes, secondes)',
    retiredOn: '2026-11-21',
    replacedBy: null,
    carriesProgress: false,
    returnsIn: 'Vague 2, Ch.2 de b1-algo (DIV et MOD)',
    reason: 'Division entière non enseignée au Ch.1 ; l’exercice qui prend ce rang (permutation) est une tâche différente : aucun report.'
  }),
  // Anciens ateliers b3-linux non sourcés (noyau /proc, systemd, LVM/RAID, Cgroups v2, PBR, sysctl/auditd) :
  // retirés lors de la reconstruction Vague 2 (option b) depuis Gestion des utilisateurs - L3.pptx (14 diapos).
  'lx3-c1-e1': Object.freeze({ course: 'b3-linux', title: 'Parseur /proc/[pid]/stat (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c1-e2': Object.freeze({ course: 'b3-linux', title: 'Analyseur /proc/[pid]/maps W^X (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c1-e3': Object.freeze({ course: 'b3-linux', title: 'Décodeur strace (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c2-e1': Object.freeze({ course: 'b3-linux', title: 'Validateur d’unité Systemd (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c2-e2': Object.freeze({ course: 'b3-linux', title: 'Résolveur de dépendances Systemd (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c2-e3': Object.freeze({ course: 'b3-linux', title: 'Parseur Journald (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c3-e1': Object.freeze({ course: 'b3-linux', title: 'Calculateur LVM PE (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c3-e2': Object.freeze({ course: 'b3-linux', title: 'Simulateur RAID mdadm (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c3-e3': Object.freeze({ course: 'b3-linux', title: 'Analyseur d’inodes (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c4-e1': Object.freeze({ course: 'b3-linux', title: 'Auditeur de namespaces Linux (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c4-e2': Object.freeze({ course: 'b3-linux', title: 'Contrôleur Cgroups v2 (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c4-e3': Object.freeze({ course: 'b3-linux', title: 'Détecteur OOM Killer (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c5-e1': Object.freeze({ course: 'b3-linux', title: 'Validateur veth / Linux Bridge (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c5-e2': Object.freeze({ course: 'b3-linux', title: 'Moteur Policy-Based Routing (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c5-e3': Object.freeze({ course: 'b3-linux', title: 'Simulateur NSSwitch (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c6-e1': Object.freeze({ course: 'b3-linux', title: 'Auditeur /etc/sysctl.conf (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c6-e2': Object.freeze({ course: 'b3-linux', title: 'Évaluateur de chaîne PAM (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  'lx3-c6-e3': Object.freeze({ course: 'b3-linux', title: 'Parseur journaux auditd (non sourcé)', retiredOn: '2026-11-23', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien chapitre non sourcé archivé dans server/content/b3-linux/archive-non-sources/ : aucun report.' }),
  // 18 ateliers Bash historiques de b1-linux (scripting Bash non couvert par les supports cours B1 IT/LINUX/Chap.1..5 et TP2) :
  // archivés le 2026-11-24 dans server/content/b1-linux/archive-non-sources/ateliers-bash-historiques.js, sans report.
  'lx-c1-e1': Object.freeze({ course: 'b1-linux', title: 'Chemins absolus ou relatifs (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c1-e2': Object.freeze({ course: 'b1-linux', title: 'Fonctions d’une arborescence (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c1-e3': Object.freeze({ course: 'b1-linux', title: 'Arborescence artificielle (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c2-e1': Object.freeze({ course: 'b1-linux', title: 'Lire une ligne ls -l (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c2-e2': Object.freeze({ course: 'b1-linux', title: 'Compter les permissions (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c2-e3': Object.freeze({ course: 'b1-linux', title: 'Liens symboliques simulés (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c3-e1': Object.freeze({ course: 'b1-linux', title: 'find -name simulé (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c3-e2': Object.freeze({ course: 'b1-linux', title: 'find par taille (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c3-e3': Object.freeze({ course: 'b1-linux', title: 'Squelette de /etc/passwd (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c4-e1': Object.freeze({ course: 'b1-linux', title: 'chmod octal → symbolique (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c4-e2': Object.freeze({ course: 'b1-linux', title: 'chmod symbolique simple (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c4-e3': Object.freeze({ course: 'b1-linux', title: 'Droits et accès : qui peut quoi (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c5-e1': Object.freeze({ course: 'b1-linux', title: 'useradd et /etc/passwd simulés (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c5-e2': Object.freeze({ course: 'b1-linux', title: 'groupadd et appartenance (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c5-e3': Object.freeze({ course: 'b1-linux', title: 'Audit des comptes (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c6-e1': Object.freeze({ course: 'b1-linux', title: 'Le shebang et la syntaxe (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c6-e2': Object.freeze({ course: 'b1-linux', title: 'Compteurs dans une boucle de surveillance (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  'lx-c6-e3': Object.freeze({ course: 'b1-linux', title: 'Rapport de parc (atelier Bash historique)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (scripting Bash non couvert par les supports B1 Linux)', reason: 'Atelier Bash historique non sourcé archivé dans server/content/b1-linux/archive-non-sources/ : aucun report.' }),
  // 18 anciens exercices b3-veille non sourcés (AFNOR XP Z74-501, OSINT/Dorks, TF-IDF, TRL, Gartner, Tech Radar, Kanban) :
  // archivés le 2026-11-24 dans server/content/b3-veille/archive-non-sources/exercices/, sans report.
  'vt3-c1-e1': Object.freeze({ course: 'b3-veille', title: 'Les brèves du lundi de la fromagerie du Val (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c1-e2': Object.freeze({ course: 'b3-veille', title: 'Le score de maturité des dispositifs de veille (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c1-e3': Object.freeze({ course: 'b3-veille', title: 'Le retour sur investissement des cellules de veille (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c2-e1': Object.freeze({ course: 'b3-veille', title: 'La requête booléenne du veilleur AgriSense (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c2-e2': Object.freeze({ course: 'b3-veille', title: 'La fiabilité des sources CRAAP (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c2-e3': Object.freeze({ course: 'b3-veille', title: 'Le signal faible du bureau Bois & Habitat (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c3-e1': Object.freeze({ course: 'b3-veille', title: 'Le flux RSS XML de TransAéro (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c3-e2': Object.freeze({ course: 'b3-veille', title: 'Le dédoublonnage Jaccard/UTM (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c3-e3': Object.freeze({ course: 'b3-veille', title: 'Le plan de collecte Leaky Bucket (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c4-e1': Object.freeze({ course: 'b3-veille', title: 'L’index de recherche NLP (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c4-e2': Object.freeze({ course: 'b3-veille', title: 'Le classement de brevets par TF-IDF (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c4-e3': Object.freeze({ course: 'b3-veille', title: 'Le filtre bayésien anti-bruit (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c5-e1': Object.freeze({ course: 'b3-veille', title: 'La feuille de route TRL (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c5-e2': Object.freeze({ course: 'b3-veille', title: 'Le cycle du hype Gartner (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c5-e3': Object.freeze({ course: 'b3-veille', title: 'La lecture PESTEL (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c6-e1': Object.freeze({ course: 'b3-veille', title: 'Le digest hebdomadaire (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c6-e2': Object.freeze({ course: 'b3-veille', title: 'Le radar technologique ThoughtWorks (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  'vt3-c6-e3': Object.freeze({ course: 'b3-veille', title: 'Le tableau Kanban de la cellule de veille (non sourcé)', retiredOn: '2026-11-24', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-veille non sourcé archivé dans server/content/b3-veille/archive-non-sources/ : aucun report.' }),
  // 18 anciens exercices b3-windows-server non sourcés (HAL/Ring, FSMO/gMSA/EventIDs, GPC/GPT/WQL, ReFS/Storage Spaces, VMBus/Replica, WinRM/wbadmin/WSFC/Quorum) :
  // archivés le 2026-11-25 dans server/content/b3-windows-server/archive-non-sources/exercices/, sans report.
  'ws3-c1-e1': Object.freeze({ course: 'b3-windows-server', title: 'L’étendue DHCP du nouveau siège de Verdier SA (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c1-e2': Object.freeze({ course: 'b3-windows-server', title: 'La zone DNS du domaine verdier.local (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c1-e3': Object.freeze({ course: 'b3-windows-server', title: 'Le dimensionnement des licences de l’hôte HYP-01 (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c2-e1': Object.freeze({ course: 'b3-windows-server', title: 'Le partage Compta$ du groupe Marnier (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c2-e2': Object.freeze({ course: 'b3-windows-server', title: 'La panne du contrôleur DC-01 chez Marnier (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c2-e3': Object.freeze({ course: 'b3-windows-server', title: 'L’audit du journal de sécurité après l’alerte svc-backup (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c3-e1': Object.freeze({ course: 'b3-windows-server', title: 'L’ordre d’application des stratégies sur PC-COMPTA-12 (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c3-e2': Object.freeze({ course: 'b3-windows-server', title: 'La stratégie de mot de passe du domaine novaris.local (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c3-e3': Object.freeze({ course: 'b3-windows-server', title: 'Le blocage d’héritage de la filiale Sud chez Novaris (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c4-e1': Object.freeze({ course: 'b3-windows-server', title: 'Le partage Projets du cabinet Alpha Conseil (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c4-e2': Object.freeze({ course: 'b3-windows-server', title: 'Les droits sur le dossier Cadres de la direction (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c4-e3': Object.freeze({ course: 'b3-windows-server', title: 'Le choix du layout du pool de stockage de SRV-FICHIER (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c5-e1': Object.freeze({ course: 'b3-windows-server', title: 'Les commutateurs virtuels de l’hôte HYP-01 (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c5-e2': Object.freeze({ course: 'b3-windows-server', title: 'La mémoire dynamique des VM de l’hôte HYP-01 (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c5-e3': Object.freeze({ course: 'b3-windows-server', title: 'La chaîne de disques de la VM de formation (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c6-e1': Object.freeze({ course: 'b3-windows-server', title: 'Le script d’approvisionnement du nouvel arrivant (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c6-e2': Object.freeze({ course: 'b3-windows-server', title: 'Le quorum du cluster CLU-BDD pendant la maintenance (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' }),
  'ws3-c6-e3': Object.freeze({ course: 'b3-windows-server', title: 'Le plan de sauvegarde de SRV-FICHIER (non sourcé)', retiredOn: '2026-11-25', replacedBy: null, carriesProgress: false, returnsIn: 'Aucun (chapitres non sourcés archivés hors programme)', reason: 'Ancien exercice b3-windows-server non sourcé archivé dans server/content/b3-windows-server/archive-non-sources/ : aucun report.' })
});

function getRetired(exerciseId) {
  return Object.prototype.hasOwnProperty.call(RETIRED_EXERCISES, exerciseId) ? RETIRED_EXERCISES[exerciseId] : null;
}

/** Identifiants retirés dont la progression est reportée sur `exerciseId`. */
function carriedSources(exerciseId) {
  return Object.keys(RETIRED_EXERCISES).filter(id => {
    const entry = RETIRED_EXERCISES[id];
    return entry.carriesProgress === true && entry.replacedBy === exerciseId;
  });
}

function newerIso(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  return new Date(a).getTime() >= new Date(b).getTime() ? a : b;
}

/**
 * Fusionne des lignes d'anciennes tentatives dans la ligne du remplaçant (ou une ligne virtuelle si elle n'existe pas).
 * - solved, solution_revealed : OU logique ; best_passed, total_tests : maximum ;
 * - attempts_count : MAXIMUM (jamais la somme : la route de révélation réécrit un compteur absolu issu de l'état fusionné,
 *   une somme compterait deux fois les mêmes essais ; le maximum ne peut que sous-compter, jamais débloquer trop tôt) ;
 * - last_code : celui du remplaçant uniquement.
 */
function mergeCarried(targetRow, sourceRows, targetId) {
  const first = sourceRows[0];
  const base = targetRow || {
    user_id: first.user_id,
    exercise_id: targetId,
    attempts_count: 0,
    solved: false,
    best_passed: 0,
    total_tests: 0,
    last_code: null,
    solution_revealed: false,
    updated_at: first.updated_at || null
  };
  const merged = Object.assign({}, base);
  for (const source of sourceRows) {
    merged.solved = Boolean(merged.solved || source.solved);
    merged.solution_revealed = Boolean(merged.solution_revealed || source.solution_revealed);
    merged.best_passed = Math.max(Number(merged.best_passed || 0), Number(source.best_passed || 0));
    merged.total_tests = Math.max(Number(merged.total_tests || 0), Number(source.total_tests || 0));
    merged.attempts_count = Math.max(Number(merged.attempts_count || 0), Number(source.attempts_count || 0));
    merged.updated_at = newerIso(merged.updated_at, source.updated_at);
  }
  // Résolu par report : la meilleure note ne peut pas être inférieure au total (sinon moyenne incohérente, ex. 3/5 « résolu »).
  if (merged.solved && merged.best_passed < merged.total_tests) merged.best_passed = merged.total_tests;
  merged.carried_from = sourceRows.map(row => row.exercise_id);
  return merged;
}

/**
 * Applique les alias à une liste de lignes de tentatives d'UN utilisateur.
 * Retourne { rows, archived } : `rows` = lignes actives (retirés reportés ou écartés), `archived` = lignes retirées non reportées
 * ou reportées (conservées en base, jamais comptées deux fois).
 */
function foldAttemptRows(rows) {
  const active = [];
  const archived = [];
  for (const row of rows || []) {
    if (row && getRetired(row.exercise_id)) archived.push(row);
    else active.push(row);
  }
  const byTarget = new Map();
  for (const row of archived) {
    const entry = getRetired(row.exercise_id);
    if (!entry.carriesProgress || !entry.replacedBy) continue;
    if (!byTarget.has(entry.replacedBy)) byTarget.set(entry.replacedBy, []);
    byTarget.get(entry.replacedBy).push(row);
  }
  for (const [targetId, sources] of byTarget) {
    const index = active.findIndex(row => row && row.exercise_id === targetId);
    if (index >= 0) active[index] = mergeCarried(active[index], sources, targetId);
    else active.push(mergeCarried(null, sources, targetId));
  }
  return { rows: active, archived };
}

module.exports = { RETIRED_EXERCISES, getRetired, carriedSources, mergeCarried, foldAttemptRows };

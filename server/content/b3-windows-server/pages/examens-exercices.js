/**
 * Pages « examens » (examens blancs corrigés) et « exercices » (catalogue des 18 grilles d’analyse)
 * du cours « Windows Server B3 ».
 * Alignées strictement sur Support de cours Module 1 .pdf (16 p.), Module 2.pdf (20 p.) et Module 3.pdf (15 p.).
 */
'use strict';

const { ic, crumb, box } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Examens Blancs ======================== */

function examens(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Examens blancs' }
  ]);

  const body = [
    crumbs,
    '  <h1>Épreuves d’examen blanc — ' + course.brand + '</h1>',
    '  <p class="lead">Deux épreuves écrites corrigées et barémées, strictement conformes aux Modules 1, 2 et 3 (Caleb AGOUTOCO-POKO, L3-IT). Commandes et procédures Windows : <strong>NON VÉRIFIÉES</strong> sur hôte réel.</p>',
    '',
    '  <h2>Examen blanc 1 : Introduction Windows Server, AD DS, Groupes et Permissions (Modules 1 &amp; 2)</h2>',
    box('standard', 'Épreuve écrite 1 — Durée : 1 h 30 • Notée sur 20 points', [
      '<p><strong>Mise en situation :</strong> Une PME de 120 salariés migre d’un parc de postes isolés vers une infrastructure centralisée sous Windows Server avec annuaire Active Directory et dossiers partagés.</p>',
      '<h4>Partie 1 : Éditions, installation et réseau initial (5 points — Module 1, p. 5–10, 14–15)</h4>',
      '<ol>',
      '  <li>Justifiez pourquoi Windows 10/11 ne peut pas jouer le rôle de contrôleur de domaine, puis comparez les éditions Standard, Datacenter et Essentials. (2,5 pts)</li>',
      '  <li>Distinguez Desktop Experience et Server Core, puis indiquez la règle d’adressage IP d’un serveur et ses quatre champs IPv4 obligatoires. (2,5 pts)</li>',
      '</ol>',
      '<h4>Partie 2 : Couches système, commandes et sécurité de base (5 points — Module 1, p. 6–8, 11–13)</h4>',
      '<ol>',
      '  <li>Citez de haut en bas les quatre couches d’un système Windows et la console de gestion des services (p. 6–7). (2,5 pts)</li>',
      '  <li>Donnez le rôle exact des commandes <code>nslookup nom</code>, <code>netstat -ano</code>, <code>sfc /scannow</code> et <code>Install-WindowsFeature</code>, ainsi que deux des cinq journaux de <code>eventvwr.msc</code> (p. 8, 11, 13 — NON VÉRIFIÉES). (2,5 pts)</li>',
      '</ol>',
      '<h4>Partie 3 : Modèle AD DS, OU et règles d’attribution des droits (5 points — Module 2, p. 3–6, 8–12)</h4>',
      '<ol>',
      '  <li>Citez les quatre objets principaux d’Active Directory et énoncez la règle d’or RBAC sur les permissions utilisateur (p. 3–4). (2,5 pts)</li>',
      '  <li>Rappelez les trois règles importantes sur les OU (p. 6) et appliquez la chaîne AGDLP sur un dossier du service Comptabilité en nommant les deux portées de groupes utilisées (p. 8–11). (2,5 pts)</li>',
      '</ol>',
      '<h4>Partie 4 : ACL, NTFS et Partage (5 points — Module 2, p. 8, 13–14)</h4>',
      '<ol>',
      '  <li>Distinguez DACL et SACL dans les ACL (p. 8). (2 pts)</li>',
      '  <li>Calculez la permission effective réseau dans deux cas : (a) Partage = Full Control, NTFS = Read ; (b) Partage = Read, NTFS = Modify. Citez les six permissions NTFS standard (p. 13–14). (3 pts)</li>',
      '</ol>'
    ].join('\n')),
    '',
    box('solution', 'Corrigé type et barème de l’examen blanc 1', [
      '<h4>Corrigé Partie 1 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Client vs Server et éditions (2,5 pts) :</strong> Windows Client (10/11) peut rejoindre un domaine mais ne peut ni créer ni gérer un domaine AD DS (p. 5). Éditions (p. 9) : Essentials (≤ 25 utilisateurs), Standard (PME, 2 VM Hyper-V), Datacenter (grands datacenters, virtualisation illimitée, SDN, Storage Spaces Direct).</li>',
      '  <li><strong>Modes et IP statique (2,5 pts) :</strong> Desktop Experience inclut la GUI ; Server Core est sans GUI (administration PowerShell, p. 10). Un serveur ne doit jamais recevoir une IP dynamique DHCP : il faut fixer adresse IP, masque de sous-réseau, passerelle et DNS (p. 10).</li>',
      '</ul>',
      '<h4>Corrigé Partie 2 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Quatre couches (2,5 pts) :</strong> Interface utilisateur Shell (<code>explorer.exe</code>) → Services Windows (<code>services.msc</code>, ex. <code>wuauserv</code>, Print Spooler, ADDS, DNS, DHCP) → Noyau (Kernel) → Matériel (drivers) (p. 6–7).</li>',
      '  <li><strong>Commandes et journaux (2,5 pts — NON VÉRIFIÉES) :</strong> <code>nslookup nom</code> (résolution DNS), <code>netstat -ano</code> (connexions actives), <code>sfc /scannow</code> (réparation fichiers système), <code>Install-WindowsFeature</code> (ajout rôle/fonctionnalité). Journaux <code>eventvwr.msc</code> : parmi Application, Sécurité, Système, DNS Server, Directory Service (AD) (p. 8, 11, 13).</li>',
      '</ul>',
      '<h4>Corrigé Partie 3 (5 points)</h4>',
      '<ul>',
      '  <li><strong>Objets AD et RBAC (2,5 pts) :</strong> User, Group, Computer, OU (p. 3). Règle : ne jamais donner de permissions directement à un utilisateur, toujours utiliser des groupes (RBAC, p. 3–4).</li>',
      '  <li><strong>OU et AGDLP (2,5 pts) :</strong> Règles OU (p. 6) : ne pas toucher Built-in et Users ; ne pas créer d’OU pour les groupes (dossier logique) ; noms clairs, courts et normalisés. AGDLP : Accounts → Global Group (GG_Compta, même domaine) → Domain Local Group (DL_Acces_Dossier_Compta, sur le serveur ressource) → Permissions (p. 9–11).</li>',
      '</ul>',
      '<h4>Corrigé Partie 4 (5 points)</h4>',
      '<ul>',
      '  <li><strong>ACL (2 pts) :</strong> DACL = permissions (Read, Write, Modify…) ; SACL = audit (p. 8).</li>',
      '  <li><strong>Cumul NTFS + Partage (3 pts) :</strong> Règle : permission effective = la plus restrictive des deux → (a) Read ; (b) Read. Six droits NTFS standard : Full Control, Modify, Read &amp; Execute, List folder contents, Read, Write (p. 13–14).</li>',
      '</ul>'
    ].join('\n')),
    '',
    '  <h2>Examen blanc 2 : GPO, Environnements, Audit AD et Virtualisation Hyper-V (Modules 2 &amp; 3)</h2>',
    box('standard', 'Épreuve écrite 2 — Durée : 1 h 30 • Notée sur 20 points', [
      '<p><strong>Mise en situation :</strong> Vous administrez les stratégies GPO d’un parc client hétérogène et déployez un serveur de virtualisation Hyper-V pour isoler les environnements de production et de test.</p>',
      '<h4>Partie 1 : GPO, environnements utilisateurs et audit AD (7 points — Module 2, p. 6–7, 14–18)</h4>',
      '<ol>',
      '  <li>Énoncez l’ordre d’application L-S-D-O des GPO et les trois mécanismes d’exception possibles. Distinguez filtrage par sécurité et filtrage WMI (avec deux exemples WMI du support, p. 7, 15–16). (3 pts)</li>',
      '  <li>Comparez Roaming Profile et Folder Redirection (en citant les quatre dossiers redirigés), puis indiquez les quatre types de Logon Scripts et l’outil d’audit AD (p. 16–18 — NON VÉRIFIÉ). (4 pts)</li>',
      '</ol>',
      '<h4>Partie 2 : Prérequis Hyper-V, installation et réseaux virtuels (6 points — Module 3, p. 4–7, 11–13)</h4>',
      '<ol>',
      '  <li>Citez les prérequis matériels et BIOS/UEFI d’Hyper-V, la vérification TP avec <code>Systeminfo</code> et la commande PowerShell d’installation (p. 4–6, 11–12 — NON VÉRIFIÉE). (3 pts)</li>',
      '  <li>Différenciez External Switch, Internal Switch et Private Switch, puis donnez les deux chemins par défaut sur C: dans Hyper-V Manager (p. 6–7). (3 pts)</li>',
      '</ol>',
      '<h4>Partie 3 : VM, disques VHDX, checkpoints, migrations et sauvegarde (7 points — Module 3, p. 7–10, 14–15)</h4>',
      '<ol>',
      '  <li>Comparez Gen 1 vs Gen 2, puis expliquez les trois types de disques VHD/VHDX (Fixed, Dynamically expanding, Differencing) et l’effet de Dynamic Memory (p. 7–8). (3,5 pts)</li>',
      '  <li>Distinguez Live Migration (avec ses 3 prérequis), Storage Migration et Shared Nothing Migration ; précisez le contenu d’un Export et les 3 étapes de sauvegarde à chaud avec Windows Server Backup (p. 9–10 — NON VÉRIFIÉ). (3,5 pts)</li>',
      '</ol>'
    ].join('\n')),
    '',
    box('solution', 'Corrigé type et barème de l’examen blanc 2', [
      '<h4>Corrigé Partie 1 (7 points)</h4>',
      '<ul>',
      '  <li><strong>GPO L-S-D-O et filtrage (3 pts) :</strong> Ordre : 1. Local → 2. Site → 3. Domaine → 4. OU (la dernière appliquée gagne sauf <em>No Override</em>, <em>Block Inheritance</em>, <em>Enforced</em>). Filtrage par sécurité : attribution à un groupe (ex. GPO_Compta) ou utilisateurs spécifiques. Filtrage WMI : critères machine tels que Version OS = Windows 10, RAM &gt; 4 GB, ordinateur portable uniquement (p. 7, 15–16).</li>',
      '  <li><strong>Environnements et audit (4 pts — NON VÉRIFIÉ) :</strong> Roaming Profile suit l’utilisateur sur chaque poste (multi-sites mais lenteurs possibles). Folder Redirection redirige Documents, Bureau, Images et AppData vers un serveur centralisé (accès centralisé, compatibilité sauvegardes, réduit la taille du profil roaming). Logon Scripts : <code>.BAT</code>, <code>.CMD</code>, <code>.VBS</code>, PowerShell (<code>.ps1</code>). Audit AD : <em>Event Viewer → Security Log</em> (création/suppression utilisateurs, modification groupe, connexions, accès fichiers sensibles, p. 16–18).</li>',
      '</ul>',
      '<h4>Corrigé Partie 2 (6 points)</h4>',
      '<ul>',
      '  <li><strong>Prérequis et installation Hyper-V (3 pts — NON VÉRIFIÉ) :</strong> Matériel : Intel VT-x ou AMD-V, SLAT, 4 Go RAM min, disque. BIOS/UEFI : Intel VT-x/AMD-V, Virtualization, Hardware-assisted virtualization, DEP. TP Ex. 1 : <code>Systeminfo</code> (<em>Virtualization Enabled in Firmware</em>, <em>Hyper-V Requirements: Yes</em>). PowerShell : <code>Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart</code> (p. 4–6, 11–12).</li>',
      '  <li><strong>Switchs et chemins (3 pts) :</strong> External = connecté au réseau physique (Internet) ; Internal = VM ↔ HOST uniquement ; Private = VM ↔ VM uniquement. Chemins C: : fichiers VM dans <code>C:\\ProgramData\\Microsoft\\Windows\\Hyper-V</code> ; disques VHDX dans <code>C:\\Users\\Public\\Documents\\Hyper-V</code> (souvent déplacés vers <code>DATA (D:)</code>, p. 6–7).</li>',
      '</ul>',
      '<h4>Corrigé Partie 3 (7 points)</h4>',
      '<ul>',
      '  <li><strong>VM, VHDX et RAM (3,5 pts) :</strong> Gen 1 = BIOS (vieux OS) ; Gen 2 = UEFI (Windows 8+ / Server 2012+). Disques : Fixed (alloue tout dès la création, plus rapide), Dynamically expanding (s’agrandit selon l’usage, économise l’espace), Differencing (snapshot modifié, parent + enfant). Dynamic Memory : augmente ou réduit la RAM de la VM selon la charge (p. 7–8).</li>',
      '  <li><strong>Migrations, export et sauvegarde (3,5 pts — NON VÉRIFIÉ) :</strong> Live Migration (VM en fonctionnement ; prérequis : même domaine, Failover Clustering, stockage partagé SAN/iSCSI/SMB) ; Storage Migration (déplace les disques) ; Shared Nothing Migration (entre deux serveurs sans stockage partagé). Export : VHDX, fichiers de configuration, snapshots. Windows Server Backup (à chaud) : 1. Installer Windows Server Backup → 2. Définir un plan (Volume, Dossier dédié Hyper-V, VHDX) → 3. Programmer la tâche (ex. tous les jours 23h) (p. 9–10).</li>',
      '</ul>'
    ].join('\n')),
    '',
    chnav({ href: 'formules.html', label: 'Consulter le mémento technique' }, { href: 'exercices.html', label: 'Voir le catalogue des 18 exercices' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/examens.html': {
      title: 'Examens blancs — ' + course.brand,
      description: 'Deux épreuves écrites corrigées de Windows Server B3 alignées sur les Modules 1, 2 et 3.',
      active: 'examens',
      body
    }
  };
}

/* ======================== Catalogue des exercices ======================== */

function exercices(course, chapterList) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Catalogue des exercices' }
  ]);

  const list = [];
  for (const ch of chapterList) {
    for (const ex of (ch.exercises || [])) {
      const lvl = ex.level || 'guidé';
      const badgeClass = lvl === 'guidé' ? 'n1' : lvl === 'semi-guidé' ? 'n2' : 'n3';
      const badgeLabel = lvl === 'guidé' ? 'Guidé' : lvl === 'semi-guidé' ? 'Semi-guidé' : 'Autonome';
      list.push({
        id: ex.id,
        ch: ch.n,
        title: ex.title || ex.id,
        badgeClass,
        badgeLabel,
        desc: ex.context || (ex.contract && ex.contract.context) || ex.takeaway || ''
      });
    }
  }

  const cardsHtml = list.map(ex => [
    '    <article class="card card--exercise">',
    '      <div class="card__head">',
    '        <span class="badge badge--' + ex.badgeClass + '">' + ex.badgeLabel + '</span>',
    '        <span class="card__num">Chapitre ' + ex.ch + ' • ' + ex.id + '</span>',
    '      </div>',
    '      <h3 class="card__title"><a href="chapitre' + ex.ch + '.html#' + ex.id + '">' + ex.title + '</a></h3>',
    '      <p class="card__desc">' + ex.desc + '</p>',
    '      <div class="card__foot">',
    '        <span class="card__time">' + ic('layers') + ' Format : grille d’analyse</span>',
    '        <a class="btn btn--sm" href="chapitre' + ex.ch + '.html#' + ex.id + '">Résoudre dans le chapitre ' + ic('arrow-right') + '</a>',
    '      </div>',
    '    </article>'
  ].join('\n')).join('\n');

  const body = [
    crumbs,
    '  <h1>Catalogue des ' + list.length + ' grilles d’analyse — ' + course.brand + '</h1>',
    '  <p class="lead">' + list.length + ' exercices progressifs (guidé, semi-guidé, autonome) au format grille d’analyse, répartis sur les ' + chapterList.length + ' chapitres sourcés du cours et corrigés automatiquement (commandes/configurations NON VÉRIFIÉES hors serveur Windows réel).</p>',
    '',
    '  <div class="grid grid--2">' + cardsHtml + '</div>',
    '',
    chnav({ href: 'examens.html', label: 'Revenir aux examens blancs' }, { href: 'chapitre1.html', label: 'Démarrer le chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/exercices.html': {
      title: 'Catalogue des exercices — ' + course.brand,
      description: 'Répertoire des ' + list.length + ' grilles d’analyse progressives du cours Windows Server B3.',
      active: 'exercices',
      body
    }
  };
}

module.exports = { examens, exercices };

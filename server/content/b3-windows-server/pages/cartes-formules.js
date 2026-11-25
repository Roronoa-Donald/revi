/**
 * Pages « cartes » (flashcards) et « formules » (mémento technique) du cours « Windows Server B3 ».
 * Alignées strictement sur Support de cours Module 1 .pdf (16 p.), Module 2.pdf (20 p.) et Module 3.pdf (15 p.).
 */
'use strict';

const { crumb, cards } = require('../../../../scripts/course-kit');
const { chnav, disclaimer } = require('./helpers');

/* ======================== Cartes Flashcards ======================== */

function cartes(course, chapterList) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Cartes de révision' }
  ]);

  const totalCards = chapterList.reduce((n, ch) => n + (ch.flashcards ? ch.flashcards.length : 0), 0);
  const modules = chapterList.map(ch => ({
    title: 'Chapitre ' + ch.n + ' — ' + ch.short,
    items: ch.flashcards || []
  }));

  const body = [
    crumbs,
    '  <h1>Cartes de révision — Windows Server B3</h1>',
    '  <p class="lead">' + totalCards + ' fiches de mémorisation active couvrant les trois modules du cours (Module 1, Module 2, Module 3). Toutes les commandes et procédures Windows citées sont NON VÉRIFIÉES sans hôte Windows réel.</p>',
    '',
    cards(modules),
    '',
    chnav({ href: '../sommaire.html', label: 'Sommaire général' }, { href: 'formules.html', label: 'Consulter le mémento technique' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/cartes.html': {
      title: 'Cartes de révision — ' + course.brand,
      description: 'Flashcards de révision du cours Windows Server B3 sur les ' + chapterList.length + ' chapitres sourcés.',
      active: 'cartes',
      body
    }
  };
}

/* ======================== Mémento technique ======================== */

function formules(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Mémento technique' }
  ]);

  const body = [
    crumbs,
    '  <h1>Mémento technique — Windows Server B3</h1>',
    '  <p class="lead">Synthèse fidèle aux supports Module 1 (16 p.), Module 2 (20 p.) et Module 3 (15 p.) de Caleb AGOUTOCO-POKO. Commandes et procédures Windows : <strong>NON VÉRIFIÉES</strong> sur hôte réel.</p>',
    '',
    '  <h2>1. Module 1 — Éditions, architecture et commandes essentielles (p. 6–13)</h2>',
    '  <table class="table">',
    '    <thead><tr><th>Thème</th><th>Repères exacts du support</th></tr></thead>',
    '    <tbody>',
    '      <tr><td><strong>Éditions &amp; licences (p. 9)</strong></td><td>Standard (PME, 2 VM Hyper-V) · Datacenter (grands datacenters, virtualisation illimitée, SDN, Storage Spaces Direct) · Essentials (≤ 25 utilisateurs). Licences : CAL et par cœur (cores).</td></tr>',
    '      <tr><td><strong>Prérequis &amp; Modes (p. 10)</strong></td><td>RAM min 4 Go (reco 16+ Go), CPU 64 bits multi-cœur, SSD, NIC Gbit. Modes : Desktop Experience (GUI) vs Server Core (PowerShell sans GUI). IP statique obligatoire (IP, masque, passerelle, DNS).</td></tr>',
    '      <tr><td><strong>4 couches (p. 6–7)</strong></td><td>Shell (<code>explorer.exe</code>) → Services (<code>services.msc</code> : ADDS, DHCP, DNS, <code>wuauserv</code>, Print Spooler) → Noyau (Kernel) → Matériel (drivers).</td></tr>',
    '      <tr><td><strong>Commandes (p. 8, 11 — NON VÉRIFIÉES)</strong></td><td>Réseau : <code>ipconfig /all</code>, <code>ping</code>, <code>nslookup</code>, <code>tracert</code>, <code>netstat -ano</code> · Système : <code>sfc /scannow</code>, <code>chkdsk</code>, <code>tasklist</code>, <code>shutdown /r</code> · AD/Rôles PS : <code>Get-ADUser</code>, <code>New-ADUser</code>, <code>Get-ADGroup</code>, <code>Add-ADGroupMember</code>, <code>Install-WindowsFeature</code>.</td></tr>',
    '      <tr><td><strong>Sécurité (p. 11–13)</strong></td><td>Rôles vs fonctionnalités (.NET, DHCP Tools, Telnet Client, BitLocker, Defender) · NTFS + Partage · UAC · 5 journaux <code>eventvwr.msc</code> : Application, Sécurité, Système, DNS Server, Directory Service (AD).</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>2. Module 2 — AD DS, Groupes AGDLP, Permissions et GPO (p. 3–18)</h2>',
    '  <table class="table">',
    '    <thead><tr><th>Thème</th><th>Repères exacts du support</th></tr></thead>',
    '    <tbody>',
    '      <tr><td><strong>Objets AD &amp; RBAC (p. 3–5, 8)</strong></td><td>User, Group, Computer, OU sur Domain Controllers (réplication auto, Kerberos défaut / NTLM legacy). Jamais de permission directe à un utilisateur : utiliser des groupes (RBAC). Suppression dans ADUC irréversible.</td></tr>',
    '      <tr><td><strong>OU &amp; Délégation (p. 5–6, 18)</strong></td><td>Ne pas toucher Built-in et Users ; pas d’OU pour les groupes (dossier logique) ; noms courts et normalisés. Délégation ciblée via <em>Delegate Control Wizard</em> (NON VÉRIFIÉ).</td></tr>',
    '      <tr><td><strong>Groupes &amp; AGDLP / AGUDLP (p. 8–12)</strong></td><td>GG (même domaine, fonction) · DL (ressources, permissions) · UG (forêt multi-domaines, Global Catalog, ne pas abuser). Security (99 %) vs Distribution (Exchange). Chaînes : <code>A → GG → DL → P</code> et <code>A → GG → UG → DL → P</code>.</td></tr>',
    '      <tr><td><strong>ACL &amp; NTFS + Partage (p. 8, 13–14)</strong></td><td>DACL = permissions (Full Control, Modify, Read &amp; Execute, List folder contents, Read, Write) · SACL = audit · Permission effective réseau = la plus restrictive entre Partage et NTFS.</td></tr>',
    '      <tr><td><strong>GPO, Environnements &amp; Audit (p. 7, 14–18)</strong></td><td>GPMC : Computer vs User Configuration ; ordre <strong>L-S-D-O</strong> (Local → Site → Domaine → OU, la dernière gagne sauf <em>No Override</em>, <em>Block Inheritance</em>, <em>Enforced</em>) ; filtrage sécurité et WMI. Logon Scripts (.BAT, .CMD, .VBS, .ps1), Roaming Profile, Folder Redirection (Documents, Bureau, Images, AppData) et Event Viewer → Security Log (NON VÉRIFIÉ).</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>3. Module 3 — Virtualisation avec Hyper-V (p. 3–15)</h2>',
    '  <div class="grid grid-2">',
    '    <div class="card">',
    '      <h4>Prérequis, Switchs et VM (p. 4–8, 11–14)</h4>',
    '      <p><strong>Hyperviseur type 1 :</strong> Intel VT-x/AMD-V, SLAT, 4 Go RAM min, DEP dans BIOS/UEFI ; test TP <code>Systeminfo</code> ; install PowerShell <code>Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart</code> (NON VÉRIFIÉ).</p>',
    '      <p><strong>Switchs :</strong> External (physique/Internet), Internal (VM ↔ HOST), Private (VM ↔ VM). Chemins C: : <code>ProgramData\\Microsoft\\Windows\\Hyper-V</code> (VM) et <code>Users\\Public\\Documents\\Hyper-V</code> (VHDX), souvent déplacés vers <code>DATA (D:)</code>.</p>',
    '      <p><strong>VM &amp; Disques :</strong> Gen 1 (BIOS) vs Gen 2 (UEFI, Win 8+/Server 2012+) · Fixed, Dynamically expanding, Differencing · Dynamic Memory.</p>',
    '    </div>',
    '    <div class="card">',
    '      <h4>Checkpoints, Export, Migrations &amp; Backup (p. 9–10, 15)</h4>',
    '      <p><strong>Checkpoints :</strong> OS, RAM, Disque, Configuration. <strong>Export :</strong> VHDX, fichiers de configuration, snapshots (réimport TP : <em>Register</em>).</p>',
    '      <p><strong>Migrations :</strong> Live Migration (même domaine + Failover Clustering + stockage partagé SAN/iSCSI/SMB) · Storage Migration (disques) · Shared Nothing Migration (sans stockage partagé).</p>',
    '      <p><strong>Sauvegarde à chaud :</strong> Windows Server Backup (Volume, Dossier dédié Hyper-V, VHDX ; tâche planifiée 23h) — NON VÉRIFIÉE.</p>',
    '    </div>',
    '  </div>',
    '',
    chnav({ href: 'cartes.html', label: 'Revenir aux cartes de révision' }, { href: 'examens.html', label: 'Consulter les examens blancs' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/formules.html': {
      title: 'Mémento technique — ' + course.brand,
      description: 'Mémento de référence du cours Windows Server B3 couvrant les Modules 1, 2 et 3.',
      active: 'formules',
      body
    }
  };
}

module.exports = { cartes, formules };

/**
 * Contenu du cours « Windows Server B3 » (dossier `b3-windows-server/`).
 *
 * Support unique : COURS_B3/SEMESTRE I/Windows_server/
 *   - Support de cours Module 1 .pdf (16 p.)
 *   - Support de cours Module 2.pdf (20 p.)
 *   - Support de cours Module 3.pdf (15 p.)
 * Enseignant : AGOUTOCO-POKO Caleb Benaja (L3-IT, 2025/2026).
 *
 * Les 6 anciens chapitres non sourcés ont été archivés dans server/content/b3-windows-server/archive-non-sources/.
 * Les pages HTML sont générées par `scripts/generate-courses.js` (ne jamais éditer à la main dans b3-windows-server/).
 */
'use strict';

const chapitres = require('./b3-windows-server/chapitres-1-3');
const pages = require('./b3-windows-server/pages');

const course = {
  id: 'b3-windows-server',
  slug: 'b3-windows-server',
  brand: 'Windows Server B3',
  brandIcon: 'cpu',

  // Indigo Corporate sobre conforme WCAG AA/AAA (10.9:1 / 16.5:1 sur blanc)
  accent: '#3730a3',
  accentDeep: '#1e1b4b',
  accentSoft: '#eef2ff',
  accentBorder: '#c7d2fe',

  storeKey: 'b3winserver:progress',

  title: 'Windows Server B3 — Administration Windows, Active Directory (AD DS / AGDLP / GPO) et Virtualisation Hyper-V',
  description:
    'Cours de Bachelor 3 intégralement aligné sur les trois modules de Caleb AGOUTOCO-POKO (L3-IT, 2025/2026) : ' +
    'Module 1 — rôles d’administrateur système, Windows Client vs Windows Server, architecture en 4 couches, commandes réseau/système/AD PowerShell, éditions Standard/Datacenter/Essentials, Desktop Experience vs Server Core, IP statique, rôles vs fonctionnalités, UAC et journaux eventvwr.msc ; ' +
    'Module 2 — identités AD DS, objets AD, ADUC, Unités Organisationnelles et délégation, groupes GG/DL/UG et modèles AGDLP/AGUDLP, DACL/SACL, permissions NTFS et partage, GPO L-S-D-O, Logon Scripts, Roaming Profile, Folder Redirection et audit Security Log ; ' +
    'Module 3 — types de virtualisation, prérequis et installation d’Hyper-V, commutateurs virtuels External/Internal/Private, Gen 1/Gen 2, disques VHD/VHDX, Dynamic Memory, checkpoints, export/import, migrations et sauvegarde à chaud Windows Server Backup (commandes et procédures Windows NON VÉRIFIÉES hors hôte Windows réel).',
  lead:
    'Maîtrisez l’administration Windows Server en trois chapitres sourcés sur les trois modules de cours (51 pages PDF) : ' +
    'bases d’administration et architecture serveur, gestion centralisée des identités (AD DS, AGDLP, NTFS, GPO) et virtualisation avec Hyper-V (commandes NON VÉRIFIÉES sans serveur Windows réel).',

  sources: 'Supports enseignants « Support de cours Module 1 .pdf » (16 p.), « Module 2.pdf » (20 p.) et « Module 3.pdf » (15 p.) — AGOUTOCO-POKO Caleb Benaja, L3-IT, 2025/2026',

  chapters: chapitres.map(chapitre => ({ n: chapitre.n, title: chapitre.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;

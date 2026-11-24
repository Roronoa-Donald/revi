/**
 * Contenu du cours « Linux B3 — Gestion des utilisateurs et des groupes » (dossier `b3-linux/`).
 *
 * Support unique : COURS_B3/SEMESTRE I/Linux/Gestion des utilisateurs - L3.pptx (14 diapositives).
 * Les 6 anciens chapitres non sourcés ont été archivés dans server/content/b3-linux/archive-non-sources/.
 * Les pages HTML sont générées par `scripts/generate-courses.js` (ne jamais éditer à la main dans b3-linux/).
 */
'use strict';

const chapitres = require('./b3-linux/chapitres-1-3');
const pages = require('./b3-linux/pages');

const course = {
  id: 'b3-linux',
  slug: 'b3-linux',
  brand: 'Linux B3 — Utilisateurs & Groupes',
  brandIcon: 'terminal',

  // Amber sobre conforme WCAG AA/AAA (5.02:1 / 8.5:1 sur blanc)
  accent: '#b45309',
  accentDeep: '#78350f',
  accentSoft: '#fffbeb',
  accentBorder: '#fde68a',

  storeKey: 'b3linux:progress',

  title: 'Linux B3 — Gestion des utilisateurs, groupes, permissions, PAM et délégation sudo',
  description:
    'Cours de Bachelor 3 basé sur le support Gestion des utilisateurs - L3.pptx (14 diapositives) : ' +
    'isolation des tâches, traçabilité par UID (/var/log/auth.log, journalctl), sécurité par défaut (www-data), ' +
    'création et modification de comptes (useradd, usermod), groupes primaires et secondaires (groupadd, groupdel, id, groups), ' +
    'structure de /etc/passwd et /etc/shadow, permissions rwx (chmod 750, chown, chgrp, setgid g+s), ' +
    'politiques de mots de passe (chage, passwd -l/-e, PAM pam_pwquality.so), délégation sudo / visudo et audit (getent passwd, awk, Defaults logfile).',
  lead:
    'Maîtrisez la gestion des utilisateurs et des groupes sous Linux en trois chapitres alignés sur les 14 diapositives du support de cours : ' +
    'comptes et fichiers système, permissions et politique de mots de passe (chage, PAM), délégation sudo / visudo et audit en production.',

  sources: 'Support enseignant « Gestion des utilisateurs - L3.pptx » (COURS_B3/SEMESTRE I/Linux/, 14 diapositives)',

  chapters: chapitres.map(chapitre => ({ n: chapitre.n, title: chapitre.title })),

  render(kit) {
    return pages.render(kit, course, chapitres);
  }
};

module.exports = course;

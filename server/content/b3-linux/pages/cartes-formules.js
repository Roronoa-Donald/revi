/**
 * Pages « cartes » (flashcards) et « formules » (mémento) du cours « Linux B3 — Gestion des utilisateurs et des groupes ».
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

  const totalCards = chapterList.reduce((acc, ch) => acc + (Array.isArray(ch.flashcards) ? ch.flashcards.length : 0), 0);

  const modules = chapterList.map(ch => ({
    title: 'Chapitre ' + ch.n + ' — ' + ch.short,
    items: ch.flashcards || []
  }));

  const body = [
    crumbs,
    '  <h1>Cartes de Révision — ' + course.brand + '</h1>',
    '  <p class="lead">' + totalCards + ' fiches synthétiques couvrant les 14 diapositives du support : comptes et groupes, fichiers système, permissions et politique de mots de passe (chage, PAM), délégation sudo / visudo et audit.</p>',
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
      description: 'Flashcards de révision du cours Linux B3 : ' + totalCards + ' fiches alignées sur les ' + chapterList.length + ' chapitres.',
      active: 'cartes',
      body
    }
  };
}

/* ======================== Formules & Mémento ======================== */

function formules(course) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Mémento des commandes' }
  ]);

  const body = [
    crumbs,
    '  <h1>Mémento Technique — Gestion des utilisateurs et des groupes (14 diapos)</h1>',
    '  <p class="lead">Synthèse des commandes, fichiers système et règles de sécurité issus du support <em>Gestion des utilisateurs - L3.pptx</em>.</p>',
    '',
    '  <h2>1. Comptes et groupes (Diapos 4 à 8)</h2>',
    '  <table class="table">',
    '    <thead>',
    '      <tr><th>Commande</th><th>Rôle</th><th>Point de vigilance</th></tr>',
    '    </thead>',
    '    <tbody>',
    '      <tr><td><code>sudo useradd -m -s /bin/bash -c "Nom" login</code></td><td>Crée le compte, son dossier <code>/home/login</code>, son shell et son commentaire.</td><td>Met à jour <code>/etc/passwd</code>, <code>/etc/shadow</code> et <code>/etc/group</code> (UID ≥ 1000).</td></tr>',
    '      <tr><td><code>sudo usermod -aG groupe login</code></td><td>Ajoute un groupe secondaire au compte.</td><td>Toujours conserver <code>-a</code> pour ne pas effacer les autres groupes secondaires.</td></tr>',
    '      <tr><td><code>sudo usermod -e AAAA-MM-JJ login</code></td><td>Fixe la date d’expiration du compte.</td><td>Inscrite dans le 8e champ de <code>/etc/shadow</code>.</td></tr>',
    '      <tr><td><code>sudo groupadd -g 1500 webdev</code></td><td>Crée un groupe avec un GID personnalisé.</td><td>Le GID doit être libre dans <code>/etc/group</code>.</td></tr>',
    '      <tr><td><code>sudo groupdel webdev</code></td><td>Supprime un groupe.</td><td>Échoue si un utilisateur en dépend encore comme groupe primaire.</td></tr>',
    '      <tr><td><code>id login</code> / <code>groups login</code></td><td>Affiche UID, GID primaire et groupes / liste uniquement les groupes.</td><td>Commandes en lecture seule.</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>2. Fichiers système clés (Diapos 9 et 10)</h2>',
    '  <table class="table">',
    '    <thead>',
    '      <tr><th>Fichier</th><th>Structure</th><th>Rôle et accès</th></tr>',
    '    </thead>',
    '    <tbody>',
    '      <tr><td><code>/etc/passwd</code></td><td>7 champs séparés par <code>:</code> — <code>login:x:UID:GID:commentaire:home:shell</code></td><td>Lisible par tous ; ne jamais éditer à la main (Diapo 14).</td></tr>',
    '      <tr><td><code>/etc/shadow</code></td><td>9 champs séparés par <code>:</code> — empreinte/verrou (<code>!</code>), dernier changement, min/max, expiration</td><td>Accès restreint à <code>root</code> ; le <code>x</code> de <code>/etc/passwd</code> y renvoie.</td></tr>',
    '      <tr><td><code>/etc/group</code></td><td>4 champs séparés par <code>:</code> — <code>nom:x:GID:membres_secondaires</code></td><td>Déclare les groupes et leurs membres secondaires.</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>3. Permissions, propriété et politique de mots de passe (Diapos 11 et 12)</h2>',
    '  <table class="table">',
    '    <thead>',
    '      <tr><th>Commande / Directive</th><th>Effet</th><th>Diapositive</th></tr>',
    '    </thead>',
    '    <tbody>',
    '      <tr><td><code>chmod 750 fichier</code></td><td>Applique <code>rwxr-x---</code> (<code>u=7</code>, <code>g=5</code>, <code>o=0</code>).</td><td>Diapo 11</td></tr>',
    '      <tr><td><code>chown alice:webdev script.sh</code> / <code>chgrp dev dossier/</code></td><td>Change propriétaire + groupe / change le groupe seul.</td><td>Diapo 11</td></tr>',
    '      <tr><td><code>chmod g+s /srv/web</code></td><td>Active le bit <code>setgid</code> : les nouveaux fichiers héritent du groupe du dossier.</td><td>Diapo 11</td></tr>',
    '      <tr><td><code>sudo chage -M 90 alice</code></td><td>Fait expirer le mot de passe au bout de 90 jours.</td><td>Diapo 12</td></tr>',
    '      <tr><td><code>sudo passwd -l alice</code> / <code>sudo passwd -e alice</code></td><td>Verrouille le compte (<code>!</code>) / force le changement au prochain login.</td><td>Diapo 12</td></tr>',
    '      <tr><td><code>password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1</code></td><td>Impose ≥ 12 car., ≥ 1 chiffre, ≥ 1 majuscule et ≥ 1 minuscule via PAM.</td><td>Diapo 12</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    '  <h2>4. Délégation sudo, audit et erreurs interdites (Diapos 13 et 14)</h2>',
    '  <table class="table">',
    '    <thead>',
    '      <tr><th>Règle ou commande</th><th>Signification</th><th>Statut</th></tr>',
    '    </thead>',
    '    <tbody>',
    '      <tr><td><code>visudo</code></td><td>Édite <code>/etc/sudoers</code> avec vérification de syntaxe avant enregistrement.</td><td>Obligatoire (Diapo 13)</td></tr>',
    '      <tr><td><code>alice ALL=(root) /usr/bin/systemctl status nginx</code></td><td>Autorise uniquement cette commande exacte sous <code>root</code>.</td><td>Moindre privilège (Diapo 13)</td></tr>',
    '      <tr><td><code>%admin ALL=(ALL:ALL) ALL</code></td><td>Accorde tous les droits <code>sudo</code> aux membres du groupe <code>admin</code>.</td><td>Délégation de groupe (Diapo 13)</td></tr>',
    '      <tr><td><code>backup ALL=(ALL) NOPASSWD: /usr/bin/rsync</code></td><td>Exemption de mot de passe ciblée sur une seule commande.</td><td>À limiter ! (Diapo 13)</td></tr>',
    '      <tr><td><code>Defaults logfile="/var/log/sudo.log"</code></td><td>Journalise tous les accès <code>sudo</code> dans un fichier dédié.</td><td>À faire (Diapo 14)</td></tr>',
    '      <tr><td><code>getent passwd</code> et <code>awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd</code></td><td>Audite la base des comptes et liste les logins humains (UID ≥ 1000).</td><td>À faire (Diapo 14)</td></tr>',
    '      <tr><td><code>chmod 777</code>, édition manuelle de <code>/etc/passwd</code>, comptes <code>test</code> / <code>admin123</code></td><td>Brise l’isolation, risque de corruption, surface d’attaque facile.</td><td>À ne jamais faire (Diapo 14)</td></tr>',
    '    </tbody>',
    '  </table>',
    '',
    chnav({ href: 'cartes.html', label: 'Revenir aux cartes de révision' }, { href: 'examens.html', label: 'Passer aux épreuves d’examen' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/formules.html': {
      title: 'Mémento technique — ' + course.brand,
      description: 'Mémento des commandes de gestion des utilisateurs, groupes, permissions, PAM et sudo (Linux B3).',
      active: 'formules',
      body
    }
  };
}

module.exports = { cartes, formules };

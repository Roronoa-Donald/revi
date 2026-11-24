/**
 * Pages « examens » et « exercices » du cours « Linux B3 — Gestion des utilisateurs et des groupes ».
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
    '  <h1>Examens Blancs &amp; Épreuves Corrigées — ' + course.brand + '</h1>',
    '  <p class="lead">Deux épreuves complètes avec corrigé et barème détaillé, strictement alignées sur les 14 diapositives du support <em>Gestion des utilisateurs - L3.pptx</em>.</p>',
    '',
    '  <h2>Épreuve 1 : Contrôle Continu (CC) — Durée 1 h 00 (Barème sur 20 points)</h2>',
    box('standard', 'Sujet du Contrôle Continu — Comptes, groupes, fichiers système et permissions', [
      '<h4>Partie 1 : Principes et fichiers système (7 points — Diapos 2, 3, 6, 9, 10)</h4>',
      '<ol>',
      '  <li>Expliquez les trois objectifs de la gestion des utilisateurs sous Linux : isolation des tâches, traçabilité (citez les journaux) et sécurité par défaut (illustrez avec Apache et <code>www-data</code>). (3 pts)</li>',
      '  <li>Décomposez la ligne <code>/etc/passwd</code> suivante : <code>alice:x:1000:1000:Alice Dubois:/home/alice:/bin/bash</code>. Pourquoi le mot de passe n’est-il pas stocké dans ce fichier, et que signifie un <code>!</code> en tête du 2e champ de <code>/etc/shadow</code> ? (4 pts)</li>',
      '</ol>',
      '<h4>Partie 2 : Administration des comptes et groupes (7 points — Diapos 4, 5, 7, 8)</h4>',
      '<ol>',
      '  <li>Écrivez la suite de commandes permettant de créer le groupe <code>webdev</code> avec le GID <code>1500</code>, créer le compte <code>alice</code> avec dossier personnel, shell <code>/bin/bash</code> et commentaire <code>"Alice Dubois"</code>, l’ajouter au groupe secondaire <code>webdev</code> sans supprimer ses autres groupes, puis programmer l’expiration du compte au <code>2026-12-31</code>. (4 pts)</li>',
      '  <li>Distinguez groupe primaire et groupes secondaires. Dans quel cas <code>sudo groupdel webdev</code> échoue-t-il ? Quelle différence existe-t-il entre <code>id alice</code> et <code>groups alice</code> ? (3 pts)</li>',
      '</ol>',
      '<h4>Partie 3 : Permissions et partage de répertoire (6 points — Diapos 11 et 14)</h4>',
      '<ol>',
      '  <li>Traduisez <code>chmod 750 script.sh</code> en notation <code>rwx</code> pour chaque classe (<code>u</code>, <code>g</code>, <code>o</code>). Expliquez pourquoi <code>chmod 777</code> est proscrit. (3 pts)</li>',
      '  <li>Donnez les commandes pour attribuer <code>script.sh</code> à <code>alice:webdev</code>, passer le groupe de <code>/srv/web</code> à <code>webdev</code> et activer le bit <code>setgid</code> sur <code>/srv/web</code>. Quel effet a ce bit sur les nouveaux fichiers créés ? (3 pts)</li>',
      '</ol>'
    ].join('\n')),
    '',
    box('solution', 'Corrigé type &amp; Barème détaillé du Contrôle Continu', [
      '<h4>Corrigé Partie 1 (7 points)</h4>',
      '<ul>',
      '  <li><strong>Trois objectifs (3 pts) :</strong> Isolation des tâches (chaque compte possède son environnement, ses fichiers et ses processus, évitant la propagation d’une erreur ou compromission) ; traçabilité (toute action est liée à un UID et enregistrée dans <code>/var/log/auth.log</code> et <code>journalctl</code>) ; sécurité par défaut (un service web comme Apache tourne sous le compte dédié <code>www-data</code>, empêchant un attaquant d’obtenir <code>root</code>).</li>',
      '  <li><strong>/etc/passwd et /etc/shadow (4 pts) :</strong> Les 7 champs sont : login (<code>alice</code>), renvoi vers shadow (<code>x</code>), UID (<code>1000</code>), GID primaire (<code>1000</code>), commentaire (<code>Alice Dubois</code>), répertoire personnel (<code>/home/alice</code>), shell (<code>/bin/bash</code>). <code>/etc/passwd</code> est lisible par tous : les empreintes de mots de passe sont isolées dans <code>/etc/shadow</code> (9 champs, réservé à <code>root</code>). Un <code>!</code> au début du 2e champ de <code>/etc/shadow</code> verrouille le mot de passe du compte.</li>',
      '</ul>',
      '<h4>Corrigé Partie 2 (7 points)</h4>',
      '<ul>',
      '  <li><strong>Commandes d’administration (4 pts) :</strong><br>' +
      '    <code>sudo groupadd -g 1500 webdev</code><br>' +
      '    <code>sudo useradd -m -s /bin/bash -c "Alice Dubois" alice</code><br>' +
      '    <code>sudo usermod -aG webdev alice</code> (option <code>-a</code> indispensable pour ne pas écraser les autres groupes)<br>' +
      '    <code>sudo usermod -e 2026-12-31 alice</code>.</li>',
      '  <li><strong>Groupes, groupdel, id et groups (3 pts) :</strong> Chaque compte a un seul groupe primaire (dans <code>/etc/passwd</code>) et plusieurs groupes secondaires possibles (partage de ressources). <code>groupdel</code> échoue tant qu’au moins un utilisateur en dépend comme groupe primaire. <code>id alice</code> affiche UID, GID primaire et groupes secondaires (numéros et noms) ; <code>groups alice</code> liste uniquement les noms des groupes.</li>',
      '</ul>',
      '<h4>Corrigé Partie 3 (6 points)</h4>',
      '<ul>',
      '  <li><strong>chmod 750 et danger 777 (3 pts) :</strong> <code>750</code> correspond à <code>rwxr-x---</code> (propriétaire <code>rwx</code>, groupe <code>r-x</code>, autres aucun droit). <code>chmod 777</code> accorde lecture, écriture et exécution à tous les comptes du système, ouvrant la porte à toute compromission.</li>',
      '  <li><strong>Propriété et setgid (3 pts) :</strong> <code>sudo chown alice:webdev script.sh</code> ; <code>sudo chgrp webdev /srv/web</code> ; <code>sudo chmod g+s /srv/web</code>. Le bit <code>setgid</code> fait hériter automatiquement du groupe du répertoire (<code>webdev</code>) tout nouveau fichier créé dans <code>/srv/web</code>.</li>',
      '</ul>'
    ].join('\n')),
    '',
    '  <h2>Épreuve 2 : Examen Terminal (ET) — Durée 1 h 30 (Barème sur 20 points)</h2>',
    box('standard', 'Sujet de l’Examen Terminal — Politiques de mots de passe, PAM, sudo / visudo et audit', [
      '<h4>Partie 1 : Politiques de mots de passe et PAM (7 points — Diapo 12)</h4>',
      '<ol>',
      '  <li>Donnez le rôle exact de chacune des commandes suivantes et indiquez quel champ de <code>/etc/shadow</code> elles modifient : <code>sudo chage -M 90 alice</code>, <code>sudo passwd -l alice</code>, <code>sudo passwd -e alice</code>. (3 pts)</li>',
      '  <li>Analysez la règle PAM suivante : <code>password requisite pam_pwquality.so minlen=12 dcredit=-1 ucredit=-1 lcredit=-1</code>. Évaluez si les mots de passe fictifs <code>Admin2026!</code>, <code>serveurlinux2026</code> et <code>ServeurLinux2026</code> sont acceptés ou rejetés en justifiant chaque cas. (4 pts)</li>',
      '</ol>',
      '<h4>Partie 2 : Délégation fine avec sudo et visudo (7 points — Diapo 13)</h4>',
      '<ol>',
      '  <li>Pourquoi faut-il toujours passer par <code>visudo</code> pour modifier <code>/etc/sudoers</code> ? (2 pts)</li>',
      '  <li>Expliquez chacune des trois règles suivantes :<br>' +
      '      a) <code>alice ALL=(root) /usr/bin/systemctl status nginx</code><br>' +
      '      b) <code>%admin ALL=(ALL:ALL) ALL</code><br>' +
      '      c) <code>backup ALL=(ALL) NOPASSWD: /usr/bin/rsync</code> — pourquoi faut-il limiter <code>NOPASSWD:</code> ? (5 pts)</li>',
      '</ol>',
      '<h4>Partie 3 : Audit et durcissement avant mise en production (6 points — Diapo 14)</h4>',
      '<ol>',
      '  <li>Donnez la directive <code>visudo</code> qui active la journalisation des accès <code>sudo</code> dans <code>/var/log/sudo.log</code>, ainsi que les deux commandes d’audit des comptes recommandées (avec <code>getent</code> et avec <code>awk</code>). (3 pts)</li>',
      '  <li>Citez les trois erreurs critiques « à ne jamais faire » listées à la Diapo 14 et indiquez la mesure corrective pour chacune. (3 pts)</li>',
      '</ol>'
    ].join('\n')),
    '',
    box('solution', 'Corrigé type &amp; Barème détaillé de l’Examen Terminal', [
      '<h4>Corrigé Partie 1 (7 points)</h4>',
      '<ul>',
      '  <li><strong>chage et passwd (3 pts) :</strong> <code>chage -M 90 alice</code> fixe la durée maximale du mot de passe à 90 jours (5e champ de <code>/etc/shadow</code>) ; <code>passwd -l alice</code> verrouille le compte en préfixant le 2e champ par <code>!</code> ; <code>passwd -e alice</code> met le 3e champ (dernier changement) à <code>0</code> pour forcer le renouvellement au prochain login.</li>',
      '  <li><strong>PAM pam_pwquality.so (4 pts) :</strong> La règle impose au moins 12 caractères (<code>minlen=12</code>), au moins 1 chiffre (<code>dcredit=-1</code>), au moins 1 majuscule (<code>ucredit=-1</code>) et au moins 1 minuscule (<code>lcredit=-1</code>).<br>' +
      '    - <code>Admin2026!</code> : rejeté (10 caractères &lt; 12).<br>' +
      '    - <code>serveurlinux2026</code> : rejeté (aucune majuscule).<br>' +
      '    - <code>ServeurLinux2026</code> : accepté (16 caractères, majuscules, minuscules et chiffres).</li>',
      '</ul>',
      '<h4>Corrigé Partie 2 (7 points)</h4>',
      '<ul>',
      '  <li><strong>visudo (2 pts) :</strong> <code>visudo</code> verrouille le fichier et vérifie la syntaxe avant sauvegarde, empêchant une faute de frappe de casser <code>sudo</code> et de bloquer l’administration.</li>',
      '  <li><strong>Trois règles sudoers (5 pts) :</strong><br>' +
      '    a) <code>alice</code> peut exécuter, depuis n’importe quel hôte (<code>ALL</code>), avec les privilèges <code>root</code>, uniquement la commande exacte <code>/usr/bin/systemctl status nginx</code> (pas d’autre sous-commande).<br>' +
      '    b) Le groupe <code>%admin</code> peut exécuter toutes les commandes sur tout hôte en tant que tout utilisateur et tout groupe (<code>ALL:ALL</code>).<br>' +
      '    c) <code>backup</code> peut exécuter <code>/usr/bin/rsync</code> sans mot de passe ; <code>NOPASSWD:</code> est à limiter car un compte ou une session compromise exécuterait la commande privilégiée sans réauthentification.</li>',
      '</ul>',
      '<h4>Corrigé Partie 3 (6 points)</h4>',
      '<ul>',
      '  <li><strong>Journalisation et audit (3 pts) :</strong> <code>Defaults logfile="/var/log/sudo.log"</code> dans <code>visudo</code> ; audit via <code>getent passwd</code> et <code>awk -F: \'$3 >= 1000 {print $1}\' /etc/passwd</code>.</li>',
      '  <li><strong>Trois erreurs critiques (3 pts) :</strong> 1) <code>chmod 777</code> → remplacer par des groupes dédiés et un mode restrictif (ex. <code>750</code>) ; 2) éditer <code>/etc/passwd</code> à la main → utiliser exclusivement <code>useradd</code>, <code>usermod</code>, <code>getent passwd</code> ; 3) laisser des comptes de test (<code>test</code>, <code>admin123</code>) en production → verrouiller (<code>sudo passwd -l</code>) ou supprimer avant ouverture.</li>',
      '</ul>'
    ].join('\n')),
    '',
    chnav({ href: 'formules.html', label: 'Consulter le mémento technique' }, { href: 'exercices.html', label: 'Accéder aux exercices pratiques' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/examens.html': {
      title: 'Examens blancs — ' + course.brand,
      description: 'Examens blancs corrigés du cours Linux B3 — Gestion des utilisateurs et des groupes.',
      active: 'examens',
      body
    }
  };
}

/* ======================== Catalogue des Exercices ======================== */

function exercices(course, chapterList) {
  const crumbs = crumb(course, [
    { label: 'Accueil', href: '../index.html' },
    { label: 'Sommaire', href: '../sommaire.html' },
    { label: 'Catalogue des exercices' }
  ]);

  const catalogue = [...require('../../../exercises/b3-linux')].sort((a, b) => {
    if (a.chapter !== b.chapter) return a.chapter - b.chapter;
    const na = parseInt(a.id.split('-e')[1], 10) || 0;
    const nb = parseInt(b.id.split('-e')[1], 10) || 0;
    return na - nb;
  });
  const byId = new Map();
  for (const ch of chapterList) {
    for (const c of (ch.exercises || [])) byId.set(c.id, c);
  }
  const list = catalogue.map(ex => {
    const contract = byId.get(ex.id) || ex.contract;
    const level = contract && contract.level ? contract.level : 'guidé';
    const badgeClass = level === 'autonome' ? 'n3' : level === 'semi-guidé' ? 'n2' : 'n1';
    return {
      id: ex.id,
      ch: ex.chapter,
      title: ex.title,
      levelLabel: level.charAt(0).toUpperCase() + level.slice(1),
      badgeClass,
      lang: ex.language === 'shell-sim' ? 'Terminal simulé' : 'Analyse guidée',
      desc: (contract && contract.context) || ex.goal || ''
    };
  });

  const cardsHtml = list.map(ex => [
    '    <article class="card card--exercise">',
    '      <div class="card__head">',
    '        <span class="badge badge--' + ex.badgeClass + '">' + ex.levelLabel + '</span>',
    '        <span class="card__num">Chapitre ' + ex.ch + ' • ' + ex.id + '</span>',
    '      </div>',
    '      <h3 class="card__title"><a href="chapitre' + ex.ch + '.html#' + ex.id + '">' + ex.title + '</a></h3>',
    '      <p class="card__desc">' + ex.desc + '</p>',
    '      <div class="card__foot">',
    '        <span class="card__time">' + ic('terminal') + ' Format : ' + ex.lang + '</span>',
    '        <a class="btn btn--sm" href="chapitre' + ex.ch + '.html#' + ex.id + '">Résoudre dans le chapitre ' + ic('arrow-right') + '</a>',
    '      </div>',
    '    </article>'
  ].join('\n')).join('\n');

  const body = [
    crumbs,
    '  <h1>Catalogue des ' + list.length + ' Exercices — ' + course.brand + '</h1>',
    '  <p class="lead">' + list.length + ' exercices progressifs (terminal simulé en mémoire et grilles d’analyse) directement alignés sur les 14 diapositives du support.</p>',
    '',
    '  <div class="grid grid--2">' + cardsHtml + '</div>',
    '',
    chnav({ href: 'examens.html', label: 'Revenir aux épreuves d’examen' }, { href: 'chapitre1.html', label: 'Démarrer le chapitre 1' }),
    '',
    disclaimer()
  ].join('\n\n');

  return {
    'chapitres/exercices.html': {
      title: 'Catalogue des exercices — ' + course.brand,
      description: 'Répertoire des ' + list.length + ' exercices du cours Linux B3 — Gestion des utilisateurs et des groupes.',
      active: 'exercices',
      body
    }
  };
}

module.exports = { examens, exercices };

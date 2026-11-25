/**
 * Utilitaires de rendu partagés pour les pages transverses du cours « Windows Server B3 ».
 */
'use strict';

const { ic } = require('../../../../scripts/course-kit');

function chnav(prev, next) {
  const parts = ['  <div class="chnav">'];
  if (prev) {
    parts.push('    <a class="btn" href="' + prev.href + '">' + ic('arrow-left') + ' ' + prev.label + '</a>');
  }
  if (next) {
    parts.push('    <a class="btn btn--primary" href="' + next.href + '">' + ic('arrow-right') + ' ' + next.label + '</a>');
  }
  parts.push('  </div>');
  return parts.join('\n');
}

function disclaimer(extra) {
  const base = 'Cours aligné sur les supports Module 1 (16 p.), Module 2 (20 p.) et Module 3 (15 p.) de Caleb AGOUTOCO-POKO (L3-IT, 2025/2026) — les commandes et configurations Windows/PowerShell sont NON VÉRIFIÉES sans hôte Windows Server réel.';
  return '  <p class="disclaimer">' + (extra ? base + ' ' + extra : base) + '</p>';
}

module.exports = { chnav, disclaimer };

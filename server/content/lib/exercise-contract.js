'use strict';

/**
 * Aides communes aux exercices au contrat pédagogique A.5 (pilote Vague 1).
 * Utilisé par server/content/<cours>/chapitre1-exercices.js (b1-linux, b1-algo).
 * Vit sous server/ : le catalogue d'exercices est chargé par la fonction serverless, qui n'embarque pas scripts/.
 *
 *  - entry(spec)      : entrée de catalogue + `contract` (champs A.5) ; l'énoncé affiché est GÉNÉRÉ du contrat ;
 *  - grid(...)        : starter d'une grille « analyse » (un cas par test caché, directive @widget facultative) ;
 *  - gridSolution(...) : corrigé correspondant (réservé au serveur).
 */

const LEVEL_CLASS = { 'guidé': 'n1', 'semi-guidé': 'n2', autonome: 'n3' };

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Énoncé lisible seul : contexte, donnée, attendu, exemple, réussite (critère 10). */
function briefFrom(c) {
  return [
    ['Contexte', c.context], ['Donnée', c.given], ['Attendu', c.expected], ['Exemple', c.example], ['Réussite', c.success]
  ].map(([label, text]) => {
    // Champ multiligne (code à lire, table) : la première ligne reste dans le paragraphe, la suite va dans un bloc préformaté.
    const lines = String(text).split('\n');
    if (lines.length === 1) return '<p><strong>' + label + '.</strong> ' + escapeHtml(text) + '</p>';
    return '<p><strong>' + label + '.</strong> ' + escapeHtml(lines[0]) + '</p>\n<pre>' + escapeHtml(lines.slice(1).join('\n')) + '</pre>';
  }).join('\n');
}

function entry(spec, chapter) {
  const c = spec.contract;
  if (!LEVEL_CLASS[c.level]) throw new Error(spec.id + ' : niveau inconnu « ' + c.level + ' »');
  return {
    id: spec.id,
    chapter,
    ...(spec.idChapter ? { idChapter: spec.idChapter } : {}),
    // Rang d'affichage explicite dans le chapitre (facultatif) : les exercices qui en ont un passent avant les autres, qui
    // restent triés par identifiant (voir scripts/generate-code-labs.js).
    ...(spec.position ? { position: spec.position } : {}),
    level: LEVEL_CLASS[c.level],
    language: spec.language,
    title: spec.title,
    goal: c.expected,
    brief: briefFrom(c),
    starter: spec.starter,
    hints: c.hints,
    examples: spec.examples,
    tests: spec.tests,
    ...(spec.machine ? { machine: spec.machine } : {}),
    ...(spec.stateOnly ? { stateOnly: true } : {}),
    solution: spec.solution,
    takeaway: spec.takeaway,
    contract: Object.assign({ id: spec.id, title: spec.title, takeaway: spec.takeaway }, c)
  };
}

/** Starter d'une grille « analyse » : un cas par test caché, avec ses données affichées. */
function grid(id, title, cases) {
  const out = ['# Grille de saisie (' + id + ') — ' + title, '# Complétez la réponse demandée sous chaque cas ci-dessous :', ''];
  cases.forEach((c, i) => {
    out.push('[Cas ' + (i + 1) + ' — ' + c.label + ']');
    (c.data || []).forEach((line) => out.push('# Données : ' + line));
    if (c.widget) out.push('# @widget:' + c.widget);
    out.push('A_COMPLETER', '');
  });
  return out.join('\n');
}

function gridSolution(answers) {
  return answers.map((a, i) => '[Cas ' + (i + 1) + ']\n' + a + '\n').join('\n');
}

module.exports = { LEVEL_CLASS, escapeHtml, briefFrom, entry, grid, gridSolution };

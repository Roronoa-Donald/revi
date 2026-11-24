'use strict';
/**
 * Gabarit de chapitre V2 (STEP2_PLAN/03_GABARIT_PEDAGOGIQUE.md, partie A) — W0.8.
 *
 * Opt-in : `scripts/course-kit.js` `chapter()` délègue ici uniquement si `ch.template === 2`.
 * Les chapitres existants (sans `template`) gardent exactement leur rendu.
 *
 * Exports :
 *   renderChapterV2(course, ch, opts?)            rendu HTML du corps de page, ordre A.3
 *   validateChapterContract(ch, opts)              contrôle automatique des critères A.2 (A)
 *   buildNotionMatrix(ch, opts)                    matrice Notion (A.4)
 *   renderNotionMatrix(matrix)                     tableau HTML accessible
 *   a6Checklist(courseId, chapterNumber)           checklist A.6 en Markdown
 *
 * Conventions de données (V2) :
 *   ch.n, ch.title, ch.before { prereqs: [{ ref, notion, text }], why }
 *   ch.objectives [{ text, covers: [ids exercice | "q<n>"] }]  (3 à 5)
 *   ch.blocks [{ title, notions, explanation, analogy, worked { title, steps: [{label, before, after}] },
 *               pitfall { symptom, correction, source }, mnemonic, practice: [ids exercice] }]
 *   ch.memo { items: [{ term, line, example }], pitfalls?: [string] }
 *   ch.questions [{ stem, opts[4], answer, exp, refutations: { "<index>": "texte" }, notions?: [ids] }]
 *     L'identifiant d'une question est « q<rang 1-based> » (q1…qN).
 *   exercices (opts.exercises) : { id, level, notions, format, context, given, expected, example, success, hints? }
 *   registre (opts.registry) : objet notions.json { notions: [{ id, kind, match, chapter }] }
 */
const { esc, richHtml, ic, bands } = require('./course-kit');
const { missingIds } = require('./lib/notions-registry');

const STYLESHEET = '/assets/css/chapter-template.css';
const LABS_MARKER = '<!-- labs-anchor -->';
const LETTERS = ['A', 'B', 'C', 'D'];
const LEVELS = ['guidé', 'semi-guidé', 'autonome'];
const PRACTICE_LEVELS = ['guidé', 'semi-guidé'];
const EVALUATION_LEVEL = 'autonome';
const EXERCISE_FIELDS = ['context', 'given', 'expected', 'example', 'success'];
const STATEMENT_FIELDS = ['context', 'expected'];
const BARE_LABEL_RE = /^\s*(Cas|Question)\s+\d+\s*[.:]?\s*$/i;
const STDIN_RE = /lisez\s+l['’]entrée\s+standard/i;
const PROGRAM_FORMAT_RE = /[ée]diteur|programme/i;
const A6_LINES = [
  '[ ] 1  Prérequis : chaque renvoi existe (citer 2 renvois vérifiés)',
  '[ ] 2  3 à 5 objectifs ; chacun relié à un exercice/QCM (tableau objectif→item)',
  '[ ] 3a Aucune notion utilisée avant son explication (rapport du linter joint)',
  '[ ] 3b Une analogie par notion non triviale ; aucune n\'induit une erreur (citer la plus fragile)',
  '[ ] 4  Un exemple résolu pas à pas par notion non triviale, dans le corps de leçon',
  '[ ] 5  Pièges réels, avec symptôme + correction ; source citée ou « hypothèse »',
  '[ ] 6  Mémos utiles (aucun sigle sans sens)',
  '[ ] 7  Carte mémo ≤ 1 page A4 (capture jointe)',
  '[ ] 8  Chaque distracteur réfuté ; aucun terme hors registre ; test de longueur OK',
  '[ ] 9  Matrice Notion : aucune ligne « Évaluée » sans « Expliquée » et « Pratiquée »',
  '[ ] 10 Chaque consigne lisible seule (relire 3 consignes SANS regarder le reste)',
  '[ ] V1 Linter « le cours dicte l\'exercice » = 0 violation (sortie jointe)',
  '[ ] V2 Chaque solution exécutée par le moteur/terminal simulé = réussite (sortie jointe)',
  '[ ] V3 Captures : page de cours, page d\'exercice, page de QCM (fichiers joints)'
];

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const qcmId = (index) => 'q' + (index + 1);
const listOf = (v) => (Array.isArray(v) ? v : []);

function indexById(list) {
  const map = new Map();
  listOf(list).forEach((x) => { if (x && typeof x.id === 'string') map.set(x.id, x); });
  return map;
}

function registryMap(registry) {
  return new Map(listOf(registry && registry.notions).map((n) => [n.id, n]));
}

/** Premier bloc (index et objet) qui déclare chaque notion. */
function firstBlockOf(blocks) {
  const first = new Map();
  blocks.forEach((b, i) => listOf(b.notions).forEach((n) => { if (!first.has(n)) first.set(n, { index: i, block: b }); }));
  return first;
}

/**
 * Matrice Notion (A.4). Notions du chapitre = notions de notions.json introduites à ce chapitre
 * + notions listées dans les blocs. Renvoie [{ id, introduite, expliquee, illustree, pratiquee, evaluee }].
 */
function buildNotionMatrix(ch, opts = {}) {
  const regById = registryMap(opts.registry);
  const exercises = listOf(opts.exercises);
  const chapterNumber = Number.isInteger(opts.chapterNumber) ? opts.chapterNumber : ch.n;
  const blocks = listOf(ch.blocks);
  const questions = listOf(ch.questions);
  const first = firstBlockOf(blocks);

  const ids = [];
  const add = (id) => { if (isText(id) && !ids.includes(id)) ids.push(id); };
  listOf(opts.registry && opts.registry.notions).forEach((nt) => { if (nt.chapter === chapterNumber) add(nt.id); });
  blocks.forEach((b) => listOf(b.notions).forEach(add));

  return ids.map((id) => {
    const hit = first.get(id);
    const block = hit ? hit.block : null;
    const nt = regById.get(id);
    return {
      id,
      introduite: Boolean(nt && nt.chapter === chapterNumber),
      expliquee: Boolean(block && isText(block.explanation)),
      illustree: Boolean(block && block.worked && listOf(block.worked.steps).length >= 2),
      pratiquee: exercises.some((ex) => PRACTICE_LEVELS.includes(ex.level) && listOf(ex.notions).includes(id)),
      evaluee: questions.some((q) => listOf(q.notions).includes(id))
        || exercises.some((ex) => ex.level === EVALUATION_LEVEL && listOf(ex.notions).includes(id))
    };
  });
}

/** Tableau de matrice accessible : caption, en-têtes scope, états en texte. */
function renderNotionMatrix(matrix) {
  const yn = (v) => (v ? '<td class="tpl-yes">oui</td>' : '<td class="tpl-no">non</td>');
  const rows = listOf(matrix).map((r) => '        <tr><th scope="row">' + esc(r.id) + '</th>' +
    yn(r.introduite) + yn(r.expliquee) + yn(r.illustree) + yn(r.pratiquee) + yn(r.evaluee) + '</tr>').join('\n');
  return [
    '<div class="tpl-matrix" role="region" tabindex="0" aria-label="Matrice Notion du chapitre">',
    '  <table class="tpl-matrix__table">',
    '    <caption>Matrice Notion du chapitre : état de chaque notion</caption>',
    '    <thead>',
    '      <tr><th scope="col">Notion</th><th scope="col">Introduite</th><th scope="col">Expliquée</th>' +
      '<th scope="col">Illustrée</th><th scope="col">Pratiquée</th><th scope="col">Évaluée</th></tr>',
    '    </thead>',
    '    <tbody>',
    rows,
    '    </tbody>',
    '  </table>',
    '</div>'
  ].join('\n');
}

/**
 * Contrôle automatique des critères A.2 marqués A.
 * @returns {{errors: Array<{criterion: string, message: string}>, matrix: Array}}
 */
function validateChapterContract(ch, opts = {}) {
  const registry = opts.registry || { notions: [] };
  const exercises = listOf(opts.exercises);
  const chapterNumber = Number.isInteger(opts.chapterNumber) ? opts.chapterNumber : ch.n;
  const errors = [];
  const fail = (criterion, message) => errors.push({ criterion, message });

  const regById = registryMap(registry);
  const regIds = new Set(regById.keys());
  const exById = indexById(exercises);
  const blocks = listOf(ch.blocks);
  const questions = listOf(ch.questions);
  const qIds = new Set(questions.map((_, i) => qcmId(i)));
  const first = firstBlockOf(blocks);

  // Critère 1 : prérequis existants dans le registre.
  if (!ch.before) fail('1', 'bloc « Avant de commencer » absent');
  const prereqs = listOf(ch.before && ch.before.prereqs);
  prereqs.forEach((p, i) => { if (!p || !isText(p.notion)) fail('1', 'prérequis ' + (i + 1) + ' sans notion'); });
  missingIds(registry, prereqs.map((p) => p && p.notion).filter(isText))
    .forEach((id) => fail('1', 'prérequis « ' + id + ' » absent de notions.json'));

  // Critère 2 : 3 à 5 objectifs, chacun relié à un exercice ou QCM existant.
  const objectives = listOf(ch.objectives);
  if (objectives.length < 3 || objectives.length > 5) fail('2', objectives.length + ' objectif(s) : 3 à 5 exigés');
  objectives.forEach((o, i) => {
    const label = 'objectif ' + (i + 1);
    if (!isText(o && o.text)) fail('2', label + ' sans texte');
    const covers = listOf(o && o.covers);
    if (covers.length === 0) fail('2', label + ' non relié à un exercice ou QCM');
    covers.forEach((id) => {
      if (!exById.has(id) && !qIds.has(id)) fail('2', label + ' relié à « ' + id + ' » inexistant');
    });
  });

  // Critère 3 : explication avant usage (ordre) et explication non vide.
  if (blocks.length === 0) fail('3', 'aucun bloc de notions');
  blocks.forEach((b, i) => {
    const label = 'bloc ' + (i + 1);
    if (listOf(b.notions).length > 0 && !isText(b.explanation)) fail('3', label + ' : explication vide');
    listOf(b.practice).forEach((exId) => {
      const ex = exById.get(exId);
      if (!ex) { fail('3', label + ' : exercice de pratique « ' + exId + ' » inconnu'); return; }
      listOf(ex.notions).forEach((n) => {
        const hit = first.get(n);
        if (hit && hit.index > i) fail('3', 'exercice « ' + exId + ' » (' + label + ') utilise « ' + n + ' » expliquée au bloc ' + (hit.index + 1));
      });
    });
  });
  for (const [id, nt] of regById) {
    if (nt.chapter === chapterNumber && !first.has(id)) fail('3', 'notion « ' + id + ' » introduite à ce chapitre sans bloc d\'explication');
  }

  // Critère 4 : exemple résolu à 2 étapes au moins, étapes libellées.
  blocks.forEach((b, i) => {
    const steps = listOf(b.worked && b.worked.steps);
    if (steps.length < 2) fail('4', 'bloc ' + (i + 1) + ' : exemple résolu absent ou à moins de 2 étapes');
    steps.forEach((s, k) => { if (!s || !isText(s.label)) fail('4', 'bloc ' + (i + 1) + ' étape ' + (k + 1) + ' sans libellé'); });
  });

  // Critère 5 : piège avec symptôme, correction et source.
  blocks.forEach((b, i) => {
    ['symptom', 'correction', 'source'].forEach((f) => {
      if (!b.pitfall || !isText(b.pitfall[f])) fail('5', 'bloc ' + (i + 1) + ' : piège sans ' + f);
    });
  });

  // Critère 6 : mnémonique par bloc.
  blocks.forEach((b, i) => { if (!isText(b.mnemonic)) fail('6', 'bloc ' + (i + 1) + ' : mnémonique vide'); });

  // Critère 8 : 4 options, réponse valide, réfutation pour chaque distracteur et aucune pour la bonne réponse.
  questions.forEach((q, i) => {
    const label = 'QCM ' + qcmId(i);
    const opts2 = listOf(q && q.opts);
    if (opts2.length !== 4) fail('8', label + ' : 4 options exigées');
    opts2.forEach((o, k) => { if (!isText(o)) fail('8', label + ' : option ' + LETTERS[k] + ' vide'); });
    if (!q || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      fail('8', label + ' : answer invalide');
      return;
    }
    const refs = (q.refutations && typeof q.refutations === 'object') ? q.refutations : {};
    for (let d = 0; d < 4; d++) {
      const key = String(d);
      if (d === q.answer) {
        if (Object.prototype.hasOwnProperty.call(refs, key)) fail('8', label + ' : réfutation présente pour la bonne réponse ' + LETTERS[d]);
      } else if (!isText(refs[key])) {
        fail('8', label + ' : distracteur ' + LETTERS[d] + ' sans réfutation');
      }
    }
    listOf(q.notions).forEach((n) => { if (!regIds.has(n)) fail('8', label + ' : notion « ' + n + ' » hors registre'); });
  });

  // Critère 9 : niveau, notions (registre, chapitre d'introduction <= chapitre courant).
  exercises.forEach((ex) => {
    const id = ex.id || '?';
    if (!LEVELS.includes(ex.level)) fail('9', id + ' : level invalide « ' + ex.level + ' »');
    const ns = listOf(ex.notions);
    if (ns.length === 0) fail('9', id + ' : aucune notion');
    ns.forEach((n) => {
      const nt = regById.get(n);
      if (!nt) fail('9', id + ' : notion « ' + n + ' » hors registre');
      else if (!(nt.chapter <= chapterNumber)) fail('9', id + ' : notion « ' + n + ' » introduite au Ch.' + nt.chapter + ' (> Ch.' + chapterNumber + ')');
    });
  });

  // Critère 10 : consigne lisible seule.
  exercises.forEach((ex) => {
    const id = ex.id || '?';
    EXERCISE_FIELDS.forEach((f) => { if (!isText(ex[f])) fail('10', id + ' : champ « ' + f + ' » vide'); });
    STATEMENT_FIELDS.forEach((f) => {
      if (isText(ex[f]) && BARE_LABEL_RE.test(ex[f])) fail('10', id + ' : énoncé réduit à un libellé (' + f + ')');
    });
    if (isText(ex.format) && !PROGRAM_FORMAT_RE.test(ex.format)) {
      ['context', 'given', 'expected', 'example', 'success'].forEach((f) => {
        if (isText(ex[f]) && STDIN_RE.test(ex[f])) fail('10', id + ' : « lisez l\'entrée standard » dans un exercice non programme (' + f + ')');
      });
    }
  });

  // Critère 9 (règle bloquante) : Évaluée ⇒ Expliquée ∧ Pratiquée.
  const matrix = buildNotionMatrix(ch, { registry, exercises, chapterNumber });
  matrix.forEach((row) => {
    if (row.evaluee && !(row.expliquee && row.pratiquee)) {
      fail('9', 'notion « ' + row.id + ' » évaluée sans être expliquée et pratiquée');
    }
  });

  return { errors, matrix };
}

function renderBlock(b, index, headingNum) {
  const parts = [];
  parts.push('<section class="sec tpl-block" id="bloc-' + (index + 1) + '">');
  parts.push('<h2>' + headingNum + '. ' + esc(b.title) + '</h2>');
  parts.push('<div class="tpl-explain">' + richHtml(b.explanation) + '</div>');
  if (isText(b.analogy)) parts.push('<div class="tpl-analogy"><strong>Analogie :</strong> ' + richHtml(b.analogy) + '</div>');
  const w = b.worked || {};
  const steps = listOf(w.steps).map((s) => '      <li><span class="tpl-step__label">' + esc(s.label) + '</span> ' +
    '<span class="tpl-step__state">Avant : <code>' + esc(s.before) + '</code> · Après : <code>' + esc(s.after) + '</code></span></li>').join('\n');
  parts.push('<div class="tpl-worked">');
  parts.push('  <h3>Exemple résolu — ' + esc(w.title || b.title) + '</h3>');
  parts.push('  <ol>\n' + steps + '\n  </ol>');
  parts.push('</div>');
  const p = b.pitfall || {};
  parts.push([
    '<div class="tpl-pitfall">',
    '  <p class="tpl-pitfall__title">' + ic('warning') + ' Piège</p>',
    '  <p><strong>Symptôme :</strong> <span>' + richHtml(p.symptom) + '</span></p>',
    '  <p><strong>Correction :</strong> <span>' + richHtml(p.correction) + '</span></p>',
    '  <p class="tpl-pitfall__source"><strong>Source :</strong> <span>' + richHtml(p.source) + '</span></p>',
    '</div>'
  ].join('\n'));
  parts.push('<p class="tpl-mnemo"><strong>Mnémo :</strong> ' + richHtml(b.mnemonic) + '</p>');
  const practice = listOf(b.practice);
  if (practice.length) parts.push('<p class="tpl-practice">Pratique guidée : ' + practice.map(esc).join(', ') + '</p>');
  parts.push('</section>');
  return parts.join('\n');
}

/** Début d'une option, en texte brut (balises retirées), coupé à un mot entier : au plus 6 mots ou 48 caractères, suivi de « … ». */
function plainOption(option) {
  return String(richHtml(option)).replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim();
}

/**
 * Citation du début d'une option. `siblings` = toutes les options de la question : la citation est rallongée mot à mot jusqu'à ne
 * désigner QUE cette option (« Linux a été créé… » ne suffit pas quand trois options commencent ainsi).
 */
function optionCitation(option, siblings) {
  const plain = plainOption(option);
  const words = plain.split(' ');
  const others = (Array.isArray(siblings) ? siblings : []).map(plainOption).filter((text) => text !== plain);
  const startsLike = (text) => others.some((other) => other.startsWith(text));
  let count = 0;
  let out = '';
  for (const word of words) {
    const next = out ? out + ' ' + word : word;
    const tooLong = count >= 6 || (out && next.length > 48);
    // Au-delà de la longueur habituelle, on ne continue que si la citation est encore ambiguë.
    if (tooLong && !startsLike(out)) break;
    out = next;
    count += 1;
    if (out === plain) break;
  }
  if (out === plain) return plain;
  // Coupe tronquée : ne pas finir sur un petit mot (« à », « de », « le ») qui se lirait mal avant « … » (sans perdre l'unicité).
  const kept = out.split(' ');
  while (kept.length > 3 && kept[kept.length - 1].length <= 3 && !startsLike(kept.slice(0, -1).join(' '))) kept.pop();
  return kept.join(' ').replace(/[\s,;:.]+$/, '') + '…';
}

function renderQuestion(q, i, secure) {
  // Mode sécurisé (QCM d'examen) : ni bonne réponse, ni explication, ni réfutation dans le DOM ; la correction passe par /api/qcm.
  const opts = listOf(q.opts).map((o, k) => '        <button class="opt"' + (!secure && k === q.answer ? ' data-correct="1"' : '') +
    '>' + richHtml(o) + '</button>').join('\n');
  const refs = (q.refutations && typeof q.refutations === 'object') ? q.refutations : {};
  // Les options sont mélangées à l'affichage et ne portent pas de lettre : la réfutation cite donc le DÉBUT de l'option qu'elle
  // réfute (une lettre renverrait à un repère que l'élève ne voit pas).
  const items = [0, 1, 2, 3].filter((k) => k !== q.answer).map((k) =>
    '        <li><span class="q__refut-label">« ' + esc(optionCitation(listOf(q.opts)[k], listOf(q.opts))) + ' »</span> ' + richHtml(refs[String(k)] || '') + '</li>').join('\n');
  const exp = secure
    ? '      <div class="q__exp" data-secure="1"></div>'
    : [
      '      <div class="q__exp">',
      '        <div>' + richHtml(q.exp) + '</div>',
      '        <p class="q__refut-title">Pourquoi les autres réponses sont fausses :</p>',
      '        <ul class="q__refut">',
      items,
      '        </ul>',
      '      </div>'
    ].join('\n');
  return [
    '    <div class="q" id="' + qcmId(i) + '">',
    '      <p class="q__stem">' + richHtml(q.stem) + '</p>',
    '      <div class="opts">',
    opts,
    '      </div>',
    exp,
    '    </div>'
  ].join('\n');
}

/**
 * Corps de page d'un chapitre V2.
 *
 * Registre : `opts.registry`, sinon `course.registry`, sinon `server/content/<course.id>/notions.json`.
 * Exercices du contrat A.5 : `opts.exercises`, sinon `ch.exercises`.
 * Contrat : si le registre est introuvable, ou si validateChapterContract() trouve une erreur, le rendu LÈVE
 * (la génération échoue : le contrat n'est pas une recommandation). `opts.allowNoRegistry` réserve la
 * matrice « non générée » aux essais hors production.
 * `opts.secure` (ou `opts.mode === 'exam'`) : QCM d'examen sans réponse ni explication dans le DOM.
 *
 * Contrat des champs : texte brut échappé (esc) = title, before, label, memo.example, practice, covers, ref ;
 * HTML restreint (richHtml, liste blanche du kit) = explanation, analogy, why, symptom, correction, source,
 * mnemonic, stem, opts, exp, refutations, memo.term/line/pitfalls, objectives.text. Aucun champ n'est rendu sans échappement.
 */
function renderChapterV2(course, ch, opts = {}) {
  const n = ch.n;
  const secure = Boolean(opts.secure || opts.mode === 'exam');
  const { hasRegistry, loadRegistry } = require('./lib/notions-registry');
  const registry = opts.registry || (course && course.registry) ||
    (course && course.id && hasRegistry(course.id) ? loadRegistry(course.id) : null);
  const exercises = opts.exercises || ch.exercises;
  if (!registry && !opts.allowNoRegistry) {
    throw new Error('chapitre V2 ' + n + ' : registre notions.json introuvable pour le cours « ' + (course && course.id) + ' »');
  }
  if (registry) {
    const { errors } = validateChapterContract(ch, { registry, exercises, chapterNumber: n });
    if (errors.length) {
      throw new Error('chapitre V2 ' + n + ' : contrat non respecté (' + errors.length + ') : ' +
        errors.slice(0, 8).map((e) => '[' + e.criterion + '] ' + e.message).join(' ; '));
    }
  }
  let num = 0;
  const heading = (title) => '<h2>' + (++num) + '. ' + title + '</h2>';
  const out = [];

  out.push('<link rel="stylesheet" href="' + STYLESHEET + '">');
  out.push('<p class="crumb"><a href="../index.html">' + esc(course.brand) + '</a> › <a href="../sommaire.html">Sommaire</a> › Chapitre ' + esc(n) + '</p>');
  out.push('<h1>Chapitre ' + esc(n) + ' — ' + esc(ch.title) + '</h1>');

  const complement = ch.complement && (typeof ch.complement === 'object' ? ch.complement : { detail: '' });
  if (complement) {
    const compLabel = isText(complement.label) ? complement.label : 'Complément hors programme';
    const compDetail = isText(complement.detail)
      ? complement.detail
      : 'Ce chapitre dépasse le support enseignant de référence : il est proposé à titre de complément, hors QCM d’évaluation, hors simulateur d’examen et sans case de maîtrise.';
    out.push([
      '<aside class="box box--warning tpl-complement" role="note" aria-label="Complément hors programme">',
      '  <div class="box__title">' + ic('info') + ' ' + esc(compLabel) + '</div>',
      '  <p>' + richHtml(compDetail) + '</p>',
      '</aside>'
    ].join('\n'));
  }

  // 1. Avant de commencer
  const before = ch.before || {};
  const prereqs = listOf(before.prereqs);
  const prereqHtml = prereqs.length
    ? '<ul class="tpl-prereqs">\n' + prereqs.map((p) => '  <li>' + (isText(p.ref) ? '<strong>' + esc(p.ref) + '</strong> — ' : '') +
      richHtml(p.text) + '</li>').join('\n') + '\n</ul>'
    : '<p>Aucun prérequis.</p>';
  out.push('<section class="sec tpl-before" id="avant-de-commencer">\n' + heading('Avant de commencer') + '\n' +
    '<div class="tpl-why">' + richHtml(before.why) + '</div>\n' + prereqHtml + '\n</section>');

  // 2. Objectifs
  const objs = listOf(ch.objectives).map((o) => '  <li>' + richHtml(o.text) +
    ' <span class="tpl-covers">Évalué par : ' + (listOf(o.covers).length ? listOf(o.covers).map(esc).join(', ') : 'aucun') + '</span></li>').join('\n');
  out.push('<section class="sec tpl-objectifs" id="objectifs">\n' + heading('Objectifs') + '\n<ol>\n' + objs + '\n</ol>\n</section>');

  // 3. Blocs de notions (explication, analogie, exemple résolu, piège, mnémo, pratique)
  listOf(ch.blocks).forEach((b, i) => {
    out.push(renderBlock(b, i, ++num));
  });

  // 4. Carte mémo
  const memo = ch.memo || {};
  const memoItems = listOf(memo.items).map((it) => '      <li><strong>' + richHtml(it.term) + '</strong> — ' + richHtml(it.line) +
    (isText(it.example) ? ' <code>' + esc(it.example) + '</code>' : '') + '</li>').join('\n');
  const memoPitfalls = listOf(memo.pitfalls);
  out.push('<section class="sec tpl-memo" id="carte-memo">\n' + heading('Carte mémo') + '\n<div class="tpl-memo__card">\n' +
    '    <ul>\n' + memoItems + '\n    </ul>' +
    (memoPitfalls.length ? '\n    <h3>Pièges à éviter</h3>\n    <ul>\n' + memoPitfalls.map((p) => '      <li>' + richHtml(p) + '</li>').join('\n') + '\n    </ul>' : '') +
    '\n</div>\n</section>');

  // 5. QCM de compréhension (ou d'entraînement facultatif hors évaluation pour un chapitre complément).
  // Ancre attendue par scripts/generate-code-labs.js : deux espaces devant <h2>, titre commençant par « QCM ».
  const questions = listOf(ch.questions);
  out.push('<section class="sec tpl-qcm' + (complement ? ' tpl-qcm--complement' : '') + '" id="qcm">');
  out.push('  <h2>' + (++num) + '. ' + (complement ? 'QCM d’entraînement facultatif (complément hors évaluation)' : 'QCM de compréhension') + '</h2>');
  if (complement) {
    out.push('  <p class="tpl-complement-note">Auto-entraînement facultatif : ces questions portent sur un complément hors support et ne comptent pas dans l’évaluation ni dans le simulateur d’examen.</p>');
  }
  out.push('  <div class="qcm"' + (complement ? ' data-complement="1"' : '') + (secure ? ' data-secure="1"' : '') + '>\n' + questions.map((q, i) => renderQuestion(q, i, secure)).join('\n') + '\n  </div>');
  out.push('  </section>');

  // 6. Exercices (A.3 : après le QCM) : insérés par scripts/generate-code-labs.js au marqueur ci-dessous.
  out.push(LABS_MARKER);

  // 7. Matrice Notion (générée, jamais saisie à la main)
  let matrixHtml;
  if (registry) {
    const { matrix } = validateChapterContract(ch, { registry, exercises, chapterNumber: n });
    matrixHtml = renderNotionMatrix(matrix);
  } else {
    matrixHtml = '<p>Matrice Notion non générée : le registre notions.json n\'est pas fourni à ce rendu.</p>';
  }
  out.push('<section class="sec tpl-matrix-section" id="matrice">\n' + heading('Matrice Notion du chapitre') + '\n' + matrixHtml + '\n</section>');

  // 7 bis. Annexe facultative `ch.sections` ({ title, html }) : leçons historiques que des ateliers conservés (identifiants figés) supposent
  // encore. Rendue APRÈS la matrice, sous un titre qui la désigne comme annexe ; aucune notion du registre n'y est comptée (la matrice et la
  // validation ne la lisent pas). Absente pour tous les chapitres V2 qui n'en déclarent pas.
  const annex = listOf(ch.sections).filter((sec) => sec && isText(sec.title) && isText(sec.html));
  if (annex.length) {
    out.push('<section class="sec tpl-annexe" id="annexe-ateliers">\n' + heading('Annexe : leçons des ateliers historiques') + '\n' +
      '<p>Ces leçons accompagnent les ateliers historiques de ce chapitre ; elles ne font pas partie du parcours ci-dessus.</p>\n' +
      annex.map((sec) => '<h3>' + esc(sec.title) + '</h3>\n' + sec.html).join('\n') + '\n</section>');
  }

  // 8. Test de maîtrise : case « chapitre maîtrisé » lue par cours.js et progress-sync.js (data-mark-done), comme le kit historique.
  // Un chapitre marqué `complement` est hors évaluation : aucune case `data-mark-done` n'est proposée.
  if (complement) {
    out.push('<section class="sec tpl-mastery tpl-mastery--complement" id="maitrise">\n' + heading('Statut hors évaluation') + '\n' +
      '  <div class="box box--tech">\n' +
      '    <div class="box__title">' + ic('info') + ' Complément hors programme</div>\n' +
      '    <p>Ce chapitre est un complément d’ouverture hors support enseignant : il ne comporte pas de case de maîtrise et n’est pas intégré au simulateur d’examen.</p>\n' +
      '  </div>\n</section>');
  } else {
    const mastery = listOf(ch.mastery).length ? ch.mastery : [
      { cls: 'low', text: '&lt; 50 % — Relisez les blocs du chapitre, puis refaites les exercices guidés.' },
      { cls: 'mid', text: '50–69 % — Refaites les exercices semi-guidés en vous aidant de la carte mémo.' },
      { cls: 'good', text: '70–94 % — Solide : refaites les QCM que vous avez ratés et relisez leurs réfutations.' },
      { cls: 'top', text: '≥ 95 % — Maîtrise : vous pouvez passer au chapitre suivant.' }
    ];
    out.push('<section class="sec tpl-mastery" id="maitrise">\n' + heading('Test de maîtrise') + '\n' +
      '  <div class="box box--tech">\n' +
      '    <div class="box__title">' + ic('chart') + ' Comment vous auto-évaluer</div>\n' +
      '    <p>Le QCM ci-dessus est un test de maîtrise. Lisez votre pourcentage :</p>\n' +
      '    ' + bands(mastery, true) + '\n' +
      '    <p style="margin-top:12px"><label class="checkbox"><input type="checkbox" data-mark-done> <span>Je considère ce chapitre maîtrisé (≥ 95 % au test de maîtrise).</span></label></p>\n' +
      '  </div>\n</section>');
  }

  const next = ch.next && isText(ch.next.href) && isText(ch.next.label)
    ? '\n  <a class="btn btn--primary" href="' + esc(ch.next.href) + '">' + esc(ch.next.label) + ' ' + ic('arrow-right') + '</a>'
    : '';
  out.push('<div class="chnav">\n  <a class="btn" href="../sommaire.html">' + ic('arrow-left') + ' Sommaire</a>' + next + '\n</div>');
  return out.join('\n\n');
}

/** Checklist A.6 (14 lignes) en Markdown, pour les comptes rendus. */
function a6Checklist(courseId, chapterNumber) {
  return ['# Checklist A.6 — ' + courseId + ' ch.' + chapterNumber, ''].concat(A6_LINES).join('\n') + '\n';
}

module.exports = {
  renderChapterV2,
  optionCitation,
  validateChapterContract,
  buildNotionMatrix,
  renderNotionMatrix,
  a6Checklist
};

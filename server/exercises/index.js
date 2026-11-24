/**
 * Registre des exercices de code.
 *
 * Les fiches complètes, tests cachés et corrigés compris, vivent côté serveur.
 * `toClient()` est le seul passage autorisé vers le navigateur : il retire
 * systématiquement `tests` et `solution`.
 */

const courseConfig = require('./course-config');

const RAW_EXERCISES = {
  'b1-python': require('./b1-python'),
  'b1-c-cpp': require('./b1-c-cpp'),
  'b1-algo': require('./b1-algo'),
  'b1-php': require('./b1-php'),
  'b1-algebre': require('./b1-algebre'),
  'b1-stats': require('./b1-stats'),
  'b1-prog-web': require('./b1-prog-web'),
  'b1-robotique': require('./b1-robotique'),
  'b1-linux': require('./b1-linux'),
  'b1-git': require('./b1-git'),
  'b1-cyber': require('./b1-cyber'),
  'b1-merise': require('./b1-merise'),
  'b1-droit': require('./b1-droit'),
  'b1-anglais': require('./b1-anglais'),
  'b1-fr-pro': require('./b1-fr-pro'),
  'b1-reseaux': require('./b1-reseaux'),
  'b1-bureautique': require('./b1-bureautique'),
  'b1-ccna1': require('./b1-ccna1'),
  'b1-architecture': require('./b1-architecture'),
  'b1-admin-windows': require('./b1-admin-windows'),
  'b1-virtualisation': require('./b1-virtualisation'),
  'b1-projet': require('./b1-projet'),
  'b1-sql': require('./b1-sql'),
  'b1-vb-excel': require('./b1-vb-excel'),
  'linux': require('./linux'),
  'php': require('./php'),
  'probabilites': require('./probabilites'),
  'rd_java': require('./rd_java'),
  'rd_winserver': require('./rd_winserver'),
  'admin-vm': require('./admin-vm'),
  'droit': require('./droit'),
  'react': require('./react'),
  'api-rest-flask': require('./api-rest-flask'),
  'erp-si': require('./erp-si'),
  'ingenierie-besoin': require('./ingenierie-besoin'),
  'masterclass-apprendre': require('./masterclass-apprendre'),
  'RD-RO': require('./RD-RO'),
  'assembleur': require('./assembleur'),
  'Cyber securite B2': require('./cyber-securite-b2'),
  'sql': require('./sql'),
  'csharp': require('./csharp'),
  'ccna': require('./ccna'),
  'uml': require('./uml'),
  'uiux': require('./uiux'),
  'docker': require('./docker'),
  'infographie': require('./infographie'),
  'b3-algo': require('./b3-algo'),
  'b3-cloud-computing': require('./b3-cloud-computing'),
  'b3-devops': require('./b3-devops'),
  'b3-document-technique': require('./b3-document-technique'),
  'b3-etude-quantitative': require('./b3-etude-quantitative'),
  'b3-firewall': require('./b3-firewall'),
  'b3-github': require('./b3-github'),
  'b3-linux': require('./b3-linux'),
  'b3-agile': require('./b3-agile'),
  'b3-pfsense': require('./b3-pfsense'),
  'b3-reseau-lan': require('./b3-reseau-lan'),
  'b3-sql': require('./b3-sql'),
  'b3-veille': require('./b3-veille'),
  'b3-windows-server': require('./b3-windows-server'),
  'b3-anglais': require('./b3-anglais'),
  'b3-cloud-azure': require('./b3-cloud-azure'),
  'b3-cryptographie': require('./b3-cryptographie'),
  'b3-google-cloud': require('./b3-google-cloud'),
  'b3-hacking': require('./b3-hacking'),
  'b3-cloud-aws': require('./b3-cloud-aws'),
  'b3-supervision': require('./b3-supervision'),
  'b3-voip': require('./b3-voip'),
  'b3-virtualisation': require('./b3-virtualisation')
};

const ALL = new Map();

for (const [course, list] of Object.entries(RAW_EXERCISES)) {
  for (const exercise of list) {
    if (ALL.has(exercise.id)) {
      throw new Error(`Identifiant d'exercice dupliqué : ${exercise.id}`);
    }
    ALL.set(exercise.id, { ...exercise, course });
  }
}

function getExercise(id) {
  if (typeof id !== 'string') return null;
  return ALL.get(id) || null;
}

function listExercises() {
  return [...ALL.values()];
}

/**
 * Vue publique d'un exercice : tout ce qui peut être affiché sans permettre
 * de tricher (ni attendus des tests cachés, ni corrigé).
 */
function toClient(exercise) {
  return {
    id: exercise.id,
    course: exercise.course,
    chapter: exercise.chapter,
    level: exercise.level,
    title: exercise.title,
    goal: exercise.goal,
    brief: exercise.brief,
    starter: exercise.starter,
    language: exercise.language,
    hints: exercise.hints || [],
    examples: exercise.language === 'analyse'
      ? (exercise.examples || []).map(example => ({ stdin: typeof example.stdin === 'string' ? example.stdin : '' }))
      : exercise.examples || []
  };
}

/**
 * Contrôle d'une « machine » de terminal simulé (exercice, test ou exemple) : utilisateur, nom d'hôte, noyau, dossier de départ,
 * fichiers, commandes autorisées, tilde enseigné. Renvoie la liste des anomalies (vide si valide). Les valeurs viennent du catalogue
 * serveur uniquement ; ces bornes protègent aussi le moteur (taille, noms).
 */
function machineProblems(machine, where) {
  const problems = [];
  if (!machine || typeof machine !== 'object' || Array.isArray(machine)) return [`${where} : machine invalide`];
  const allowedKeys = new Set(['user', 'host', 'kernel', 'cwd', 'fs', 'allow', 'tilde', 'redirect', 'permissions', 'sudoers']);
  for (const key of Object.keys(machine)) if (!allowedKeys.has(key)) problems.push(`${where} : champ de machine inconnu « ${key} »`);
  if (machine.user !== undefined && !/^[a-z_][a-z0-9_-]{0,31}$/.test(String(machine.user))) problems.push(`${where} : utilisateur de machine invalide`);
  if (machine.host !== undefined && !/^[a-z0-9][a-z0-9.-]{0,62}$/.test(String(machine.host))) problems.push(`${where} : nom de machine invalide`);
  if (machine.kernel !== undefined && !/^[0-9][0-9A-Za-z._+-]{0,63}$/.test(String(machine.kernel))) problems.push(`${where} : noyau de machine invalide`);
  if (machine.tilde !== undefined && typeof machine.tilde !== 'boolean') problems.push(`${where} : tilde doit être booléen`);
  if (machine.redirect !== undefined && typeof machine.redirect !== 'boolean') problems.push(`${where} : redirect doit être booléen`);
  if (machine.permissions !== undefined && typeof machine.permissions !== 'boolean') problems.push(`${where} : permissions doit être booléen`);
  if (machine.sudoers !== undefined && (!Array.isArray(machine.sudoers) || machine.sudoers.length > 20 ||
      machine.sudoers.some(name => typeof name !== 'string' || !/^[a-z_][a-z0-9_-]{0,31}$/.test(name)))) {
    problems.push(`${where} : liste sudoers invalide`);
  }
  if (machine.allow !== undefined && (!Array.isArray(machine.allow) || machine.allow.length > 20 ||
      machine.allow.some(name => typeof name !== 'string' || !/^[a-z][a-z0-9_-]{0,31}$/.test(name)))) {
    problems.push(`${where} : liste de commandes autorisées invalide`);
  }
  if (machine.fs !== undefined) {
    const fs = machine.fs;
    if (!fs || typeof fs !== 'object' || Array.isArray(fs)) problems.push(`${where} : fichiers de machine invalides`);
    else {
      const paths = Object.keys(fs);
      if (paths.length > 300) problems.push(`${where} : machine trop grande (plus de 300 entrées)`);
      for (const path of paths) {
        const node = fs[path];
        if (!path.startsWith('/') || path.includes('//') || (path.length > 1 && path.endsWith('/')) || /(^|\/)\.\.?(\/|$)/.test(path)) problems.push(`${where} : chemin « ${path} » non normalisé`);
        if (!node || typeof node !== 'object' || !['dir', 'file', 'link'].includes(node.type)) { problems.push(`${where} : entrée « ${path} » invalide`); continue; }
        if (node.mode !== undefined && !/^[0-7]{3,4}$/.test(String(node.mode))) problems.push(`${where} : mode de « ${path} » invalide`);
        for (const field of ['owner', 'group']) {
          if (node[field] !== undefined && !/^[a-z_][a-z0-9_-]{0,31}$/.test(String(node[field]))) problems.push(`${where} : ${field === 'owner' ? 'propriétaire' : 'groupe'} de « ${path} » invalide`);
        }
        if (node.content !== undefined && (typeof node.content !== 'string' || node.content.length > 2000)) problems.push(`${where} : contenu de « ${path} » invalide`);
        const parent = path.slice(0, path.lastIndexOf('/')) || '/';
        if (path !== '/' && (!fs[parent] || fs[parent].type !== 'dir')) problems.push(`${where} : le dossier parent de « ${path} » est absent`);
      }
      if (typeof machine.cwd === 'string' && (!fs[machine.cwd] || fs[machine.cwd].type !== 'dir')) problems.push(`${where} : dossier de départ « ${machine.cwd} » absent de la machine`);
      // Sans dossier de départ explicite, le moteur démarre dans /home/<utilisateur> : il doit exister dans les fichiers fournis.
      if (machine.cwd === undefined) {
        const home = '/home/' + (machine.user || 'awa');
        if (!fs[home] || fs[home].type !== 'dir') problems.push(`${where} : dossier personnel « ${home} » absent de la machine (ou indiquez cwd)`);
      }
    }
  } else if (typeof machine.cwd === 'string' && machine.cwd !== '/home/' + (machine.user || 'awa')) {
    problems.push(`${where} : cwd fourni sans fichiers : seul le dossier personnel de la machine par défaut existe`);
  }
  return problems;
}

/**
 * Contrôle d'intégrité du catalogue, utilisé par les tests.
 * @returns {string[]} liste des anomalies (vide si tout est cohérent)
 */
function validateCatalogue() {
  const problems = [];
  const seen = new Set();
  const positions = new Set();

  for (const exercise of listExercises()) {
    const where = exercise.id;
    if (seen.has(where)) problems.push(`${where} : identifiant dupliqué`);
    seen.add(where);

    if (!/^[a-z0-9-]+$/.test(where)) problems.push(`${where} : identifiant non conforme`);
    if (exercise.position !== undefined) {
      if (!Number.isInteger(exercise.position) || exercise.position < 1) problems.push(`${where} : position d'affichage invalide`);
      else {
        const slot = `${exercise.course}#${exercise.chapter}#${exercise.position}`;
        if (positions.has(slot)) problems.push(`${where} : position d'affichage ${exercise.position} déjà prise dans le chapitre`);
        positions.add(slot);
      }
    }
    if (!exercise.title) problems.push(`${where} : titre manquant`);
    if (!exercise.brief) problems.push(`${where} : énoncé manquant`);
    if (typeof exercise.chapter !== 'number') problems.push(`${where} : chapitre manquant`);
    if (!exercise.starter || !exercise.starter.trim()) problems.push(`${where} : code de départ manquant`);
    if (!exercise.solution || !exercise.solution.trim()) problems.push(`${where} : corrigé manquant`);
    if (!Array.isArray(exercise.tests) || exercise.tests.length < 2) {
      problems.push(`${where} : au moins 2 tests cachés sont requis`);
    }
    if (!Array.isArray(exercise.examples) || exercise.examples.length < 1) {
      problems.push(`${where} : au moins 1 exemple visible est requis`);
    }
    if (exercise.verifyFirstExample === true &&
        (exercise.language === 'analyse' || !Array.isArray(exercise.examples) || !exercise.examples[0] ||
         typeof exercise.examples[0].stdin !== 'string' || typeof exercise.examples[0].expected !== 'string')) {
      problems.push(`${where} : exemple visible à vérifier invalide`);
    }
    if (!Array.isArray(exercise.hints) || exercise.hints.length < 1) {
      problems.push(`${where} : au moins 1 indice est requis`);
    }

    for (const test of exercise.tests || []) {
      if (typeof test.expected !== 'string') problems.push(`${where} : test sans sortie attendue`);
    }

    if (exercise.stateOnly !== undefined) {
      if (typeof exercise.stateOnly !== 'boolean') problems.push(`${where} : stateOnly doit être booléen`);
      else if (exercise.stateOnly === true) {
        if (exercise.language !== 'shell-sim') problems.push(`${where} : stateOnly est réservé au terminal simulé`);
        else if ((exercise.tests || []).some(test => !test.state)) problems.push(`${where} : stateOnly exige un champ state sur chaque test`);
      }
    }

    // Machine simulée : réservée au terminal simulé ; exercice, tests et exemples peuvent chacun avoir la leur.
    const carriers = [['machine', exercise.machine]]
      .concat((exercise.tests || []).map((test, i) => [`test ${i + 1}`, test.machine]))
      .concat((exercise.examples || []).map((example, i) => [`exemple ${i + 1}`, example.machine]));
    for (const [label, machine] of carriers) {
      if (machine === undefined) continue;
      if (exercise.language !== 'shell-sim') problems.push(`${where} : ${label} déclare une machine alors que le langage n'est pas shell-sim`);
      else problems.push(...machineProblems(machine, `${where} (${label})`));
    }

    // Le code de départ ne doit pas déjà contenir le corrigé entier. On compare
    // les formes normalisées en entier : le préambule de lecture d'entrée est
    // légitimement commun aux deux, seule la solution complète serait fautive.
    if (exercise.solution && exercise.starter) {
      const solution = exercise.solution.replace(/\s+/g, ' ').trim();
      const starter = exercise.starter.replace(/\s+/g, ' ').trim();
      if (solution && (starter === solution || starter.includes(solution))) {
        problems.push(`${where} : le code de départ contient déjà le corrigé`);
      }
    }
  }

  return problems;
}

const LANGUAGE_PITFALLS = {
  python: 'Vérifiez le typage des entrées (int/float), les bornes des boucles et le format exact de print().',
  c: 'Contrôlez les types (scanf/printf), les dépassements d’index, les retours à la ligne et la valeur de retour de main.',
  cpp: 'Vérifiez la lecture sur std::cin, le formatage sur std::cout et les cas limites (tableau vide, valeurs nulles ou négatives).',
  php: 'Vérifiez la lecture de STDIN, les conversions de types et l’affichage exact sans espaces ou retours superflus.',
  javascript: 'Contrôlez la lecture complète de l’entrée standard, la conversion Number/parseInt et le format exact de console.log.',
  java: 'Vérifiez la classe Main, la lecture complète de Scanner et le format exact des sorties.',
  csharp: 'Vérifiez Console.ReadLine(), le parsing numérique invariant et le format exact de Console.WriteLine().',
  bash: 'Protégez vos variables entre guillemets, vérifiez les espaces autour des crochets [ ... ] et gérez les entrées vides.',
  powershell: 'Vérifiez le parsing des entrées, le nommage exact des variables et le format de sortie Write-Output.',
  algo: 'Vérifiez l’initialisation des variables, les bornes des boucles Pour/TantQue et le format exact des instructions Ecrire.',
  analyse: 'Vérifiez chaque critère demandé, les unités, la justification pas à pas et les hypothèses ou cas limites.'
};

/**
 * Construit un résumé pédagogique (« Ce qu'il faut retenir ») pour un exercice
 * une fois le corrigé débloqué. Ne doit jamais être exposé par toClient().
 */
function buildTakeaway(exercise) {
  if (!exercise || typeof exercise !== 'object') return '';
  if (typeof exercise.takeaway === 'string' && exercise.takeaway.trim()) {
    return exercise.takeaway.trim();
  }
  const goal = typeof exercise.goal === 'string' && exercise.goal.trim()
    ? exercise.goal.trim().replace(/\.$/, '')
    : 'Maîtriser le principe de l’exercice';
  const lang = String(exercise.language || '').toLowerCase();
  const pitfall = LANGUAGE_PITFALLS[lang]
    || 'Relisez les cas limites, le format des données en entrée et le format exact de la sortie attendue.';
  const hint = Array.isArray(exercise.hints) && typeof exercise.hints[0] === 'string' && exercise.hints[0].trim()
    ? ` Point d’attention : ${exercise.hints[0].trim().replace(/\.$/, '')}.`
    : '';
  return `Objectif clé : ${goal}. Réflexe à retenir : ${pitfall}${hint}`;
}

function isComplementChapter(courseId, chapter) {
  const cfg = Object.prototype.hasOwnProperty.call(courseConfig, courseId) ? courseConfig[courseId] : null;
  return Boolean(cfg && Array.isArray(cfg.complementChapters) && cfg.complementChapters.includes(Number(chapter)));
}

function isComplementExercise(exercise) {
  if (!exercise || typeof exercise !== 'object') return false;
  return isComplementChapter(exercise.course, exercise.chapter);
}

module.exports = { getExercise, listExercises, toClient, buildTakeaway, validateCatalogue, machineProblems, isComplementChapter, isComplementExercise };

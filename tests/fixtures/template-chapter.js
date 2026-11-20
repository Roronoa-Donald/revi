'use strict';
/**
 * Chapitre de test du gabarit V2 (W0.8). Thème neutre et fictif : « Le thermostat ».
 * Aucun lien avec un cours réel. Doit passer validateChapterContract sans erreur.
 */

const course = {
  id: 'fixture-thermostat',
  slug: 'fixture-thermostat',
  brand: 'Cours de test',
  sources: 'fixture fictive (W0.8), aucune source réelle',
  accent: '#0053db',
  accentDeep: '#00367a',
  accentSoft: '#dbe4ff',
  accentBorder: '#8aa6e8'
};

const registry = {
  course: 'fixture-thermostat',
  lang: 'fr',
  version: 1,
  notions: [
    { id: 'thermo.capteur', kind: 'concept', match: ['capteur'], chapter: 1 },
    { id: 'thermo.seuil', kind: 'concept', match: ['seuil de consigne'], chapter: 3 },
    { id: 'thermo.hysteresis', kind: 'concept', match: ['hystérésis'], chapter: 3 },
    { id: 'thermo.cycle', kind: 'concept', match: ['cycle de chauffe'], chapter: 3 }
  ]
};

const chapter = {
  template: 2,
  n: 3,
  title: 'Le thermostat : consigne et hystérésis',
  before: {
    prereqs: [
      { ref: 'Ch.1 §2', notion: 'thermo.capteur', text: 'Un capteur donne une mesure de température ambiante.' }
    ],
    why: 'Un radiateur chauffe sans savoir si la pièce est assez chaude. Le thermostat décide quand il s’arrête et quand il repart.'
  },
  objectives: [
    { text: 'Lire une consigne de température et repérer le seuil qui déclenche le chauffage.', covers: ['th3-e1', 'q1'] },
    { text: 'Expliquer pourquoi un seuil unique fait basculer le chauffage trop souvent.', covers: ['th3-e2', 'q2'] },
    { text: 'Prévoir l’état du chauffage sur un cycle à partir de deux seuils.', covers: ['th3-e3', 'q3', 'q4'] }
  ],
  blocks: [
    {
      title: 'Le seuil de consigne',
      notions: ['thermo.seuil'],
      explanation: '<p>La <strong>consigne</strong> est la température souhaitée. Le <strong>seuil de consigne</strong> est la valeur de mesure à partir de laquelle le thermostat change d’état.</p>',
      analogy: 'Comme un interrupteur à bascule : il change d’état une fois la limite franchie, et pas avant.',
      worked: {
        title: 'Seuil fixé à 20 °C',
        steps: [
          { label: 'Mesure sous le seuil', before: 'mesure = 18 °C, seuil = 20 °C', after: 'chauffage = marche' },
          { label: 'Mesure atteinte', before: 'mesure = 20 °C', after: 'chauffage = arrêt' }
        ]
      },
      pitfall: {
        symptom: 'L’élève écrit que le chauffage « s’arrête à 19 °C » alors que le seuil est fixé à 20 °C.',
        correction: 'Lire le seuil comme la valeur qui déclenche le changement d’état, et non comme une valeur approchée.',
        source: 'hypothèse'
      },
      mnemonic: 'Seuil = la marque sur la règle : on agit au moment où l’aiguille la touche.',
      practice: ['th3-e1']
    },
    {
      title: 'Hystérésis et cycle de chauffe',
      notions: ['thermo.hysteresis', 'thermo.cycle'],
      explanation: '<p>L’<strong>hystérésis</strong> est l’écart entre le seuil bas, qui allume, et le seuil haut, qui éteint. Un <strong>cycle de chauffe</strong> est la suite allumage puis extinction qui en résulte.</p>',
      analogy: 'Comme une porte de couloir avec un ressort : elle ne se referme pas dès qu’on la lâche, il faut la pousser un peu plus loin.',
      worked: {
        title: 'Seuils 19 °C et 21 °C',
        steps: [
          { label: 'Départ froid', before: 'mesure = 18 °C, chauffage = arrêt', after: 'chauffage = marche (18 est sous 19)' },
          { label: 'Zone intermédiaire', before: 'mesure = 20 °C, chauffage = marche', after: 'chauffage = marche (rien ne change entre 19 et 21)' },
          { label: 'Seuil haut franchi', before: 'mesure = 21 °C, chauffage = marche', after: 'chauffage = arrêt' }
        ]
      },
      pitfall: {
        symptom: 'L’élève règle les deux seuils à 20 °C, puis constate que le chauffage s’allume et s’éteint à chaque petite variation.',
        correction: 'Garder un écart entre le seuil bas et le seuil haut pour que chaque changement d’état soit espacé.',
        source: 'hypothèse'
      },
      mnemonic: 'Écart = marge : on allume à 19 °C, on éteint à 21 °C, et rien entre les deux.',
      practice: ['th3-e2']
    }
  ],
  memo: {
    items: [
      { term: 'Seuil de consigne', line: 'valeur de mesure qui déclenche le changement d’état', example: 'seuil = 20 °C' },
      { term: 'Hystérésis', line: 'écart entre seuil bas (allume) et seuil haut (éteint)', example: '19 °C / 21 °C' },
      { term: 'Cycle de chauffe', line: 'allumage puis extinction successifs', example: 'marche, puis arrêt' }
    ],
    pitfalls: [
      'Lire le seuil comme une valeur approchée.',
      'Régler deux seuils identiques et oublier l’écart.'
    ]
  },
  questions: [
    {
      stem: 'Le seuil de consigne est fixé à 20 °C. La mesure passe de 18 °C à 20 °C. Que fait le thermostat ?',
      opts: [
        'Il coupe le chauffage à l’instant où la mesure atteint 20 °C, valeur du seuil.',
        'Il ne change rien tant que la mesure reste sous 18 °C.',
        'Il augmente la consigne de 2 °C pour compenser.',
        'Il coupe le chauffage dès 18 °C pour économiser.'
      ],
      answer: 0,
      exp: 'Le thermostat compare la mesure au seuil et change d’état quand le seuil est atteint.',
      refutations: {
        '1': 'Faux : le thermostat ne reste pas inactif, il réagit dès que la mesure atteint le seuil de 20 °C.',
        '2': 'Faux : la consigne n’est pas modifiée par le thermostat, il compare la mesure au seuil existant.',
        '3': 'Faux : 18 °C est la mesure de départ, pas le seuil ; le chauffage ne s’arrête pas à cette valeur.'
      },
      notions: ['thermo.seuil']
    },
    {
      stem: 'Un thermostat n’a qu’un seul seuil. Pourquoi le chauffage s’allume-t-il et s’éteint-il sans cesse autour de ce seuil ?',
      opts: [
        'Le chauffage oscille autour du seuil : il s’allume et s’éteint sans cesse, même quand la pièce ne change presque pas de température.',
        'Sans écart entre arrêt et relance, chaque petite variation fait basculer le chauffage.',
        'Le thermostat ne mesure plus rien dès que le seuil est atteint une fois.',
        'La consigne augmente seule quand la pièce est déjà chaude.'
      ],
      answer: 1,
      exp: 'Sans écart entre l’arrêt et la relance, la moindre variation de mesure change l’état.',
      refutations: {
        '0': 'Faux : c’est le symptôme observé, pas sa cause ; la question demande pourquoi il se produit.',
        '2': 'Faux : le thermostat continue de mesurer en permanence, il ne cesse pas de lire la température.',
        '3': 'Faux : la consigne est fixe dans ce scénario ; la pièce chaude ne la modifie pas.'
      },
      notions: ['thermo.hysteresis']
    },
    {
      stem: 'Seuil bas 19 °C, seuil haut 21 °C. La pièce est à 20 °C et le chauffage est éteint. Que se passe-t-il ?',
      opts: [
        'Le chauffage démarre immédiatement car 20 °C est sous le seuil haut, sans attendre une nouvelle mesure du capteur.',
        'Il s’allume puis s’éteint dès qu’on passe 20 °C.',
        'Il reste éteint, car la mesure n’est pas descendue sous le seuil bas de 19 °C.',
        'Il s’allume à 21 °C et reste allumé jusqu’à 19 °C.'
      ],
      answer: 2,
      exp: 'Le chauffage ne démarre qu’en passant sous le seuil bas ; 20 °C reste dans la zone intermédiaire.',
      refutations: {
        '0': 'Faux : le seuil haut ne démarre rien ; seul le franchissement du seuil bas allume le chauffage.',
        '1': 'Faux : aucun seuil n’est fixé à 20 °C dans ce scénario, la consigne ne déclenche pas de basculement.',
        '3': 'Faux : le chauffage s’allume au seuil bas (19 °C) et s’éteint au seuil haut (21 °C), pas l’inverse.'
      },
      notions: ['thermo.seuil', 'thermo.hysteresis']
    },
    {
      stem: 'Pendant un cycle de chauffe, à quel moment le chauffage s’arrête-t-il ?',
      opts: [
        'Quand la mesure redescend sous le seuil bas.',
        'Dès que l’utilisateur modifie la consigne.',
        'Au premier relevé du capteur après la mise sous tension, avant même que la consigne ait été réglée par l’utilisateur.',
        'Quand la mesure atteint le seuil haut défini par la consigne plus l’écart.'
      ],
      answer: 3,
      exp: 'L’arrêt intervient au seuil haut ; la descente sous le seuil bas, elle, relance le chauffage.',
      refutations: {
        '0': 'Faux : passer sous le seuil bas allume le chauffage, il ne l’arrête pas.',
        '1': 'Faux : une modification de consigne n’arrête pas le cycle en cours, elle agit au prochain seuil.',
        '2': 'Faux : le premier relevé n’est pas un seuil ; il ne provoque aucun arrêt du chauffage.'
      },
      notions: ['thermo.cycle']
    }
  ]
};

const exercises = [
  {
    id: 'th3-e1',
    level: 'guidé',
    notions: ['thermo.seuil'],
    format: 'Éditeur langage',
    context: 'Un programme lit une mesure et indique si le chauffage doit tourner. Le seuil de consigne vaut 20 °C.',
    given: 'La variable mesure vaut 18 et la variable seuil vaut 20.',
    expected: 'Afficher « marche » si la mesure est strictement inférieure au seuil, sinon afficher « arrêt ».',
    example: 'Pour une mesure de 25 et un seuil de 20, la sortie est « arrêt ». Ce cas voisin n’est pas celui évalué.',
    success: 'Le programme affiche « marche » pour une mesure de 18, puis « arrêt » pour une mesure de 22.',
    hints: ['Comparez la mesure et le seuil avec un opérateur.', 'Un seul test suffit.']
  },
  {
    id: 'th3-e2',
    level: 'semi-guidé',
    notions: ['thermo.hysteresis', 'thermo.cycle'],
    format: 'Texte structuré',
    context: 'Un thermostat a un seuil bas de 19 °C et un seuil haut de 21 °C. Voici quatre relevés successifs.',
    given: 'Relevés, dans l’ordre : 18, 20, 22, 20 degrés. Le chauffage est éteint avant le premier relevé.',
    expected: 'Écrire, pour chaque relevé, l’état du chauffage (marche ou arrêt) en tenant compte de l’état précédent.',
    example: 'Pour les relevés 22 puis 23 degrés avec chauffage éteint, la réponse est « arrêt, arrêt ». Ce cas voisin n’est pas celui évalué.',
    success: 'La réponse donne quatre états, et le dernier relevé de 20 degrés garde l’état « arrêt ».',
    hints: ['Le chauffage ne change d’état qu’en franchissant un seuil.', 'Entre les deux seuils, gardez l’état précédent.']
  },
  {
    id: 'th3-e3',
    level: 'autonome',
    notions: ['thermo.seuil', 'thermo.hysteresis'],
    format: 'Saisie numérique',
    context: 'Un atelier doit garder une température entre 19 °C et 21 °C avec un thermostat à deux seuils.',
    given: 'Température initiale : 17 °C, chauffage éteint. Seuil bas : 19 °C. Seuil haut : 21 °C.',
    expected: 'Indiquer, en degrés entiers, la température à laquelle le chauffage s’arrête pour la première fois.',
    example: 'Pour une température initiale de 15 °C avec les mêmes seuils, le chauffage démarre à 19 °C. Ce cas voisin n’est pas celui évalué.',
    success: 'La valeur saisie est 21 pour une montée depuis 17 °C avec les seuils donnés.',
    hints: ['Repérez le seuil qui éteint le chauffage.']
  }
];

module.exports = { course, chapter, registry, exercises };

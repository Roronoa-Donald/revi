// Génère pseudo_fixtures.json (17 programmes). Lignes marquées « // [h] » = harnais ajouté,
// « // [a] » = adaptation d'une ligne du cours ; toutes les autres lignes doivent exister
// mot pour mot dans le bloc <div class="pseudo"> cité (vérifié par run_pseudo_fixtures.js).
const fs = require('fs');
const L = (...a) => a.join('\n') + '\n';
const F = [];
const add = (o) => F.push(o);

add({ id: 'F01-affect-fois-ecrire', features: ['←', '×', 'Algorithme/Variable/Début/Fin', 'Écrire a, b (concaténation)'],
  refs: ['b1-algo/chapitres/chapitre1.html:111-122'], adaptation: 'aucune (bloc verbatim)',
  dependsOn: ['D-ECRIRE'],
  source: L('Algorithme AireRectangle', 'Variable longueur, largeur, aire : Entier', 'Début', '  Écrire "Longueur ?"', '  Lire longueur', '  Écrire "Largeur ?"', '  Lire largeur', '  aire ← longueur × largeur', '  Écrire "Aire = ", aire', 'Fin'),
  stdin: '5 3', expected: 'Longueur ?\nLargeur ?\nAire = 15\n' });

add({ id: 'F02-affect-echange-manuel', features: ['←'],
  refs: ['b1-algo/chapitres/chapitre2.html:143'], adaptation: 'Lire a, b et Écrire a, b ajoutés (harnais)',
  source: L('Lire a // [h]', 'Lire b // [h]', 'temp ← a', 'a ← b', 'b ← temp', 'Écrire a // [h]', 'Écrire b // [h]'),
  stdin: '3 8', expected: '8\n3\n' });

add({ id: 'F03-leq-boucle', features: ['≤', 'TantQue', '; séparateur'],
  refs: ['b1-algo/chapitres/chapitre10.html:81'], adaptation: 'ligne « Si … Alors S ← S + i » remplacée par « S ← S + i » pour isoler ≤ (le Si en ligne est testé en F16)',
  source: L('Lire n', 'S ← 0 ; i ← 1', 'TantQue i ≤ n Faire', '  S ← S + i // [a]', '  i ← i + 1', 'FinTantQue', 'Écrire S'),
  stdin: '6', expected: '21\n' });

add({ id: 'F04-geq-si-sinon-finsi', features: ['≥', 'Si/Sinon/FinSi en bloc'],
  refs: ['b1-algo/chapitres/chapitre3.html:70'], adaptation: 'Lire note ajouté (harnais)',
  source: L('Lire note // [h]', 'Si note ≥ 10 Alors', '  Écrire "Admis"', 'Sinon', '  Écrire "Ajourné"', 'FinSi'),
  stdin: '12', expected: 'Admis\n' });

add({ id: 'F05-neq-div-identifiant-accentue', features: ['≠', 'div', 'identifiant accentué « étapes »'],
  refs: ['b1-algo/chapitres/chapitre5.html:141'], adaptation: 'squelette TantQue valeur ≠ 1 gardé ; corps « valeur ← valeur div 2 » (branche paire de Collatz) pour éviter le Si en ligne (testé en F16)',
  source: L('Lire valeur', 'étapes ← 0', 'TantQue valeur ≠ 1 Faire', '  valeur ← valeur div 2 // [a]', '  étapes ← étapes + 1', 'FinTantQue', 'Écrire étapes'),
  stdin: '8', expected: '3\n' });

add({ id: 'F06-moins-unicode-sortirdeboucle-base0', features: ['− (U+2212)', 'SortirDeBoucle', 'Tableau t[100] (compat. base 0)', 'Lire t[i]'],
  refs: ['b1-algo/chapitres/chapitre6.html:72', 'b1-algo/chapitres/chapitre6.html:109'], adaptation: 'Lire cible et Écrire trouve ajoutés (harnais) ; les deux blocs sont concaténés',
  source: L('Tableau t[100] : Entiers', 'Lire n', 'Pour i de 0 à n−1 Faire', '  Lire t[i]', 'FinPour', 'Lire cible // [h]', 'trouve ← −1', 'Pour i de 0 à n−1 Faire', '  Si t[i] = cible Alors', '    trouve ← i', '    SortirDeBoucle', '  FinSi', 'FinPour', 'Écrire trouve // [h]'),
  stdin: '5\n4 8 15 16 23\n15', expected: '2\n' });

add({ id: 'F07-tableau-1-a-n', features: ['Tableau T[1..100]', 'indices 1..n', 'Lire T[i]'],
  refs: ['b1-algo/chapitres/chapitre6.html:72', 'b1-algo/chapitres/chapitre6.html:85', 'b1-algo/chapitres/chapitre9.html:103'], adaptation: 'bloc ch6:72 réécrit en base 1 (convention de ch9:103 et de la prose ch6:85) ; Écrire T[1] / T[n] ajoutés',
  source: L('Tableau T[1..100] : Entiers // [a]', 'Lire n', 'Pour i de 1 à n Faire // [a]', '  Lire T[i] // [a]', 'FinPour', 'Écrire T[1] // [h]', 'Écrire T[n] // [h]'),
  stdin: '3\n10 20 30', expected: '10\n30\n' });

add({ id: 'F08-recherche-dicho-si-en-ligne-chaine', features: ['début/fin comme variables', 'trouvé (accent)', 'Si en ligne + Sinon Si en ligne + Sinon en ligne sans FinSi', 'T[milieu] base 1', 'div', '≤', 'ET NON', ';'],
  refs: ['b1-algo/chapitres/chapitre9.html:103'], adaptation: 'déclaration/lecture du tableau et affichage final ajoutés (harnais) ; les 6 lignes de la recherche sont verbatim',
  dependsOn: ['D-SI-INLINE'],
  source: L('Tableau T[1..100] : Entiers // [h]', 'Lire n // [h]', 'Pour i de 1 à n Faire // [h]', '  Lire T[i] // [h]', 'FinPour // [h]', 'Lire cible // [h]',
    'début ← 1 ; fin ← n ; trouvé ← Faux', 'TantQue début ≤ fin ET NON trouvé Faire', '  milieu ← (début + fin) div 2', '  Si T[milieu] = cible Alors trouvé ← Vrai', '  Sinon Si T[milieu] < cible Alors début ← milieu + 1', '  Sinon fin ← milieu - 1', 'FinTantQue',
    'Si trouvé Alors // [h]', '  Écrire milieu // [h]', 'Sinon // [h]', '  Écrire 0 // [h]', 'FinSi // [h]'),
  stdin: '7\n2 4 6 8 10 12 14\n10', expected: '5\n' });

add({ id: 'F09-sinon-si-deux-mots', features: ['Sinon Si (2 mots) partageant un seul FinSi', '≥'],
  refs: ['b1-algo/chapitres/chapitre3.html:92'], adaptation: 'Lire note ajouté (harnais)',
  source: L('Lire note // [h]', 'Si note ≥ 10 Alors', '  Écrire "Admis"', 'Sinon Si note ≥ 8 Alors', '  Écrire "Rattrapage"', 'Sinon', '  Écrire "Ajourné"', 'FinSi'),
  stdin: '9', expected: 'Rattrapage\n' });

add({ id: 'F10-sinonsi-un-mot', features: ['SinonSi (1 mot, alias)', '≥'],
  refs: ['b1-algo/chapitres/chapitre3.html:92'], adaptation: 'VARIANTE : « Sinon Si » écrit « SinonSi ». Cette graphie est ABSENTE du cours (0 occurrence dans b1-algo/) ; fixture d\'alias demandé par le brief',
  source: L('Lire note // [h]', 'Si note ≥ 10 Alors', '  Écrire "Admis"', 'SinonSi note ≥ 8 Alors // [a]', '  Écrire "Rattrapage"', 'Sinon', '  Écrire "Ajourné"', 'FinSi'),
  stdin: '5', expected: 'Ajourné\n' });

add({ id: 'F11-selon-faire-finselon', features: ['Selon … Faire … FinSelon', 'liste « 6, 7 : »', 'Sinon en ligne'],
  refs: ['b1-algo/chapitres/chapitre3.html:114'], adaptation: 'Lire jour ajouté (harnais). Le cours n\'emploie PAS le mot « Cas » : la forme réelle est « v : instruction »',
  source: L('Lire jour // [h]', 'Selon jour Faire', '  1 : Écrire "Lundi"', '  2 : Écrire "Mardi"', '  6, 7 : Écrire "Week-end"', '  Sinon Écrire "Autre jour"', 'FinSelon'),
  stdin: '7', expected: 'Week-end\n' });

add({ id: 'F12-matrice-declaration-1-L-1-C', features: ['Tableau T[1..L, 1..C]', 'Lire T[i, j]', 'Écrire "T[", i, ",", j, "] = " (concaténation)'],
  refs: ['b1-algo/chapitres/chapitre8.html:70'], adaptation: 'Lire L, C et Écrire T[L, C] ajoutés (harnais)',
  dependsOn: ['D-ECRIRE'],
  source: L('Lire L, C // [h]', 'Tableau T[1..L, 1..C] : Entiers', 'Pour i de 1 à L Faire', '  Pour j de 1 à C Faire', '    Écrire "T[", i, ",", j, "] = "', '    Lire T[i, j]', '  FinPour', 'FinPour', 'Écrire T[L, C] // [h]'),
  stdin: '2 2\n1 2\n3 4', expected: 'T[1,1] = \nT[1,2] = \nT[2,1] = \nT[2,2] = \n4\n' });

add({ id: 'F13-matrice-acces-T-i-j-antidiagonale', features: ['T[i, j] en lecture et écriture', 'T[i, n + 1 - i]', 'Tableau T[1..n, 1..n]'],
  refs: ['b1-algo/chapitres/chapitre8.html:343', 'b1-algo/chapitres/chapitre8.html:70'], adaptation: 'anti-diagonale de la QCM ch8:343 (colonne n + 1 - i) ; remplissage et somme ajoutés (harnais)',
  source: L('Lire n // [h]', 'Tableau T[1..n, 1..n] : Entiers // [a]', 'Pour i de 1 à n Faire // [h]', '  Pour j de 1 à n Faire // [h]', '    T[i, j] ← (i − 1) × n + j // [h]', '  FinPour // [h]', 'FinPour // [h]', 'S ← 0 // [h]', 'Pour i de 1 à n Faire // [h]', '  S ← S + T[i, n + 1 - i] // [a]', 'FinPour // [h]', 'Écrire S // [h]'),
  stdin: '3', expected: '15\n' });

add({ id: 'F14-echanger-tri-selection', features: ['Échanger a et b', 'debut comme nom de variable', 'n−1 / n−2', 'Si en ligne', 'Pour debut de 0 à n−2'],
  refs: ['b1-algo/chapitres/chapitre6.html:124', 'b1-algo/chapitres/chapitre6.html:72'], adaptation: 'bloc ch6:124 verbatim ; déclaration/lecture/affichage ajoutés (harnais)',
  dependsOn: ['D-SI-INLINE'],
  source: L('Tableau t[100] : Entiers // [h]', 'Lire n // [h]', 'Pour i de 0 à n−1 Faire // [h]', '  Lire t[i] // [h]', 'FinPour // [h]',
    'Pour debut de 0 à n−2 Faire', '  imin ← debut', '  Pour i de debut+1 à n−1 Faire', '    Si t[i] < t[imin] Alors imin ← i', '  FinPour', '  Échanger t[debut] et t[imin]', 'FinPour',
    'Pour i de 0 à n−1 Faire // [h]', '  Écrire t[i] // [h]', 'FinPour // [h]'),
  stdin: '5\n5 2 8 1 9', expected: '1\n2\n5\n8\n9\n' });

add({ id: 'F15-procedure-parametre-appel', features: ['Procédure … FinProcédure', 'paramètre', 'appel en instruction', 'Fonction avec ×', 'Écrire "-" (sans saut de ligne)'],
  refs: ['b1-algo/chapitres/chapitre7.html:70'], adaptation: 'bloc verbatim ; programme principal (Début/Lire n/Écrire carre(n)/AfficherLigne(n)/Fin) ajouté (harnais)',
  dependsOn: ['D-NOLF'],
  source: L('Fonction carre(n : Entier) : Entier', '  Retourner n × n', 'FinFonction', '', 'Procédure AfficherLigne(n : Entier)', '  Pour i de 1 à n Faire', '    Écrire "-" (sans saut de ligne)', '  FinPour', '  Écrire "" // saut de ligne', 'FinProcédure', '',
    'Début // [h]', '  Lire n // [h]', '  Écrire carre(n) // [h]', '  AfficherLigne(n) // [h]', 'Fin // [h]'),
  stdin: '5', expected: '25\n-----\n' });

add({ id: 'F16-si-en-ligne-sans-finsi', features: ['Si c Alors instruction (même ligne, sans FinSi)', 'mod', '≤', ';'],
  refs: ['b1-algo/chapitres/chapitre10.html:81'], adaptation: 'aucune (bloc verbatim)',
  dependsOn: ['D-SI-INLINE'],
  source: L('Lire n', 'S ← 0 ; i ← 1', 'TantQue i ≤ n Faire', '  Si i mod 2 = 0 Alors S ← S + i', '  i ← i + 1', 'FinTantQue', 'Écrire S'),
  stdin: '6', expected: '12\n' });

add({ id: 'F17-accents-mots-cles-et-types', features: ['Début', 'Écrire', 'Réel / Chaîne / Booléen', 'chaîne "Aïcha"'],
  refs: ['b1-algo/chapitres/chapitre2.html:70'], adaptation: 'déclarations verbatim ; Début…Fin et affectations/affichages ajoutés (harnais)',
  source: L('Variable age : Entier', 'Variable moyenne : Réel', 'Variable nom : Chaîne', 'Variable admis : Booléen', 'Début // [h]', '  age ← 20 // [h]', '  moyenne ← 12.5 // [h]', '  nom ← "Aïcha" // [h]', '  admis ← Vrai // [h]', '  Écrire nom // [h]', '  Écrire age // [h]', '  Écrire moyenne // [h]', 'Fin // [h]'),
  stdin: '', expected: 'Aïcha\n20\n12.5\n' });

// nettoyage d'un libellé accidentel
F.forEach(f => { f.features = f.features.filter(x => x !== '× ? non'); });
fs.writeFileSync(__dirname + '/pseudo_fixtures.json', JSON.stringify({
  generated: 'gen_fixtures.js', engine: 'assets/js/engines/pseudo-code-engine.js',
  note: 'expected = sortie EXACTE visée (cours = référence). D-ECRIRE / D-SI-INLINE / D-NOLF = décisions d\'arbitrage listées dans T1_moteur_monaco.md.',
  fixtures: F }, null, 2) + '\n');
console.log(F.length + ' fixtures');

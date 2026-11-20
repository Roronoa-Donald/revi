# Audit du cours : `assembleur` — Architecture & Programmation en Assembleur (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `assembleur`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/assembleur.js`)

| ID | Ch. | Niv. | Langage | Titre | Format | Tests | Exécution Solution | Starter vide | Anomalies détectées |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `asm2-c1-e1` | 1 | `n1` | `analyse` | Masquage binaire & opérations logiques (AND, OR, XOR) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `asm2-c1-e2` | 1 | `n1` | `analyse` | Décodage du Complément à 2 (8 bits & 16 bits) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Tutoiement dans `hints[0..1]` (`soustrais`) |
| `asm2-c1-e3` | 1 | `n2` | `analyse` | Décalages logiques & arithmétiques (SHL, SHR, SAR) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Tutoiement + syntaxe Python (`>> n`, `& 0xFF`) dans `hints[1]` |
| `asm2-c2-e1` | 2 | `n1` | `analyse` | Décomposition des sous-registres x86_64 (RAX..AL) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | **Indices Python incohérents** (`int(val_hex, 16)`, `{:016X}`) + brief tronqué |
| `asm2-c2-e2` | 2 | `n1` | `analyse` | Simulateur d'ALU 8 bits & Drapeaux d'état (ZF, CF, SF) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Coquille dans `brief` (`chaque cas..255)`) |
| `asm2-c2-e3` | 2 | `n2` | `analyse` | Détection du débordement signé (Overflow Flag OF) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Formule LaTeX brute `$A - B$` non rendue dans le brief |
| `asm2-c3-e1` | 3 | `n1` | `analyse` | Configuration des broches GPIO AVR (DDRB & PORTB) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Tutoiement + code Python (`bit_ddr == 1`) dans `hints` |
| `asm2-c3-e2` | 3 | `n1` | `analyse` | Gestion de l'Endianness (Little-Endian vs Big-Endian) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `asm2-c3-e3` | 3 | `n2` | `analyse` | Calcul d'adresse physique en mode réel x86 (Segment:Offset) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Phrase tronquée dans `brief` (`chaque cas. 0x07C0;0x0000 ).`) |
| `asm2-c4-e1` | 4 | `n1` | `analyse` | Décodeur de directives de données NASM (db, dw, dd, dq) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Tutoiement (`Concatène`) dans `hints[2]` |
| `asm2-c4-e2` | 4 | `n1` | `analyse` | Résolution d'adresses virtuelles de sections ELF | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `asm2-c4-e3` | 4 | `n2` | `analyse` | Alignement mémoire & calcul de Padding (Directive ALIGN) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `asm2-c5-e1` | 5 | `n1` | `analyse` | Simulateur d'instructions MOV entre registres | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | **Indices 100 % Python** (`reg = {"EAX": 0...}`, `int(source)`) + brief tronqué |
| `asm2-c5-e2` | 5 | `n1` | `analyse` | Calcul d'adresse effective LEA (Base + Index * Scale + Disp) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | RAS |
| `asm2-c5-e3` | 5 | `n2` | `analyse` | Exécuteur d'opérations arithmétiques x86 | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | LaTeX brut `$EAX = -EAX$` dans `brief` |
| `asm2-c6-e1` | 6 | `n1` | `analyse` | Simulateur de pile x86 (PUSH & POP avec pointeur ESP) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | Phrase tronquée dans `brief` (`chaque cas. PUSH 10, PUSH 20... ).`) |
| `asm2-c6-e2` | 6 | `n1` | `analyse` | Évaluateur de sauts conditionnels x86 (CMP & Jcc) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | LaTeX brut `$A - B$`, `$A \ge B$` dans `brief` |
| `asm2-c6-e3` | 6 | `n2` | `analyse` | Modélisateur de cadre de pile (Stack Frame cdecl) | `[Cas N]` | 4 | PASS (4/4) | Rejeté (0/4) | F-strings Python `{4 + 4*k}` dans `hints[1..2]` |

### Zoom sur les exercices défectueux (conversion automatique Python → `analyse` bâclée)
1. **Phrases mutilées par un remplacement regex dans les `brief` (`asm2-c2-e1`, `asm2-c2-e2`, `asm2-c3-e3`, `asm2-c5-e1`, `asm2-c6-e1`)** :
   - Lors de la migration automatisée des exercices de `python` vers `analyse`, l'expression qui décrivait le format `stdin` (ex. *« L'entrée est au format... (ex. 0x07C0;0x0000) »*) a été remplacée mécaniquement par *« Analysez les paramètres du problème pour chaque cas. »*, laissant la fin de l'ancienne parenthèse orpheline : `Analysez les paramètres du problème pour chaque cas. 0x07C0;0x0000 ).` (`server/exercises/assembleur.js:144, 156, 204, 252, 288`).
2. **Indices (`hints`) prescrivant du code Python pour un exercice `analyse` (`asm2-c2-e1`, `asm2-c5-e1`, `asm2-c6-e3`)** :
   - Dans `asm2-c5-e1` (`server/exercises/assembleur.js:256`), l'étudiant doit simplement écrire `EAX=10 EBX=20 ECX=10 EDX=20` sous `[Cas 1]`. Or les 3 indices lui disent : *« 1. Initialisez un dictionnaire reg = {"EAX": 0, "EBX": 0, "ECX": 0, "EDX": 0}. 2. Découpez la ligne par point-virgule... 3. Si la source est dans reg, utilise sa valeur, sinon convertis-la en entier avec int(source). »*

---

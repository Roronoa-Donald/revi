# Audit du cours : `assembleur` — Architecture & Programmation en Assembleur (B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `assembleur`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Numération, Représentation des Données & Logique Binaire (`server/content/assembleur/chapitre1.js`, 300 lignes)
- **Structure** : 5 objectifs, 5 sections (incluant un simulateur/traceur interactif x86-16 en section 5), 5 pièges, 6 flashcards, 8 questions QCM.
- **Audit QCM Ch.1** : 8 questions à 4 choix (`dist=[2, 2, 2, 2]`), biais strict 2/8 (25,0 %), mais **7/8 (87,5 %) ex-aequo**.

### Chapitre 2 — Architecture du Processeur, Registres & Drapeaux d'État (`server/content/assembleur/chapitre2.js`, 294 lignes)
- **Structure** : 5 objectifs, 5 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Explique parfaitement la différence critique entre `CF` (retenue non signée) et `OF` (débordement signé en complément à 2), ainsi que le comportement particulier d'une écriture 32 bits (`MOV EAX, ...`) qui met à zéro les bits 32..63 de `RAX`.
- **Audit QCM Ch.2** : 8 questions (`dist=[2, 2, 2, 2]`), biais strict **4/8 (50,0 %)**.

### Chapitre 3 — Mémoires, Bus & Architectures (Von Neumann vs Harvard, AVR / x86) (`server/content/assembleur/chapitre3.js`, 278 lignes)
- **Structure** : 5 objectifs, 5 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Très forte valeur ajoutée pour les étudiants du Collège de Paris Supérieur dont l'examen porte à la fois sur l'ATmega328P (Arduino Uno) et sur x86.
- **Audit QCM Ch.3** : 8 questions (`dist=[2, 2, 2, 2]`), biais strict **4/8 (50,0 %)**, ex-aequo **6/8 (75,0 %)**.

### Chapitre 4 — Chaîne de Production Logicielle (Assembleur, ELF, Linker & Débogueur) (`server/content/assembleur/chapitre4.js`, 293 lignes)
- **Structure** : 5 objectifs, 5 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Couvre très clairement la différence entre `.data` et `.bss` (qui n'occupe pas d'octets dans le fichier ELF sur disque) et les outils d'inspection (`objdump`, `readelf`, `nm`, `gdb`).
- **Audit QCM Ch.4** : 8 questions (`dist=[2, 2, 2, 2]`), **biais strict 6/8 (75,0 %)**.

### Chapitre 5 — Jeu d'Instructions x86/AVR, Transferts & Modes d'Adressage (`server/content/assembleur/chapitre5.js`, 280 lignes)
- **Structure** : 5 objectifs, 5 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Excellente comparaison entre `MOV EAX, [EBX+ECX*4+8]` (déréférencement mémoire) et `LEA EAX, [EBX+ECX*4+8]` (calcul d'adresse pur en un cycle sans accès RAM ni modification d'`EFLAGS`).
- **Audit QCM Ch.5** : 8 questions (`dist=[2, 2, 2, 2]`), biais strict 4/8 (50,0 %), **7/8 (87,5 %) ex-aequo**.

### Chapitre 6 — Branchements, Pile d'Exécution, Fonctions & Appels Système (`server/content/assembleur/chapitre6.js`, 354 lignes)
- **Structure** : 5 objectifs, 6 sections, 5 pièges, 6 flashcards, 8 questions QCM.
- **Qualité pédagogique** : Compare avec précision le prologue/épilogue `cdecl` 32 bits (`push ebp; mov ebp, esp`) et l'ABI 64 bits System V, ainsi que les syscalls Linux.
- **Audit QCM Ch.6** : 8 questions (`dist=[2, 2, 2, 2]`), biais strict 4/8 (50,0 %), **6/8 (75,0 %) ex-aequo**.

---

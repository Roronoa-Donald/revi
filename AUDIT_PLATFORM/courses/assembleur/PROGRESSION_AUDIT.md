# Audit du cours : `assembleur` — Architecture & Programmation en Assembleur (B2) — Audit de la Progression Pédagogique
> **Navigation Cours `assembleur`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## PROGRESSION_AUDIT
- **Continuité B1 (`b1-architecture`) → B2 (`assembleur`)** :
  - En B1 (`b1-architecture`), l'apprenant voit les bases de la numération, l'algèbre de Boole et les composants matériels.
  - Le cours B2 `assembleur` approfondit méthodiquement la programmation bas niveau en 6 chapitres très charpentés (278 à 354 lignes par fichier source) :
    - Ch.1 : Numération, complément à 2, masquage bit à bit (`AND`, `OR`, `XOR`), décalages logiques vs arithmétiques (`SHL`, `SHR`, `SAR`) et traceur x86-16.
    - Ch.2 : Modèle de Von Neumann, cycle Fetch-Decode-Execute, hiérarchie des sous-registres x86_64 (`RAX`/`EAX`/`AX`/`AH`/`AL` avec remise à zéro des 32 bits hauts lors d'une écriture dans `EAX`), pointeurs `RIP`/`RSP`/`RBP` et drapeaux `EFLAGS` (`ZF`, `CF`, `SF`, `OF`).
    - Ch.3 : Von Neumann vs Harvard, les 3 mémoires de l'ATmega328P (32 Ko Flash, 2 Ko SRAM, 1 Ko EEPROM), registres GPIO AVR (`DDRx`, `PORTx`, `PINx`), Little-Endian vs Big-Endian et adressage réel 20 bits `Segment:Offset`.
    - Ch.4 : Chaîne de compilation (`cpp`, `cc1`, `as`, `ld`), cross-compilation, anatomie d'un exécutable ELF (`.text`, `.rodata`, `.data`, `.bss`), directives NASM (`db`, `dw`, `dd`, `dq`, `resb`, `equ`) et alignement mémoire (`ALIGN`).
    - Ch.5 : Règle d'or x86 (pas de transfert mémoire-à-mémoire dans `MOV`), les 5 modes d'adressage x86 (`[Base + Index * Scale + Disp]`), instruction `LEA`, arithmétique x86 et équivalents AVR (`LDI`, `LDS`, `STS`, `IN`, `OUT`).
    - Ch.6 : Comparaison `CMP` et sauts conditionnels signés (`JL`/`JG`) vs non signés (`JB`/`JA`), pile `PUSH`/`POP`, conventions d'appel `cdecl` (32 bits) vs System V AMD64 ABI (64 bits : `RDI`, `RSI`, `RDX`, `RCX`, `R8`, `R9`), cadre de pile (`Stack Frame`) et appels système Linux (`int 0x80` vs `syscall`).
- **Contrôle d'accès (`free`)** : Proprement configuré (`free: true` sur Ch.1, `free: false` explicite sur Ch.2 à Ch.6).

---

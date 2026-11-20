# Audit du cours : b1-robotique — Club de Robotique — programmer, simuler, contrôler (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-robotique`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

Supports bruts inspectés dans `/home/rd/Desktop/proba_archives_raw/cours B1 IT/CLUB DE ROBOTIQUE/` (3 fichiers PDF) :
1. **`seance_tp_club_robotique_v2.pdf`** (7 pages)
2. **`logique.pdf`** (9 pages, Didier Müller, janv. 2023)
3. **`ARDUINO_Exercices d'Applications.pdf`** (20 pages, ETC School — inspecté visuellement page par page)

| Comparaison | Éléments précis constatés |
|---|---|
| **Manquants majeurs** | • **`seance_tp_club_robotique_v2.pdf`** : codage réel C/C++/MicroPython, TP complet C5 **Multiplexeur 2:1 et 4:1**, TP C6 **Bascule SR / cellule RAM 1 bit**, projet P6 menu interactif CRUD, attaque par force brute du chiffre de César, TP matériel T1 (LED + résistance 220 Ω), T2 (bouton-poussoir + pull-down 10 kΩ), HC-SR04 (`pulseIn`, `0.034/2`) et buzzer `tone()`.<br>• **`logique.pdf`** : propriétés de l’algèbre de Boole (associativité, distributivité, absorption, lois de De Morgan), **tableaux de Karnaugh** (tore 2–4 variables), synthèse d’équations de circuits logiques (exercices 5.1 à 5.9).<br>• **`ARDUINO_Exercices d'Applications.pdf`** : schémas Fritzing réels, résistance de protection LED 220 Ω, `INPUT_PULLUP`, ADC 10 bits + potentiomètre ($V = x \times 5/1023$), afficheur 7 segments anode vs cathode commune, buzzer actif vs passif, photorésistance + PWM `analogWrite`, servomoteur `Servo.h` / `map()`, écran LCD 1602A `LiquidCrystal.h`, capteur ultrason $d = \text{durée}/58{,}8$. |
| **Ajouts non sourcés** | • Chapitre 3 : test de primalité jusqu’à $\sqrt{x}$ (`rb-c3-e2`).<br>• Chapitre 4 : tri à bulles formel et recherche dichotomique (`rb-c4-e3`).<br>• **`pages.js` (L276, 291, 353–371, 498–555)** : analyse cinématique MGD manipulateur 2-DOF ($L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)$), couple moteur et puissance mécanique $P = C\omega$ ($120\text{ tr/min} \to 25{,}13\text{ W}$), codeur optique 1024 impulsions, erreur statique $K_p/K_i$, réglage **PID Ziegler-Nichols**, Safe Torque Off et **AMDEC** — totalement absents des 3 PDF sources. |
| **Déformations** | • La syntaxe MicroPython/Python des exemples a été corrompue par substitution automatique (`donnees_capteur`, `donnees_actionneur`, `l’extraction des champs`, `l’étude de cas comporte`, `de manière méthodique`).<br>• `rb-c1-e3 Q3` déforme le formatage Python `:.2f` en exigeant une virgule française. |

---

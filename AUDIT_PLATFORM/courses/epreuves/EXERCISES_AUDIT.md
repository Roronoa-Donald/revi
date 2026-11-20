# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `epreuves` (Examens & Épreuves B2 2024/2025) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `epreuves`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Anomalie critique n°1 — Les 8 éditeurs Monaco ont la solution complète pré-remplie dans `data-lab-starter`** :
  - Vérification sur les 8 blocs `<script type="text/plain" data-lab-starter>` de `epreuves/index.html` :
    1. **Probabilités (`L741-758`, Python, 18 lignes)** : fonction `bayes_conditional` complète + appel + `assert round(resultat, 2) == 0.36` + `print("Validation : Calcul conforme au sujet d'examen !")`.
    2. **Recherche Opérationnelle (`L854-879`, Python, 26 lignes)** : énumération complète des sommets + `assert best_coord == (40, 20) and best_z == 2000`.
    3. **CCNA 2 (`L998-1021`, Python, 24 lignes)** : table VLSM complète + boucle de vérification + `print("Validation : Plan d'adressage conforme pour les 4 VLANs !")`.
    4. **Admin VM (`L1120-1138`, Bash, 19 lignes)** : script de diagnostic complet avec `echo "Validation : Script de diagnostic VM exécuté avec succès !"`.
    5. **C# (`L1215-1255`, C#, 41 lignes)** : classes `Produit`, `Ordinateur` et `Main` complètes.
    6. **PHP (`L1326-1364`, PHP, 39 lignes)** : classes `Livre`, `LivreNumerique` et test d'exception complets.
    7. **UML (`L1438-1479`, Python, 42 lignes)** : classes `Matiere`, `Etudiant`, `InscriptionNote` et `assert moyenne_m1 == 14.25`.
    8. **Java (`L1569-1632`, Java, 64 lignes)** : classes `CompteBancaire`, `CompteEpargne` et `Main` complètes.
  - Aucun de ces 8 ateliers n'a d'attribut `data-exercise` ni de suite de tests dans `server/exercises/`. L'étudiant est simple spectateur d'un corrigé pré-écrit.
- **Anomalie critique n°2 — Le score `+10/20` de l'épreuve de code est codé en dur côté client sans aucune exécution (`epreuves/index.html:1656-1663, 1798-1807`)** :
  - Dans le tableau HTML du relevé de notes (`#releveBody`, `L1656-1663`), les 8 lignes ont en dur `<td>Validé</td>` dans la colonne « Épreuve Code ».
  - Dans la fonction JavaScript `renderScores()` (`epreuves/index.html:1797-1807`) :
    ```javascript
    if (state.answered > 0) {
        // Calcul note sur 20 (Partie QCM 10 pts + Partie Code estimée 10 pts au prorata)
        const noteSur20 = Math.min(20, Math.round(((state.correct / sub.qTotal) * 10 + 10) * 10) / 10);
    ```
  - **Conséquence absurde** : le `+ 10` est ajouté inconditionnellement dès qu'une question QCM est cliquée ! Si un étudiant répond **faux à toutes les questions du QCM (`state.correct = 0`)** et ne touche jamais à l'éditeur de code, la formule calcule `(0 * 10 + 10) = 10 / 20`, lui attribue la pastille verte `grade-pass` (`noteSur20 >= 10`) et affiche le statut **`"Admis"`** (`L1805`) ! La branche `'À rattraper'` (`noteSur20 < 10`) est du **code mort inatteignable** puisque `state.correct >= 0` implique toujours `noteSur20 >= 10`.
- **Anomalie n°3 — Biais de longueur extrême dans les 23 QCM d'examen** :
  - Sur les 23 questions QCM de `epreuves/index.html`, la bonne réponse est presque systématiquement la plus longue car elle inclut la justification ou la formule mathématique entre parenthèses dans le libellé même du bouton. En outre, `onclick="checkOption(this, true, ...)"` expose `true` en clair dans le DOM.

---

# Audit du cours : b1-algo — Algorithmique (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-algo`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Algorithmique/`)
Ce dossier dépasse 15 éléments et contient exactement **55 fichiers** :

**Supports de cours, TD et polycopiés (12 fichiers)** :
1. `0003- Corps dun Algorithme-Programme (instructions) - Copie.pdf`
2. `0003- Corps dun Algorithme-Programme (instructions).pdf`
3. `0004- Lecture, Ecriture et Affectation.pdf`
4. `0005- Linstruction de Test Alternatif Simple et Double.pdf`
5. `0005- Linstruction de Test Alternatif Simple et Double.pptx`
6. `0006- Les instructions Itératives (Boucles) - Pour - Tantque - Répéter.pdf`
7. `2- Introduction au Langage Pascal.pdf`
8. `Exercices sur les instructions itératives.pdf`
9. `Introduction à L’Algorithmique.pdf`
10. `SUITE DE TD ALGO.pdf`
11. `SUITE DE TD POUR.pdf`
12. `TAS NIV II.pdf`

**Sous-dossier `EXO ALGORITHMIQUE/` (33 fichiers — exercices TP Pascal compilés)** :
13. `EXO ALGORITHMIQUE/compte_a_rebour.exe`
14. `EXO ALGORITHMIQUE/compte_a_rebour.o`
15. `EXO ALGORITHMIQUE/compte_a_rebour.pas`
16. `EXO ALGORITHMIQUE/compteur_div_nomb_entier.exe`
17. `EXO ALGORITHMIQUE/compteur_div_nomb_entier.o`
18. `EXO ALGORITHMIQUE/compteur_div_nomb_entier.pas`
19. `EXO ALGORITHMIQUE/compteur_i.exe`
20. `EXO ALGORITHMIQUE/compteur_i.o`
21. `EXO ALGORITHMIQUE/compteur_i.pas`
22. `EXO ALGORITHMIQUE/factorielle.exe`
23. `EXO ALGORITHMIQUE/factorielle.o`
24. `EXO ALGORITHMIQUE/factorielle.pas`
25. `EXO ALGORITHMIQUE/ite_somme.pas`
26. `EXO ALGORITHMIQUE/ite_somme2.exe`
27. `EXO ALGORITHMIQUE/ite_somme2.o`
28. `EXO ALGORITHMIQUE/ite_somme2.pas`
29. `EXO ALGORITHMIQUE/moyenn_2.exe`
30. `EXO ALGORITHMIQUE/moyenn_2.o`
31. `EXO ALGORITHMIQUE/moyenn_2.pas`
32. `EXO ALGORITHMIQUE/moyenne.exe`
33. `EXO ALGORITHMIQUE/moyenne.o`
34. `EXO ALGORITHMIQUE/moyenne.pas`
35. `EXO ALGORITHMIQUE/nombre_premier.pas` (0 ligne, fichier vide)
36. `EXO ALGORITHMIQUE/program ite_somme2;.pas`
37. `EXO ALGORITHMIQUE/somme_consecutive.exe`
38. `EXO ALGORITHMIQUE/somme_consecutive.o`
39. `EXO ALGORITHMIQUE/somme_consecutive.pas`
40. `EXO ALGORITHMIQUE/table_multiplication.exe`
41. `EXO ALGORITHMIQUE/table_multiplication.o`
42. `EXO ALGORITHMIQUE/table_multiplication.pas`
43. `EXO ALGORITHMIQUE/valeurs_j_tant_que.exe`
44. `EXO ALGORITHMIQUE/valeurs_j_tant_que.o`
45. `EXO ALGORITHMIQUE/valeurs_j_tant_que.pas`

**Sous-dossier `pratique de pascal/` (10 fichiers — TP & script parasite)** :
46. `pratique de pascal/Factorielle.exe`
47. `pratique de pascal/Factorielle.o`
48. `pratique de pascal/Factorielle.pas`
49. `pratique de pascal/tantque.exe`
50. `pratique de pascal/tantque.o`
51. `pratique de pascal/tantque.pas` (boucle infinie `while true do`)
52. `pratique de pascal/tantque2.exe`
53. `pratique de pascal/tantque2.o`
54. `pratique de pascal/tantque2.pas`
55. `pratique de pascal/noel.py/joyeux_noel.py` (script Python de sapin de Noël animé contenant un texte personnel vulgaire *« et la bite des cadeaux »* — vestige parasite non académique).

### Comparaison Sources brutes vs Cours publié
- **Couverture Ch. 1 à 5** : Les diaporamas de James ADEOLA (`Collège de Paris Supérieur : Département IT, 1ère Année IT (IABD, ASI), 2024-2025`) couvrent **exactement les chapitres 1 à 5** en **Pseudo-code + Pascal** : définition, variables/constantes/types, structure Pascal (`Program`, `uses wincrt`, `Var`, `Begin..End.`), lecture/écriture/affectation, TAS/TAD (`Si..Alors..Sinon`), et boucles (`Pour`, `Tant-que`, `Répéter...Jusqu'à`). Les fiches de TD (`SUITE DE TD ALGO.pdf` 1–18, `TAS NIV II.pdf` 19–38, `SUITE DE TD POUR.pdf` 1–50, `Exercices sur les instructions itératives.pdf` 1–20) fournissent de nombreux exercices classiques bien repris dans le cours (mention au bac, année bissextile, factorielle, table de multiplication, somme des chiffres, Syracuse, nombres premiers, recherche).
- **Écart majeur 1 — Chapitres 6 à 10 intégralement hors supports archivés** : Aucun support PDF, PPTX ou `.pas` du dossier `Algorithmique/` ne traite des tableaux 1D (Ch. 6), des fonctions/procédures (Ch. 7), des matrices/chaînes (Ch. 8), des tris/dichotomie/récursivité (Ch. 9) ni de la complexité (Ch. 10) — seuls quelques exercices avancés de `SUITE DE TD POUR.pdf` (ex. 41 bulletin, 47 mode) effleuraient des données multiples. Tout le bloc Ch. 6–10 est une extension éditoriale autonome.
- **Écart majeur 2 — Introduction de Python 3 absente des supports** : Les supports de cours enseignent **exclusivement le couple Pseudo-code + Pascal** (`2- Introduction au Langage Pascal.pdf` ne mentionne même « Pytho » qu’une fois dans une liste de langages slide 1). Le cours publié a greffé Python 3 partout sans cohérence avec son moteur d’exercices `algo`.

---

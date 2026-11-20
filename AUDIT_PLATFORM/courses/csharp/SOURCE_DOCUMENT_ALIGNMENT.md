# Audit du cours : `csharp` — C# B2 — POO Moderne, LINQ & Programmation Asynchrone .NET (B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `csharp`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT
- **Aucun support de cours brut dédié dans `proba_archives_raw/`** : Le cours a été intégralement rédigé de manière synthétique (sources déclarées : Microsoft Learn, ECMA-334, Jon Skeet, Jeffrey Richter).
- **Comparaison avec l'épreuve officielle B2 (`epreuves/Recueil_Epreuves_2024_2025.pdf`, p. 12-13, L724-820)** :
  - L'examen officiel **UE : Programmation C#** (Collège de Paris Supérieur, Session 2024/2025, Mme AGBEGNAN, classe B2-B-IT, durée 3h) comporte deux exercices :
    1. **Exercice 1 (5 pts)** : Écrire un programme C# demandant à l'utilisateur de saisir un nom d'utilisateur (`ESP_Etudiant_B2_IT`) et un mot de passe (`Examen@2024@2025`) et affichant `"Acces autorise."` ou `"Nom d'utilisateur ou mot de passe incorrect."`.
    2. **Exercice 2 (15 pts) — Mise en application de la POO en programmation C# : Héritage** : Concevoir pour la société *IP tech* une classe de base `Appareil` (`Nom`, `Marque`, `Modele`, `AnneeAchat`, méthodes `AfficherDetails()` et `CalculerAge()`), deux classes dérivées `Ordinateur` (`Processeur`, `RAM`, `Stockage`, redéfinition de `AfficherDetails()`) et `Imprimante` (`Technologie`, `Couleur`, redéfinition de `AfficherDetails()`), puis dans `Main` créer une `List<Appareil>` de 4 appareils (2 ordinateurs, 2 imprimantes) et les parcourir pour afficher leurs détails.
  - **Constat de divergence** : Alors que l'examen B2 évalue les bases concrètes (saisie `Console.ReadLine`, classe de base `Appareil`, propriétés, constructeurs, héritage `virtual`/`override`, `List<Appareil>`), le cours `csharp` ne consacre aucun exercice à l'écriture réelle d'une hiérarchie de classes C# et noie l'étudiant sous des parseurs de texte STDIN et des concepts avancés (machine à états Roslyn, `BigInteger`, CIL/MSIL).

# Audit du cours : `erp-si` — ERP & Systèmes d'Information (B2) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `erp-si`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## EXERCISES_AUDIT

### Tableau exhaustif des 18 exercices (`server/exercises/erp-si.js`)

| ID | Ch. | Niv. | Lang. | Format | Titre | Sol. passe | Verdict pédagogique |
| :--- | :-: | :-: | :-: | :---: | :--- | :-: | :--- |
| `erp2-c1-e1` | 1 | `n1` | `analyse` | `[Question N]` (6) | L'inventaire des composantes du SI chez MécaPrécis | 6/6 | **Excellent** (étude de cas PME réaliste) |
| `erp2-c1-e2` | 1 | `n2` | `analyse` | `[Cas N]` (3) | Détection des silos de données | 3/3 | **Défectueux** (vestige Python JSON transformé en grille `[Cas N]`) |
| `erp2-c1-e3` | 1 | `n3` | `analyse` | `[Cas N]` (3) | Calcul du coût total de possession (TCO) | 3/3 | **Moyen** (vestige Python à 6 entiers par cas, takeaway robotique) |
| `erp2-c2-e1` | 2 | `n1` | `analyse` | `[Question N]` (6) | Le circuit de validation des demandes d'achat chez Navalis | 6/6 | **Excellent** (test pertinent des bornes incluses 500 € et 5 000 €) |
| `erp2-c2-e2` | 2 | `n2` | `analyse` | `[Question N]` (6) | Le robot RPA du contrôle de factures de Solivac | 6/6 | **Très bon** (contrôle arithmétique HT/TTC et détection d'écart OCR) |
| `erp2-c2-e3` | 2 | `n3` | `analyse` | `[Question N]` (6) | Le cycle de vie des commandes du site Marin et Fils | 6/6 | **Excellent** (machine à états BPMN très claire) |
| `erp2-c3-e1` | 3 | `n1` | `analyse` | `[Question N]` (6) | Du spaghetti au bus : les interfaces de la clinique Saint-Paul | 6/6 | **Excellent** (comparaison $N(N-1)/2$ vs $N$ et cas limite $N=2$) |
| `erp2-c3-e2` | 3 | `n2` | `analyse` | `[Cas N]` (3) | Mappage de message pivot EDI / JSON | 3/3 | **Critique** (demande `json.dumps(..., sort_keys=True)` et donne du code Python en indice pour une grille `[Cas N]` !) |
| `erp2-c3-e3` | 3 | `n3` | `analyse` | `[Cas N]` (3) | Pipeline ETL : Déduplication de flux | 3/3 | **Critique** (demande `.upper()`, `.lower()`, `json.dumps` et `lambda` Python dans une grille `[Cas N]` !) |
| `erp2-c4-e1` | 4 | `n1` | `analyse` | `[Question N]` (6) | Le rapprochement à trois voies d'Aquaterre | 6/6 | **Excellent** (analyse concrète BC / BR / Facture) |
| `erp2-c4-e2` | 4 | `n2` | `analyse` | `[Question N]` (6) | Remise volume et marge chez SportOuest | 6/6 | **Excellent** (paliers de remise, CA HT, marge brute et taux) |
| `erp2-c4-e3` | 4 | `n3` | `analyse` | `[Question N]` (6) | Les besoins nets de la table RE-450 chez Boisvert | 6/6 | **Excellent** (calcul MRP complet avec lotissement par 50) |
| `erp2-c5-e1` | 5 | `n1` | `analyse` | `[Question N]` (6) | L'écriture d'achat de la société Brumaire | 6/6 | **Excellent** (vérification partie double 607 / 44566 / 401) |
| `erp2-c5-e2` | 5 | `n2` | `analyse` | `[Question N]` (6) | La valorisation du stock de résine au PMP | 6/6 | **Excellent** (recalcul PMP sur 2 entrées puis valorisation de sortie) |
| `erp2-c5-e3` | 5 | `n3` | `analyse` | `[Question N]` (6) | La commande économique de lave-linge chez Delmas | 6/6 | **Excellent** (application pas à pas de la formule de Wilson) |
| `erp2-c6-e1` | 6 | `n1` | `analyse` | `[Question N]` (6) | SaaS ou on-premise : le choix de la PME Textura | 6/6 | **Excellent** (comparaison TCO 6 ans CAPEX vs OPEX) |
| `erp2-c6-e2` | 6 | `n2` | `analyse` | `[Question N]` (6) | La matrice des risques du projet ERP de Ferrovia | 6/6 | **Très bon** (cotation $P \times I$ et classification par seuils) |
| `erp2-c6-e3` | 6 | `n3` | `analyse` | `[Question N]` (6) | L'urbanisation du SI du groupe Verlaine | 6/6 | **Excellent** (bilan chiffré de décommissionnement et bus ESB) |

### Analyse détaillée des 4 exercices problématiques (`erp2-c1-e2`, `erp2-c1-e3`, `erp2-c3-e2`, `erp2-c3-e3`)
- Dans `erp2-c3-e2` (`server/exercises/erp-si.js:375-415`) et `erp2-c3-e3` (`server/exercises/erp-si.js:416-456`), l'exercice est évalué par le moteur `analyse` (comparaison de texte statique sous `[Cas 1]`, `[Cas 2]`, `[Cas 3]`), mais l'énoncé et les indices sont restés ceux d'un exercice de programmation Python :
  - `erp2-c3-e2` (L384, L400-404) : *« Affichez le dictionnaire pivot sérialisé en JSON compact trié (`json.dumps(..., sort_keys=True)`). »* ; Indices : *« `Itère sur message.get("lignes", []).` »*, *« `total_ht = round(sum(ligne["qte"] * ligne["prix"] for ligne in lignes), 2).` »*.
  - `erp2-c3-e3` (L424-426, L441-445) : *« 2. Passez la valeur du champ `nom` en majuscules (`.upper()`). 3. Normalise l’email en minuscules (`.lower()`). Affichez la liste finale dédupliquée, triée par ordre alphabétique de l’email, avec `json.dumps(..., sort_keys=True)`. »* ; Indices : *« `Utilisez un dictionnaire indexé par email.lower().` »*, *« `Extrayez les valeurs et trie la liste résultante avec sorted(..., key=lambda c: c["email"]).` »*.
- L'apprenant ne peut pas exécuter de Python dans cet éditeur (`data-language="analyse"`) : s'il écrit le script Python demandé par les indices, le runner `analyse` cherche les blocs `[Cas 1]`... et rejette sa réponse ! Il est obligé de formater manuellement des chaînes JSON avec espaces après `:` et `,` exactement comme `json.dumps`.

---

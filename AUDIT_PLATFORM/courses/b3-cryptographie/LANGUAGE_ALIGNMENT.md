# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cryptographie` — Alignement Enseignement ↔ Pratique ↔ Évaluation & Monaco
> **Navigation Cours `b3-cryptographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · **5. Alignement Langage** · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 5: LANGUAGE_ALIGNMENT

### Matrice d'alignement Langage & Environnement

| Dimension | Ce qui est enseigné / promis | Ce qui est configuré dans le produit | Constat d'alignement |
|---|---|---|---|
| **Langage / Outil enseigné dans le cours** | Formules mathématiques / pseudo-code (`C = (a * P + b) mod 26`, `C_i = E_K(P_i ^ C_{i-1})`), structures X.509/TLS. **0 commande CLI `openssl`** dans les 6 chapitres. | Le bouton d'accueil ([accueil.js:35](file:///home/rd/Desktop/proba/server/content/b3-cryptographie/pages/accueil.js#L35)) promet un **`Bac à sable OpenSSL & Études de Cas`**. | **RUPTURE (`LANG-C17-01`)** : OpenSSL est promis sur la page d'accueil et injecté dans `data-stdin` de `atelier.html`, mais jamais enseigné dans les chapitres ni exécutable dans l'atelier. |
| **Langage évalué dans les 18 exercices** | `b3-cryptographie.js:42` : `18 exercices interactifs de code de manière méthodique` ; `accueil.js:41` : `18 Exercices de code exécutables` ; `exercices.html:181` : `Répertoire des Exercices de Programmation & Code Labs`. | `"language": "analyse"` sur les **18/18 exercices** ([server/exercises/b3-cryptographie.js](file:///home/rd/Desktop/proba/server/exercises/b3-cryptographie.js)). | **PROMESSE MENSONGÈRE (`LANG-C17-01`)** : 0 exercice de code exécutable. Les 8 exercices `[Cas N]` sont d'anciens exercices Python convertis en texte fixe (avec reliquats `hashlib.sha256` dans les hints). |
| **Configuration Monaco Editor & Runtime** | `atelier.html` injecte `data-stdin="openssl dgst -sha256 message.txt\nopenssl rsa -in key.pem -pubout\nopenssl x509 -in cert.crt -text"` ([accueil.js:132](file:///home/rd/Desktop/proba/server/content/b3-cryptographie/pages/accueil.js#L132)). | `data-language="analyse"` dans `atelier.html` et dans les 6 chapitres. `runner.js` compare uniquement des blocs texte `[Cas N]` / `[Question N]` sans jamais appeler Piston ni OpenSSL. | **INCOHÉRENCE TOTALE** : Le champ `data-stdin` contenant des commandes `openssl` est purement décoratif et trompeur ; le runtime `analyse` ignore tout code Python ou Bash/OpenSSL. |

---

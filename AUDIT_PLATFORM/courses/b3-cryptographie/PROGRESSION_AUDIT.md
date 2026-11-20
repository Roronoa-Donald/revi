# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cryptographie` — Audit de la Progression Pédagogique
> **Navigation Cours `b3-cryptographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### 1. Logique et séquencement des 6 chapitres
La progression macroscopique suit l'architecture académique classique d'un cours de cryptographie L3/B3 (inspirée de `PolyCrypto2010.pdf` de M. OGA) :
1. **Chapitre 1** : Fondements (CIA + Non-répudiation, Kerckhoffs, modèles d'attaque COA/KPA/CPA/CCA) et chiffrements historiques (César, Affine, Vigenère, Vernam/OTP, Indice de Coïncidence de Friedman).
2. **Chapitre 2** : Cryptographie symétrique moderne (flux LFSR/ChaCha20, blocs Feistel DES/3DES vs SPN AES, modes ECB/CBC/CTR/GCM, padding PKCS#7 et attaque par oracle de padding).
3. **Chapitre 3** : Fonctions de hachage et MAC (préimage, seconde préimage, collision, paradoxe des anniversaires, Merkle-Damgård vs Éponge Keccak/SHA-3, extension de longueur, HMAC RFC 2104).
4. **Chapitre 4** : Arithmétique modulaire et cryptographie asymétrique (PGCD, Euclide étendu, Bézout, inverse modulaire, indicatrice d'Euler $\varphi(n)$, exponentiation rapide, Diffie-Hellman, RSA, ECC).
5. **Chapitre 5** : Signatures numériques et PKI X.509 (RSA-PSS, ECDSA, Ed25519, hiérarchie Root CA / Intermediate CA / RA, X.509 v3, SAN, Basic Constraints, CRL, OCSP Stapling).
6. **Chapitre 6** : Protocoles sécurisés et transition post-quantique (TLS 1.3 1-RTT vs 0-RTT, suites cryptographiques, PFS, SSHv2, IPsec AH/ESP, algorithmes de Shor et Grover, NIST FIPS 203 ML-KEM et FIPS 204 ML-DSA).

### 2. Sauts conceptuels et inversions de prérequis
- **Inversion entre Chapitre 1 et Chapitre 4 sur l'arithmétique modulaire** :
  - Dès la section 2 du Chapitre 1 ([chapitre1.js:73-77](file:///home/rd/Desktop/proba/server/content/b3-cryptographie/chapitre1.js#L73-L77)) et l'exercice `cr3-c1-e1` ([server/exercises/b3-cryptographie.js:107-111](file:///home/rd/Desktop/proba/server/exercises/b3-cryptographie.js#L107-L111)), l'apprenant doit vérifier $\gcd(a, 26) = 1$, calculer l'inverse modulaire $a^{-1} \bmod 26$ (pour $a=5$ et $a=9$) et déchiffrer un message affine (`REVI`).
  - Pourtant, la méthode de calcul du PGCD par l'algorithme d'Euclide et de l'inverse modulaire par Bézout n'est enseignée qu'au **Chapitre 4** ([chapitre4.js:29-62](file:///home/rd/Desktop/proba/server/content/b3-cryptographie/chapitre4.js#L29-L62)), et l'exercice `cr3-c4-e1` (*Le déchiffrement affine du journal du club*, niveau `n1` du Ch.4) redemande... de calculer $\gcd(4, 26)$, de vérifier $5 \times 21 \bmod 26 = 1$ et de chiffrer/déchiffrer une seule lettre avec le chiffre affine ($a=5, b=8$) ! Il en résulte que `cr3-c1-e1` (Ch.1 `n1`, déchiffrement d'un mot complet par chiffre affine sans qu'on donne l'inverse modulaire dans l'énoncé) est plus difficile que `cr3-c4-e1` (Ch.4 `n1`, où l'inverse $21$ est donné dans l'énoncé pour déchiffrer une seule lettre).
- **Rupture majeure entre la théorie enseignée et les exercices `[Cas N]` issus d'anciens exercices Python** :
  - Les 8 exercices au format `[Cas N]` (`cr3-c1-e1`, `cr3-c1-e2`, `cr3-c1-e3`, `cr3-c5-e1`, `cr3-c5-e2`, `cr3-c5-e3`, `cr3-c6-e1`, `cr3-c6-e2`) sont d'anciens exercices de programmation Python reconvertis mécaniquement en grilles textuelles `analyse`.
  - L'étudiant n'a plus accès à un interpréteur Python dans ces exercices (`language: 'analyse'`), mais on lui demande de produire à la main la sortie exacte que produisait le script Python :
    - Dans `cr3-c1-e3`, compter les fréquences des 26 lettres sur un texte chiffré de 67 lettres, calculer $\sum f_i(f_i-1) / (67 \times 66)$ à **4 décimales exactes** (`0.0751` et `0.0294`) et trier les ex-aequo par ordre alphabétique.
    - Dans `cr3-c5-e1`, calculer `int(hashlib.sha256(text.encode("utf-8")).hexdigest(), 16) % 3233` et `pow(1706, 17, 3233)` sans Python !
    - Dans `cr3-c6-e2`, calculer les **16 premiers caractères hexadécimaux du SHA-256** de `"A1B2:C3D4:x25519"` (`f91a13a53fa8daae`) et de `"NONE:NONE:none"` (`882e45d0b744de68`) à la main !

---

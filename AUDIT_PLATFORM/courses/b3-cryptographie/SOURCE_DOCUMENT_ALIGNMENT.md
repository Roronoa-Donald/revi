# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-cryptographie` — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b3-cryptographie`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SECTION 6: SOURCE_DOCUMENT_ALIGNMENT

### 1. Inventaire des supports originaux (`/home/rd/Desktop/proba_archives_raw/COURS_B3/Semestre II/Cryptographie/`)
Le dossier source contient **6 fichiers** (plus l'archive redondante `Cryptographie.zip` de 9,7 Mo) :
1. **`PolyCrypto2010.pdf`** (`1 168 018 octets`, 216 pages — *Introduction à la cryptographie*, polycopié universitaire complet couvrant chiffrements classiques, DES/AES, fonctions de hachage, arithmétique modulaire, RSA, ElGamal, signatures, certificats).
2. **`crypto.pdf`** (`5 463 097 octets`, 836 pages — ouvrage de référence complet en cryptographie).
3. **`ch_crypto.pdf`** (`3 948 645 octets`, 23 pages — chapitre synthétique sur la cryptographie classique, symétrique, asymétrique et PGP/certificats).
4. **`TP CDPCryptographie-.pdf`** (`105 540 octets`, 2 pages — **Enseignant : M. Djiwa N'tèla OGA**, *Travaux Pratiques : Cryptographie*) :
   - **Objectif officiel du TP** : *« Comprendre et pratiquer les concepts de base de la cryptographie (hachage, chiffrement symétrique et asymétrique) en utilisant des outils en ligne de commande sous Linux. Prérequis : machine virtuelle ou système Linux (Ubuntu/Debian), paquet `openssl` installé. »*
   - **Partie 1** : Fonctions de hachage avec `md5sum`, `sha1sum`, `sha256sum` sur `message.txt`, observation de l'effet avalanche après modification d'un caractère.
   - **Partie 2** : Chiffrement symétrique avec OpenSSL (`openssl enc -aes-256-cbc -in secret.txt -out secret.enc`, déchiffrement avec `openssl enc -aes-256-cbc -d -in secret.enc -out secret_decrypt.txt`, test avec mauvais mot de passe).
   - **Partie 3** : Chiffrement asymétrique RSA avec OpenSSL (`openssl genrsa -out private.pem 2048`, `openssl rsa -in private.pem -pubout -out public.pem`, `openssl pkeyutl -encrypt -inkey public.pem -pubin -in message.txt -out message.rsa`, `openssl pkeyutl -decrypt -inkey private.pem -in message.rsa -out message_decrypt.txt`).
5. **`TD CDP L3 CRYPTOGRAPHIE.docx`** (`15 317 octets`, M. OGA) :
   - 9 questions théoriques et historiques (définition cryptographie/cryptanalyse, chiffre d'Auguste, code de César, services de sécurité, méthode de Kasiski, algorithme symétrique le plus utilisé, avantage de l'asymétrique) + **Exercice pratique** : chiffrer par César (décalage de 3) le texte *« le petit chaperon se promenait dans la foret tout seul »* puis retrouver le clair par décalage inverse.
6. **`CRYPTOGRAPHIE.docx`** (`14 812 octets`) :
   - Questionnaire de recherche générale en sécurité informatique (10 questions : virus, vers, chevaux de Troie, logiciels espions, pirates/hackers, pare-feu, mots de passe, sauvegarde).

### 2. Fidélité et écarts entre les supports originaux et la plateforme

| Élément du support original | Traitement sur la plateforme (`b3-cryptographie`) | Verdict d'alignement |
|---|---|---|
| **Cours théorique (`PolyCrypto2010.pdf`, `ch_crypto.pdf`)** | Très bien synthétisé et modernisé sur les Chapitres 1 à 6 (ajout bienvenu de TLS 1.3, SHA-3, Ed25519 et des standards post-quantiques NIST FIPS 203/204). | **Bonne couverture théorique** |
| **TD officiel de M. OGA (`TD CDP L3 CRYPTOGRAPHIE.docx`)** : César k=3 sur *« le petit chaperon... »* + méthode de Kasiski | La phrase du Petit Chaperon Rouge est reprise en clin d'œil dans l'exemple et le Cas 1 de `cr3-c1-e3` (`LE PETIT CHAPERON ROUGE SE PROMENAIT DANS LA FORET TOUT SEUL ET RENCONTRA LE LOUP`, chiffré en `OH SHWLW...`), et les questions du TD sont couvertes au Chapitre 1. | **Intégré** |
| **TP officiel de M. OGA (`TP CDPCryptographie-.pdf`)** : manipulations Linux `md5sum`, `sha1sum`, `sha256sum`, `openssl enc -aes-256-cbc`, `openssl genrsa`, `openssl rsa -pubout`, `openssl pkeyutl` | **Totalement omis du contenu des 6 chapitres et des 18 exercices (`SRC-C17-01`)**. Aucune section du cours n'enseigne la syntaxe des commandes `openssl enc`, `openssl genrsa` ou `openssl pkeyutl`, et aucun exercice ne les évalue. Seul un faux `data-stdin` inerte dans `atelier.html` mentionne `openssl`. | **Omission majeure (`SRC-C17-01`)** |
| **Anachronisme dans les sources déclarées (`b3-cryptographie.js:44`, `chapitre6.js:30`)** | Cite une **`RFC 9846 (TLS 1.3, juillet 2026 ; RFC 8446 historique)`**. | **Référence anachronique / non standard** |

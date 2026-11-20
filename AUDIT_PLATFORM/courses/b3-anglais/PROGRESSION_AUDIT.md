# Audit Pédagogique, Exercices, Alignement Langage & Supports Sources — `b3-anglais` — Audit de la Progression Pédagogique
> **Navigation Cours `b3-anglais`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## SECTION 2: PROGRESSION_AUDIT

### 2.1 Cohérence de la Progression sur les 6 Chapitres
La progression thématique des 6 chapitres articule habilement les 2 sessions du support de Mme Dorcas Tchogoue avec des compétences d'ingénierie B3 :
1. **Ch.1 (Terminologie IT, Acronymes & Cloud)** : Reprend le Module 1 de la *Session 1* (p.11–28 : acronymes IT, verbe polysémique *deploy*, distinction *bug / glitch / vulnerability / exploit*, *latency vs bandwidth*, *IaaS / PaaS / SaaS*, *scalability vs elasticity*).
2. **Ch.2 (Documentation Technique, API REST/OpenAPI, RFC 2119 & README)** : Reprend le Module 2 de la *Session 1* (p.29–37 : anatomie d'une doc API Stripe/Twilio, verbes d'action HTTP *retrieve/submit/update/delete*, structure d'un `README.md`) et y ajoute la norme RFC 2119 (`MUST`, `SHOULD`, `MAY`).
3. **Ch.3 (Communication Écrite : Emails A-B-C/BLUF, Bug Reports & Escalades)** : Reprend la fin de la *Session 1* (p.38–47 : *The A-B-C Structure : Action-oriented Subject, Bottom Line Up Front, Clear Call to Action*, *The Bad Email Clinic*, scénario *Peter Kodjo / Error 500 on payment feature*) et la complète par la structure d'un *Bug Report* et d'un *Executive Incident Broadcast*.
4. **Ch.4 (Anglais Agile : Daily Standups, SLAs & Rétrospectives)** : Reprend la première moitié de la *Session 2* (p.14–19 & p.29–30 : *Decoding a Stand-up*, *Meeting Toolkit : Clarifying, Interrupting Politely, Stating Opinion*, *The Awkward Meeting*) et y ajoute les calculs de SLA (*three nines* $99{,}9\%$, *four nines* $99{,}99\%$) et les rétrospectives de sprint.
5. **Ch.5 (Support Utilisateur, Sévérité ITIL & Post-Mortems Blameless)** : Reprend le module Support de la *Session 2* (p.3–8 & p.20–23 : traduire le jargon technique en langage clair sans blâmer l'utilisateur, *The Angry User*, règles d'empathie) et l'étend à la matrice de sévérité ITIL (`SEV-1` à `SEV-4`) et aux post-mortems *blameless* (5 Whys).
6. **Ch.6 (Présentations Techniques, Signposting, Méthode STAR & CV ATS)** : Reprend la fin de la *Session 2* (p.24–41 : *The Presentation Map*, *Signposting*, *1-Minute Explanation Structure*) et la complète par la méthode d'entretien comportemental STAR et l'optimisation de CV pour filtres ATS.

### 2.2 Rupture Majeure entre Compétence Linguistique Enseignée et Compétence Évaluée
- **Dans les leçons** : L'étudiant apprend à nuancer son registre en anglais, à écrire un e-mail BLUF clair, à calmer un utilisateur mécontent et à structurer une présentation orale avec des *signposts*.
- **Dans les 18 exercices et l'examen blanc** : L'étudiant ne rédige **pas une seule phrase libre ou semi-guidée en anglais** (à l'exception de quelques remplacements mécaniques de mots dans `an3-c1-e2`). Il doit exécuter de tête des algorithmes de validation syntaxique (compter des mots, trier par ordre alphabétique des codes d'erreur en majuscules `ACTUAL,ENVIRONMENT,EXPECTED,SEVERITY,STEPS,TITLE`, convertir des titres Markdown en slugs `#payment-service-v2-0`, ou calculer des minutes de panne à deux décimales `ALLOWED=22.32m`). C'est une rupture pédagogique totale avec l'enseignement de l'anglais.

---

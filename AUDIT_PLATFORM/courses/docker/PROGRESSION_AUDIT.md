# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `docker` (Docker B2) — Audit de la Progression Pédagogique
> **Navigation Cours `docker`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · **2. Progression** · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 2. PROGRESSION_AUDIT
- **Cohérence de la progression inter-chapitres** :
  1. **Ch.1 (Fondements & Architecture)** : pose les bases système Linux (VM vs Conteneur, 6 Namespaces, Cgroups v1/v2, pile modulaire CLI $\to$ `dockerd` $\to$ `containerd` $\to$ `containerd-shim` $\to$ `runc` OCI, danger critique de `/var/run/docker.sock`). Une boîte d'intuition (`Niveau 1 — Intuition : La vitre sans tain et le compteur électrique`, `server/content/docker/chapitre1.js:38-40`) facilite l'entrée en matière sans prérequis B3.
  2. **Ch.2 (Images, Layers & Registres)** : enchaîne logiquement sur la structure immuable des images OCI, le pilote de stockage `overlay2` (`lowerdir`, `upperdir`, `merged`, `workdir`), le mécanisme Copy-On-Write (CoW), les fichiers de masquage *whiteout*, et l'adressage canonique des registres (tags mutables vs digests SHA-256 immuables).
  3. **Ch.3 (Dockerfile & Multi-Stage)** : passe de la consommation d'images à leur construction (`FROM`, `WORKDIR`, `COPY` vs `ADD`, chaînage `RUN`, `.dockerignore`, ordre des couches pour le Build Cache, distinction `CMD` vs `ENTRYPOINT` en forme *exec* JSON vs *shell*, et réduction drastique de surface d'attaque par Multi-Stage Build).
  4. **Ch.4 (Cycle de vie, Réseau & Stockage)** : traite l'exploitation runtime d'un conteneur unitaire (machine à états finis `create`/`start`/`pause`/`stop`/`kill`/`rm`, modes réseau `bridge`/`host`/`none`, DNS embarqué `127.0.0.11`, règles NAT `iptables`, et persistance via Volumes managés vs Bind Mounts vs `tmpfs`).
  5. **Ch.5 (Orchestration Docker Compose)** : élargit à l'architecture multi-conteneurs déclarative (`docker-compose.yml`, réseaux applicatifs isolés, différence entre ordre de démarrage `depends_on` et disponibilité applicative réelle via `healthcheck` + `condition: service_healthy`, interpolation `.env` `${VAR:-defaut}`).
  6. **Ch.6 (Sécurité, Production & Optimisation)** : conclut sur le durcissement industriel selon le *CIS Docker Benchmark* (directive `USER` non-root, abandon des Linux Capabilities `--cap-drop=ALL`, proscription de `--privileged`, quotas cgroups `--memory`/`--cpus`/`--pids-limit` contre les fork bombs, scan CVE Trivy et rotation des logs `json-file`).
- **Prérequis et adéquation au niveau B2** :
  - La progression du noyau Linux jusqu'au déploiement multi-services durci est fluide, cohérente et parfaitement calibrée pour des étudiants de Bachelor 2 IT ayant suivi les cours B1 Linux et Réseaux.
  - **Défaut d'outillage pratique** : le bac à sable d'exécution (Piston/Oanor) ne pouvant évidemment pas exécuter un vrai démon `dockerd` pour des raisons de sécurité, les 18 travaux pratiques ne manipulent jamais de vraies commandes `docker build` ou `docker compose up`, mais demandent d'écrire en Bash/AWK des parseurs de texte simulant le comportement de Docker. Ce choix de simulation doit être annoncé explicitement et guidé en Bash standard, non via des scripts AWK complexes.

---

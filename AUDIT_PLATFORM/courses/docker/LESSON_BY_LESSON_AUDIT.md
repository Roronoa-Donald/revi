# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `docker` (Docker B2) — Audit Leçon par Leçon, QCM & Mémorisation
> **Navigation Cours `docker`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · **3. Leçons & QCM** · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 3. LESSON_BY_LESSON_AUDIT

### Chapitre 1 — Fondements des Conteneurs, Isolation Linux & Architecture Docker (`server/content/docker/chapitre1.js`, `free: true`)
- **Structure & Pédagogie** : 5 sections, 6 objectifs, méthode en 6 étapes (`systemctl status docker`, `docker pull alpine:3.18`, `docker run -it`, observation de `PID 1` via `ps aux` dans le conteneur vs `pgrep -a sh` sur l'hôte), 4 pièges, 6 flashcards. Très clair et concret.
- **Anomalie typographique** : Le titre contient `&amp;` dans la chaîne JS (`server/content/docker/chapitre1.js:10`), produisant un double échappement `&amp;amp;` dans le HTML rendu.
- **Audit QCM Ch.1** : 8 questions, distribution des bonnes réponses `[2, 2, 2, 2]`. **Biais de longueur = 5/8 strict (62,5 %), 6/8 ex-aequo (75,0 %)**. Les questions 1, 3, 5, 6 ont des bonnes réponses deux à trois fois plus longues que les distracteurs (ex. Q5 `L276` : 158 caractères contre ~110 pour les distracteurs caricaturaux parlant de « miner des cryptomonnaies »).

### Chapitre 2 — Images, Layers & Registres Docker (`server/content/docker/chapitre2.js`, `free: false`)
- **Structure & Pédagogie** : 4 sections détaillant l'empilement de couches RO, `overlay2` (`lowerdir`/`upperdir`/`merged`), Copy-On-Write, *whiteout files*, et l'anatomie d'une référence canonique (`<registre>/<namespace>/<image>:<tag>@sha256:<digest>`). Méthode en 6 étapes, 4 pièges, 6 flashcards.
- **Audit QCM Ch.2** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur critique = 7/8 strict (87,5 %)** ! La quasi-totalité du QCM est résoluble sans lire l'énoncé en cochant l'option la plus longue.

### Chapitre 3 — Dockerfile, Directives & Optimisation Multi-Stage (`server/content/docker/chapitre3.js`, `free: false`)
- **Structure & Pédagogie** : 4 sections couvrant `FROM`/`WORKDIR`/`COPY` vs `ADD`/`RUN`/`ENV` vs `ARG`, l'invalidation en cascade du Build Cache (intérêt de copier `package.json` avant `COPY . .`), le rôle critique de `CMD` vs `ENTRYPOINT` en forme *exec* JSON (transmission directe de `SIGTERM` au `PID 1` sans sous-shell `/bin/sh -c`), et le pattern Multi-Stage Build (`COPY --from=builder`).
- **Audit QCM Ch.3** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 5/8 strict (62,5 %), 6/8 ex-aequo (75,0 %)**.

### Chapitre 4 — Cycle de Vie des Conteneurs, Réseau & Stockage (`server/content/docker/chapitre4.js`, `free: false`)
- **Structure & Pédagogie** : 4 sections expliquant les transitions d'états (`Created`, `Running`, `Paused`, `Stopped`, `Exited`, code `137` = `128 + 9` SIGKILL/OOM-Killer), les pilotes réseau (`bridge`, `host`, `none`, DNS `127.0.0.11` sur bridges personnalisés vs `docker0` legacy), et la matrice comparative Volumes nommés vs Bind Mounts vs `tmpfs`.
- **Audit QCM Ch.4** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur critique = 7/8 strict (87,5 %)**.

### Chapitre 5 — Orchestration avec Docker Compose (`server/content/docker/chapitre5.js`, `free: false`)
- **Structure & Pédagogie** : 4 sections illustrant la structure `services`/`networks`/`volumes`, la distinction fondamentale entre démarrage du processus conteneur (`depends_on` simple) et disponibilité du port TCP/base de données (`healthcheck` + `condition: service_healthy`), et la syntaxe d'interpolation `.env`.
- **Audit QCM Ch.5** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur = 6/8 strict (75,0 %)**.

### Chapitre 6 — Sécurité, Production & Optimisation (`server/content/docker/chapitre6.js`, `free: false`)
- **Structure & Pédagogie** : 4 sections sur la création d'un utilisateur applicatif non-root (`USER`), le découpage des privilèges root en *Linux Capabilities* (`--cap-drop=ALL --cap-add=NET_BIND_SERVICE`, `--security-opt=no-new-privileges:true`), la traduction des options `--memory`, `--cpus` et `--pids-limit` en quotas noyau Cgroups CFS, et la prévention de saturation disque par le driver `json-file` (`max-size`, `max-file`).
- **Audit QCM Ch.6** : 8 questions, distribution `[2, 2, 2, 2]`. **Biais de longueur critique = 7/8 strict (87,5 %)**.

---

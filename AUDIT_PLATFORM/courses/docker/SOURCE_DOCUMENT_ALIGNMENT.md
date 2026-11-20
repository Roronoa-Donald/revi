# AUDIT PÉDAGOGIQUE, EXERCICES & ALIGNEMENT — `docker` (Docker B2) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `docker`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## 6. SOURCE_DOCUMENT_ALIGNMENT
- **Supports bruts dans `/home/rd/Desktop/proba_archives_raw/`** : Aucun fichier source brut (PDF/PPTX/DOCX) n'est associé au cours `docker` dans les archives B2 (0 fichier dans le manifest).
- **Alignement avec les référentiels professionnels déclarés** :
  - Le cours cite explicitement la documentation officielle Docker Engine, la spécification Open Container Initiative (OCI Runtime & Image Spec), la spécification Docker Compose et le *CIS Docker Benchmark* (`server/content/docker.js:49`).
  - L'audit technique confirme l'exactitude des concepts enseignés : distinction Namespaces vs Cgroups, architecture `dockerd`/`containerd`/`containerd-shim`/`runc`, pilote `overlay2` (`lowerdir`/`upperdir`/`merged`), adresse du résolveur DNS interne Docker (`127.0.0.11`), signal `SIGTERM` suivi de `SIGKILL` (code `137`), sonde `healthcheck` avec `condition: service_healthy`, et options de durcissement `--cap-drop=ALL`, `--security-opt=no-new-privileges:true`, `--pids-limit`.

---

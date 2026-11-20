# Audit du cours : b1-projet — Projet (B1) — Alignement avec les Supports Pédagogiques Originaux
> **Navigation Cours `b1-projet`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · [4. Exercices](EXERCISES_AUDIT.md) · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · **6. Supports Sources**

---

## SOURCE_DOCUMENT_ALIGNMENT

### Inventaire complet des supports bruts inspectés
1. **Support mappé du cluster B1** (`/home/rd/Desktop/proba_archives_raw/cours B1 IT/Proje/CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf` — 20 pages, Essowaba AHOULOUMI, *« Projet Tuteuré 2 : Conception d’une Application de Monitoring Réseau »*) : Architecture de monitoring réseau, protocoles **SNMP, ICMP/Ping, Syslog**, outils **Nagios, Zabbix, Cacti, Grafana**, conception Python (`socket`, `scapy`, `pysnmp`), alertes & notifications, base de données temporelle, sécurité (RBAC, TLS).
2. **Support racine archivé réellement utilisé pour rédiger le cours** (`/home/rd/Desktop/proba_archives_raw/b1/tutoriel_projet.pdf` — 15 pages, LAWSON Latevi Sena, *« Tutoriel complet : Création d’une Application de Gestion de Stock en Python avec Tkinter et PostgreSQL »*) : Contient exactement les 4 fichiers (`main.py`, `database.py`, `requirements.txt`, `README.md`), la table `produits` (`SERIAL`, `DECIMAL(10,2)`), `psycopg2`, Tkinter `Treeview`, validation, CRUD, mouvements de stock, améliorations (alertes `< seuil`, export CSV, graphiques, auth), et les 4 pannes de déploiement.

### Comparaison Sources brutes vs Cours publié
- **Substitution complète du support officiel B1 IT** : Le cours `b1-projet` publié ignore **à 100 %** le support officiel de son dossier (`CDP_COURS_PROJET TUTEURE 2 - CONCEP APP MONITORING .pdf`) pour reprendre `tutoriel_projet.pdf` (de `b1/`), pourtant sans l’adapter au format d’exécution ni même préserver sa cohérence sur `exercices/exercices.html` (qui invente un 3e cours générique de gestion de projet WBS/RACI/Gantt/EVM) !
- **Déformations internes vis-à-vis de `tutoriel_projet.pdf`** : Introduction parasite d’un exemple SQLite (`stock.db`), bugs d’adaptation dans le code Tkinter (`self.champ_prix.get()` sans `float()`, `self.conn` vs `self.connection`, `rafraichir_tableau()` vs `actualiser_tableau()`), et vestige complet d’un ancien cours simulé en **Bash** (`index.html`, intros de chapitres, `atelier.html`, `pr-c5-e1`).

---

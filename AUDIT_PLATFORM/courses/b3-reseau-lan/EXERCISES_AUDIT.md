# Audit Pédagogique, Exercices et Alignement : `b3-reseau-lan` (Réseau LAN Avancé B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-reseau-lan`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Catalogue** : 18 exercices (`lan3-c1-e1` à `lan3-c6-e3`) dans `server/exercises/b3-reseau-lan.js`.
- **Exécution technique** :
  - **18/18 solutions officielles passent** (`solution=PASS`).
  - **0/18 starter ne passe à vide** (`starter_vide_passe=0`).
- **Incohérence majeure de format au sein du même cours (14 `[Question N]` vs 4 `[Cas N]`)** :
  - **14 exercices** (`lan3-c1-e2`, `lan3-c1-e3`, `lan3-c2-e1`, `lan3-c2-e2`, `lan3-c2-e3`, `lan3-c3-e1`, `lan3-c3-e2`, `lan3-c3-e3`, `lan3-c4-e2`, `lan3-c4-e3`, `lan3-c5-e2`, `lan3-c6-e1`, `lan3-c6-e2`, `lan3-c6-e3`) ont été réécrits sous forme de **cas pratiques contextualisés en français au format `[Question N]`** (Immeuble Ravel, Banque Cévale, Crédit du Val, Pharmalys, Solidia, Vellum VRRP, Transversale HSRP, Campus Aurelia GLBP, Calorix LSAs, Agence Montferand, Résidence Néolis DHCP Snooping, Helvétia QoS, Norpareil WRR, Datagora LLDP). Ces 14 exercices sont clairs, réalistes et agréables à résoudre.
  - **4 exercices** (`lan3-c1-e1`, `lan3-c4-e1`, `lan3-c5-e1`, `lan3-c5-e3`) sont restés sous l'ancien format robotique **`[Cas N]`** exigeant de taper plusieurs lignes de pseudo-logs `KEY=VALUE` :
    - `lan3-c1-e1` (`server/exercises/b3-reseau-lan.js:5`) : exige 4 lignes `STP_BRIDGE name=... vlan=... total_prio=... mac=... role=...` + `ROOT_WINNER ...` par cas, avec normalisation des adresses MAC (`00-1B-44` → `00:1b:44`) et tri alphabétique par nom de switch ! Ses indices (`b3-reseau-lan.js:35`) parlent de Python : *« Comparer le tuple (total_prio, mac_norm). »*
    - `lan3-c4-e1` (`server/exercises/b3-reseau-lan.js:467`) : exige `OSPF_PATH id=... total_cost=... hops_count=... status=...` + `OSPF_ROUTE ...` et ses indices (`b3-reseau-lan.js:497`) utilisent l'opérateur de division entière Python `//` : *« Calculer pour chaque saut : max(1, ref_bw // bw). »*
    - `lan3-c5-e1` (`server/exercises/b3-reseau-lan.js:612`) : exige 3 lignes `PORT_SEC_REPORT id=... port=... mac=... status=... action=... state=...` par cas.
    - `lan3-c5-e3` (`server/exercises/b3-reseau-lan.js:705`) : exige `DAI_AUDIT id=... vlan=... sender_ip=... sender_mac=... status=... action=... reason=...` par cas.
  - En outre, sur ces 4 exercices `[Cas N]`, le champ `takeaway` commence par une concaténation mécanique issue d'un script : *« À retenir : Simuler l'élection du commutateur racine... Repère : ... »* (`b3-reseau-lan.js:43, 505, 650, 743`).

---

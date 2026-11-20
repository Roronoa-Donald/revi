# Audit Pédagogique, Exercices et Alignement : `b3-pfsense` (pfSense & Routage B3) — Audit Complet des Exercices & Évaluations
> **Navigation Cours `b3-pfsense`** : [← Inventaire des 71 cours](../COURSES_INVENTORY.md) · [Matrice de statut](../COURSE_STATUS_MATRIX.md) · [1. Vue d’ensemble](OVERVIEW.md) · [2. Progression](PROGRESSION_AUDIT.md) · [3. Leçons & QCM](LESSON_BY_LESSON_AUDIT.md) · **4. Exercices** · [5. Alignement Langage](LANGUAGE_ALIGNMENT.md) · [6. Supports Sources](SOURCE_DOCUMENT_ALIGNMENT.md)

---

## 4. EXERCISES_AUDIT
- **Catalogue** : 18 exercices (`pf3-c1-e1` à `pf3-c6-e3`, 3 par chapitre : `n1`, `n2`, `n3`) définis dans `server/exercises/b3-pfsense/chapitre1.js` à `chapitre6.js`.
- **Exécution technique** :
  - **18/18 solutions officielles passent** (`solution=PASS`).
  - **0/18 starter ne passe à vide** (`starter_vide_passe=0`).
- **Problème structurel majeur — Travestissement d'anciens exercices Python en grilles statiques `[Cas N]`** :
  - Les 18 exercices utilisent tous le format `[Cas N]` où l'étudiant reçoit des lignes `# Données : ...` et doit rédiger à la main la chaîne exacte de sortie attendue (ex. `IFACE_REPORT iface=lan ip=10.10.20.1 net=10.10.20.0 bcast=10.10.20.255 hosts=254` dans `pf3-c1-e1`, ou `CARP_ELECTION vhid=10 node=node-a role=MASTER advskew=50 interval=1.195s` avec division par 256 arrondie à 3 décimales dans `pf3-c6-e1`).
  - Pire : **la quasi-totalité des indices (`hints`) donne des instructions de programmation Python** à un étudiant qui remplit une zone de texte statique `analyse` :
    - `pf3-c2-e1` (`chapitre2.js:35`) : *« Stocker les valeurs de l’alias dans un ensemble set(). »*
    - `pf3-c2-e2` (`chapitre2.js:76`) : *« Stocker les règles dans une liste ordonnée. Pour chaque paquet, boucler sur les règles et s’arrêter dès la première correspondance. »*
    - `pf3-c3-e1` (`chapitre3.js:35`) : *« Gérer un dictionnaire associant ext_port à (int_ip, int_port). »*
    - `pf3-c3-e2` (`chapitre3.js:76`) : *« Tester src_ip in net_obj pour appliquer la règle correspondante. »*
    - `pf3-c4-e1` (`chapitre4.js:35`) : *« Stocker les VLANs sous une clé composite (parent, tag). »*
    - `pf3-c4-e3` (`chapitre4.js:117`) : *« Convertir allowed_vlans en un ensemble d'entiers. »*
    - `pf3-c5-e3` (`chapitre5.js:304`) : *« Utiliser la notation CIDR du réseau et la notation CIDR du réseau. Vérifier \`ip in net\` pour tester l'appartenance au sous-réseau. »* (phrase dupliquée issue d'un remplacement automatique raté de `ipaddress.ip_network` et `ipaddress.ip_address` + backticks bruts).
    - `pf3-c6-e1` (`chapitre6.js:35`) : *« Regrouper les nœuds par vhid dans un dictionnaire. »*
    - `pf3-c6-e2` (`chapitre6.js:76`) : *« Gérer un set pour la WHITELIST. »*
- **Rigidité de formatage** : Contrairement aux exercices `[Question N]` de `b3-agile` qui acceptent plusieurs formulations humaines (`expected: "a||b"`), les 18 exercices `[Cas N]` de `b3-pfsense` exigent une correspondance caractère par caractère d'un log synthétique multi-champs (`KEY=VALUE`), parfois trié par ordre alphabétique (`pf3-c3-e3`, `pf3-c6-e1`, `pf3-c6-e3`), ce qui provoque des rejets frustrants à la moindre faute de frappe.

---

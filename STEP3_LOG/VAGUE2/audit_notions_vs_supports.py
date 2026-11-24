#!/usr/bin/env python3
"""
Audit script (lecture seule, sans modification de cours) :
Compare les commandes, options, constructions, méthodes et notions présentes
dans les cours `b1-linux`, `b1-algo` et `b1-python` (`server/content/<cours>/`)
avec le texte extrait des supports enseignants correspondants dans
`/home/rd/Desktop/proba_archives_raw/cours B1 IT/`.

Usage : python3 STEP3_LOG/VAGUE2/audit_notions_vs_supports.py
"""

import glob
import json
import os
import re
import subprocess
import unicodedata
import zipfile
import xml.etree.ElementTree as ET

ROOT = "/home/rd/Desktop/proba"
ARCHIVES = "/home/rd/Desktop/proba_archives_raw/cours B1 IT"


def strip_accents(s: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def extract_text(path: str) -> str:
    ext = os.path.splitext(path)[1].lower()
    if ext == ".pdf":
        return subprocess.check_output(["pdftotext", path, "-"], text=True, errors="replace")
    if ext == ".pptx":
        with zipfile.ZipFile(path) as z:
            slides = sorted(
                [n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n)],
                key=lambda s: int(re.search(r"(\d+)", s).group(1)),
            )
            return "\n".join(
                " ".join(t.text for t in ET.fromstring(z.read(s)).iter() if t.tag.endswith("}t") and t.text)
                for s in slides
            )
    if ext == ".docx":
        with zipfile.ZipFile(path) as z:
            return "\n".join(
                t.text for t in ET.fromstring(z.read("word/document.xml")).iter() if t.tag.endswith("}t") and t.text
            )
    if ext in (".txt", ".md"):
        return open(path, encoding="utf-8", errors="replace").read()
    return ""


def load_corpus(subdir: str, exclude_dirs=()):
    folder = os.path.join(ARCHIVES, subdir)
    docs = {}
    for root, dirs, files in os.walk(folder):
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for f in sorted(files):
            ext = os.path.splitext(f)[1].lower()
            if ext not in (".pdf", ".pptx", ".docx", ".txt"):
                continue
            p = os.path.join(root, f)
            docs[os.path.relpath(p, folder)] = extract_text(p)
    raw = "\n\n".join(f"<<<{k}>>>\n{v}" for k, v in docs.items())
    norm = strip_accents(raw).lower()
    return docs, raw, norm


def audit_b1_linux():
    docs, raw, norm = load_corpus("LINUX")
    reg = json.load(open(os.path.join(ROOT, "server/content/b1-linux/notions.json"), encoding="utf-8"))
    sentinel = (reg.get("review") or {}).get("sentinelChapter", 7)

    # Règles de détection précises par notion (évite les faux positifs de mots français comme "du", "descripteur", "espace d'échange")
    custom_patterns = {
        # Commandes & options : présence exacte dans le support
        "cmd.id": (raw, r"(?:commande\s+id\b|#\s*id\b|\$\s*id\b|\bid\s+[a-z])"),
        "cmd.du": (raw, r"\bdu\s+-"),
        "cmd.df": (raw, r"(?<![A-Za-z])df(?![A-Za-z])"),
        "opt.df-h": (raw, r"\bdf\s+-h\b"),
        "opt.du-ks": (raw, r"\bdu\s+-ks\b"),
        "opt.ls-a": (raw, r"\bls\b[^\n]{0,30}-[a-zA-Z]*a"),
        "opt.ls-l": (raw, r"\bls\b[^\n]{0,30}-[a-zA-Z]*l"),
        "opt.ls-d": (raw, r"\bls\b[^\n]{0,30}-[a-zA-Z]*d"),
        "opt.cp-r": (raw, r"\bcp\b[^\n]{0,40}-[a-zA-Z]*[rR]\b"),
        "opt.rm-r": (raw, r"\brm\b[\s\S]{0,260}-r(?:f)?\b"),
        "opt.rm-f": (raw, r"\brm\b[\s\S]{0,260}-(?:r)?f\b"),
        "opt.ln-s": (raw, r"\bln\b[\s\S]{0,160}-s\b"),
        "opt.find-name": (raw, r"(?m)^\s*-name\b|\bfind\b[^\n]{0,40}-name\b"),
        "opt.find-type": (raw, r"(?m)^\s*-type\b|\bfind\b[^\n]{0,40}-type\b"),
        "opt.apt-update": (raw, r"\bapt\s+update\b"),
        "opt.apt-upgrade": (raw, r"\bapt\s+upgrade\b"),  # le support a `apt full-upgrade`, pas `apt upgrade`
        "opt.apt-install": (raw, r"\bapt\s+install\b"),
        "opt.useradd-m": (raw, r"\buseradd\b[^\n]{0,60}-m\b"),
        "opt.useradd-s": (raw, r"\buseradd\b[^\n]{0,60}-s\b"),
        "opt.useradd-g": (raw, r"\buseradd\b[^\n]{0,60}-g\b"),
        "opt.useradd-G": (raw, r"\buseradd\b[^\n]{0,60}-G\b"),
        "opt.usermod-d": (raw, r"\busermod\b[^\n]{0,60}-d\b"),
        "opt.usermod-m": (raw, r"\busermod\b[^\n]{0,60}-m\b"),
        "opt.usermod-l": (raw, r"\busermod\b[^\n]{0,60}-l\b"),
        "opt.usermod-G": (raw, r"\busermod\b[^\n]{0,60}-G\b"),
        "opt.usermod-aG": (raw, r"\busermod\b[^\n]{0,60}-aG\b"),
        "opt.userdel-r": (raw, r"\buserdel\b[\s\S]{0,160}-r\b"),
        "opt.chmod-R": (raw, r"\bchmod\b[^\n]{0,40}-R\b"),
        "opt.chown-R": (raw, r"\bchown\b[^\n]{0,40}-?R\b"),
        "opt.chgrp-R": (raw, r"\bchgrp\b[^\n]{0,40}-R\b"),
        "construct.redirect": (raw, r"moyennant le signe[\s\S]{0,80}>>"),
        "concept.exec-script": (raw, r"\./[a-zA-Z0-9_.-]+\.sh|\bexec\b"),
        "concept.script-shell": (raw, r"#!/bin/(?:ba)?sh|\bscript\s+shell\b.*(?:creer|ecrire|executer)"),
        "cmd.bash": (raw, r"(?:commande\s+bash|#\s*bash\b|\$\s*bash\b|\bbash\s+\S+\.sh)"),
        # Concepts (synonymes fidèles au support)
        "concept.repertoires-standard": (raw, r"(?:/bin\b[\s\S]*/etc\b|/etc\b[\s\S]*/bin\b)"),
        "concept.chemin-absolu": (norm, r"chemin\s+absolu"),
        "concept.chemin-relatif": (norm, r"chemin\s+relatif"),
        "concept.joker": (norm, r"joker|wildcard|caractere[s]?\s+generique|\*\s+remplace"),
        "concept.swap": (norm, r"\bswap\b|partition\s+d.echange"),
        "concept.machine-virtuelle": (norm, r"machine\s+virtuelle|virtualbox|vmware"),
        "concept.partitionnement-guide": (norm, r"partitionnement\s+(?:guide|manuel)"),
        "concept.selection-logiciels": (norm, r"selection\s+de\s+logiciels|tasksel|environnement\s+de\s+bureau"),
        "concept.compte-systeme": (norm, r"comptes?\s+systeme"),
        "concept.groupe-secondaire": (norm, r"groupes?\s+secondaire|groupes?\s+supplementaire"),
        "concept.shell-connexion": (norm, r"nologin|shell\s+de\s+connexion|interpreteur\s+de\s+commandes"),
        "concept.droits-octal": (raw, r"\bchmod\s+[0-7]{3,4}\b|octal"),
        "concept.chmod-symbolique": (raw, r"\bchmod\b[^\n]{0,30}[ugoa][+-=][rwx]|symbolique"),
        "concept.droit-execution": (norm, r"droit\s+d.execution|\bchmod\b.*rwx"),
        "concept.droits-repertoire": (norm, r"traverser\s+un\s+repertoire|droits\s+d.un\s+repertoire"),
        "concept.hostname": (norm, r"\bhostname\b|nom\s+d.hote|nom\s+pour\s+votre\s+ordinateur"),
    }

    absent_cmds, absent_concepts = [], []
    for n in reg["notions"]:
        ch = n["chapter"]
        if ch >= sentinel:
            continue
        nid = n["id"]
        kind = n["kind"]
        if nid in custom_patterns:
            hay, pat = custom_patterns[nid]
            found = bool(re.search(pat, hay, re.I if hay is norm else 0))
        else:
            found = False
            for term in n.get("match", []):
                if kind in ("command", "option", "construct"):
                    if re.search(r"(?<![A-Za-z0-9_])" + re.escape(term) + r"(?![A-Za-z0-9_])", raw):
                        found = True
                else:
                    if re.search(r"(?<![a-z0-9_])" + re.escape(strip_accents(term).lower()) + r"(?![a-z0-9_])", norm):
                        found = True
        if not found:
            entry = (ch, nid, kind, n.get("match", []))
            if kind in ("command", "option", "construct"):
                absent_cmds.append(entry)
            else:
                absent_concepts.append(entry)

    # Vérification séparée des 2 chapitres Bash (notions Ch.7 sentinelle)
    ch7_notions = [n for n in reg["notions"] if n["chapter"] == sentinel]
    ch7_in_support = []
    ch7_absent = []
    for n in ch7_notions:
        nid = n["id"]
        m = n["match"][0]
        if nid == "cmd.who":
            ok = bool(re.search(r"\bwho\b", raw))
        elif nid == "cmd.w":
            ok = bool(re.search(r"users et w\b", raw))
        elif nid == "cmd.users":
            ok = bool(re.search(r"\busers\b", raw))
        elif nid == "opt.ls-Rl":
            ok = bool(re.search(r"\bls\s+-Rl\b", raw))
        else:
            ok = bool(re.search(r"\b" + re.escape(m.replace("feature:", "")) + r"\b", raw)) if not m.startswith("feature:") else False
        (ch7_in_support if ok else ch7_absent).append((nid, n["match"]))

    print("=== 1. b1-linux (supports : cours B1 IT/LINUX — 6 PDF + 1 TXT) ===")
    print(f"Supports : {', '.join(sorted(docs.keys()))}")
    print(f"Commandes/options/constructions (Ch.1-6) ABSENTES des supports ({len(absent_cmds)}) :")
    for ch, nid, kind, m in sorted(absent_cmds):
        print(f"  - Ch.{ch} | {nid} ({kind}) : {m}")
    print(f"Notions/concepts (Ch.1-6) ABSENTS des supports ({len(absent_concepts)}) :")
    for ch, nid, kind, m in sorted(absent_concepts):
        print(f"  - Ch.{ch} | {nid} ({kind}) : {m}")
    print(f"Notions sentinelle Ch.7 (2 chapitres Bash à venir) : {len(ch7_absent)}/{len(ch7_notions)} absentes des supports ; {len(ch7_in_support)} présentes ({[x[0] for x in ch7_in_support]})")


def audit_b1_algo():
    docs, raw, norm = load_corpus("Algorithmique", exclude_dirs=("EXO ALGORITHMIQUE", "pratique de pascal"))
    reg = json.load(open(os.path.join(ROOT, "server/content/b1-algo/notions.json"), encoding="utf-8"))
    sentinel = (reg.get("review") or {}).get("sentinelChapter", 11)

    # Contexte exact : éviter les faux positifs français ("sans utiliser de tableau", "en fonction de", "bulletin scolaire", "instruction séquentielle", "selon une condition")
    custom_patterns = {
        "kw.variables": (raw, r"Variable|Variables"),
        "kw.div-mod": (norm, r"\bdiv\b|division\s+entiere"),  # MOD est présent, DIV absent : on vérifie DIV séparément ci-dessous
        "kw.si": (norm, r"\bsi\b.*\balors\b"),
        "kw.sinonsi": (norm, r"sinon\s*si"),
        "kw.selon": (norm, r"\bselon\b[\s\S]{0,60}\bfaire\b|\bfin\s*selon\b|\bcas\s+\d+\s*:"),
        "kw.pour": (norm, r"\bpour\b[\s\S]{0,40}\bfaire\b"),
        "kw.tantque": (norm, r"tant\s*-?\s*que"),
        "kw.repeter": (norm, r"repeter[\s\S]{0,80}jusqu"),
        "kw.tableau": (norm, r"declarer\s+un\s+tableau|tableau\s*\[|type\s+tableau|tableau\s+d.entiers"),
        "kw.tableau2d": (norm, r"tableau\s+a\s+deux\s+dimensions|tableau\s*2d|matrice\s*\[|t\s*\[\s*i\s*,\s*j\s*\]"),
        "kw.fonction": (norm, r"^\s*fonction\s+[a-z_]|fin\s*fonction|\bretourner\b"),
        "kw.procedure": (norm, r"^\s*procedure\s+[a-z_]|fin\s*procedure"),
        "concept.recherche-sequentielle": (norm, r"recherche\s+sequentielle|recherche\s+lineaire"),
        "concept.tri-selection": (norm, r"tri\s+par\s+selection"),
        "concept.tri-bulles": (norm, r"tri\s+a\s+bulles|drapeau\s+d.echange"),
        "concept.dichotomie": (norm, r"dichotomi"),
        "concept.recursivite": (norm, r"recursiv|cas\s+de\s+base|appel\s+recursif"),
        "concept.predicat": (norm, r"predicat|fonction\s+booleenne"),
        "concept.matrice-diagonale": (norm, r"diagonale\s+(?:principale|d.une\s+matrice)|anti-diagonale"),
        "concept.boucles-imbriquees": (norm, r"boucles\s+(?:for\s+)?imbriquees"),
        "concept.syracuse": (norm, r"syracuse|collatz"),
        "concept.chaines": (norm, r"longueur\s*\(|sous-chaine|manipulation\s+de[s]?\s+chaine"),
        "concept.parametres": (norm, r"passage\s+par\s+(?:valeur|reference)|parametre\s+formel"),
        "concept.complexite": (norm, r"complexite|notation\s+o\("),
    }

    absent_constructs, absent_concepts = [], []
    for n in reg["notions"]:
        ch = n["chapter"]
        if ch >= sentinel:
            continue
        nid = n["id"]
        kind = n["kind"]
        if nid in custom_patterns:
            hay, pat = custom_patterns[nid]
            found = bool(re.search(pat, hay, re.I | re.M))
        else:
            found = False
            for term in n.get("match", []):
                nt = strip_accents(term).lower()
                if re.search(r"(?<![a-z0-9_])" + re.escape(nt) + r"(?![a-z0-9_])", norm):
                    found = True
        if not found:
            entry = (ch, nid, kind, n.get("match", []))
            (absent_constructs if kind == "construct" else absent_concepts).append(entry)

    # Sous-mots-clés spécifiques absents (ex. DIV alors que MOD existe, FinTantQue)
    extra_absent = []
    for ch, label, pat in [
        (2, "DIV (opérateur division entière ; seul MOD figure dans 0006)", r"\bdiv\b"),
        (3, "Selon / FinSelon (structure à choix multiple)", r"\bfin\s*selon\b|\bselon\b[^\n]{0,40}\bfaire\b"),
        (5, "FinTantQue / Fin Tant que", r"fin\s*tant\s*-?\s*que"),
        (7, "Retourner / FinFonction", r"\bretourner\b|fin\s*fonction"),
    ]:
        if not re.search(pat, norm, re.I):
            extra_absent.append((ch, label))

    print("\n=== 2. b1-algo (supports : cours B1 IT/Algorithmique — 12 PDF/PPTX, hors .pas) ===")
    print(f"Supports : {', '.join(sorted(docs.keys()))}")
    print(f"Constructions pseudo-code (Ch.1-10) ABSENTES des supports ({len(absent_constructs)}) :")
    for ch, nid, kind, m in sorted(absent_constructs):
        print(f"  - Ch.{ch} | {nid} ({kind}) : {m}")
    print(f"Notions/concepts (Ch.1-10) ABSENTS des supports ({len(absent_concepts)}) :")
    for ch, nid, kind, m in sorted(absent_concepts):
        print(f"  - Ch.{ch} | {nid} ({kind}) : {m}")
    if extra_absent:
        print("Précisions sur mots-clés partiellement absents :")
        for ch, lbl in extra_absent:
            print(f"  - Ch.{ch} | {lbl}")


def audit_b1_python():
    docs, raw, norm = load_corpus("PYTHON", exclude_dirs=("EXO PYTHON", "TP-PYTHON-B1 A IT-AGBENOWOSSI Kofi parfait"))
    reg = json.load(open(os.path.join(ROOT, "server/content/b1-python/notions.json"), encoding="utf-8"))

    absent_tokens = []
    for n in reg["notions"]:
        ch = n["chapter"]
        nid = n["id"]
        kind = n["kind"]
        for m in n.get("match", []):
            if m.startswith("concept:"):
                kw = m.split(":", 1)[1]
                cmap = {
                    "python": r"\bpython\b",
                    "variables": r"\bvariable",
                    "types": r"\btype",
                    "operateurs": r"\boperateur",
                    "fstrings": r"f-string|\bf[\"'][^\"']*\{",
                    "booleens": r"\bbooleen|\bTrue\b|\bFalse\b",
                    "parametres": r"\bparametre",
                    "portee": r"\bportee\b|\bglobal\b|\blocal",
                    "persistance": r"persistan|sauvegard|fichier",
                    "nettoyage-lignes": r"\.strip\s*\(|\brstrip\s*\(",
                    "csv": r"\bcsv\b",
                    "erreurs": r"\berreur|\bexception",
                    "traceback": r"\btraceback\b",
                    "debogage": r"\bdebog|debug",
                }
                pat = cmap.get(kw, re.escape(kw))
                if not re.search(pat, norm, re.I):
                    absent_tokens.append((ch, nid, kind, m))
            else:
                if not re.search(r"(?<![A-Za-z0-9_])" + re.escape(m) + r"(?![A-Za-z0-9_])", raw):
                    absent_tokens.append((ch, nid, kind, m))

    # Scan complémentaire des méthodes, fonctions de modules et exceptions citées dans server/content/b1-python/chapitre*.js
    course_txt = "\n".join(
        open(p, encoding="utf-8").read()
        for p in sorted(glob.glob(os.path.join(ROOT, "server/content/b1-python/chapitre*.js")))
    )
    extra_absent_methods = []
    for meth in sorted(set(re.findall(r"\.([a-z_][a-z0-9_]*)\s*\(", course_txt))):
        if meth in ("txt", "stringify"):  # faux match HTML/JS hors Python
            continue
        if not re.search(r"(?<!\w)" + re.escape(meth) + r"\s*\(", raw):
            extra_absent_methods.append("." + meth + "()")
    extra_absent_excs = sorted(
        e for e in set(re.findall(r"\b([A-Z][A-Za-z]+(?:Error|Exception|Warning))\b", course_txt))
        if e not in raw
    )

    print("\n=== 3. b1-python (supports : cours B1 IT/PYTHON — 5 PDF officiels, hors TP étudiant) ===")
    print(f"Supports : {', '.join(sorted(docs.keys()))}")
    print(f"Items de notions.json ABSENTS des supports ({len(absent_tokens)}) :")
    for ch, nid, kind, m in absent_tokens:
        print(f"  - Ch.{ch} | {nid} ({kind}) : {m}")
    print(f"Méthodes/fonctions présentes dans chapitre1..6.js et ABSENTES des supports ({len(extra_absent_methods)}) : {extra_absent_methods}")
    print(f"Exceptions nommées dans chapitre1..6.js et ABSENTES des supports ({len(extra_absent_excs)}) : {extra_absent_excs}")


if __name__ == "__main__":
    audit_b1_linux()
    audit_b1_algo()
    audit_b1_python()

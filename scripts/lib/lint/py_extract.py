#!/usr/bin/env python3
"""Extracteur Python du linter W0.5 « le cours dicte l'exercice ».

Lecture seule : le code de l'élève est seulement analysé par ast.parse, jamais exécuté.
Entrée (stdin, JSON) : {"items": [{"id": str, "code": str}, ...]}
Sortie (stdout, JSON) : {"results": [{"id": str, "ok": bool, "elements": [{"kind", "item"}], "error": str}]}
Lancé par scripts/lib/lint/python.js avec `python3 -I`.
"""
import ast
import json
import sys

# Liste fermée des builtins suivis par le linter.
BUILTINS = {
    "print", "input", "int", "float", "str", "bool", "type", "len", "range", "list", "dict", "set",
    "tuple", "open", "sorted", "abs", "max", "min", "sum", "round", "enumerate", "zip", "isinstance",
}

# Liste fermée des méthodes suivies (appels « x.nom(...) »).
METHODS = {
    "append", "sort", "items", "keys", "values", "read", "write", "readlines",
    "split", "join", "strip", "format", "upper", "lower",
}


def elements_of(code):
    tree = ast.parse(code)
    lines = code.splitlines()

    def line_at(number):
        if 1 <= number <= len(lines):
            return lines[number - 1].lstrip()
        return ""

    # Noms définis par l'élève : ils ne sont pas des builtins ni des méthodes de la bibliothèque.
    user = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            user.add(node.name)
        elif isinstance(node, ast.Name) and isinstance(node.ctx, (ast.Store, ast.Del)):
            user.add(node.id)
        elif isinstance(node, ast.arg):
            user.add(node.arg)

    out = []
    seen = set()

    def emit(kind, item):
        if (kind, item) not in seen:
            seen.add((kind, item))
            out.append({"kind": kind, "item": item})

    keyword_of_node = {
        ast.For: "for", ast.While: "while", ast.Break: "break", ast.Continue: "continue",
        ast.FunctionDef: "def", ast.Return: "return", ast.Try: "try", ast.ExceptHandler: "except",
        ast.Raise: "raise", ast.With: "with", ast.Lambda: "lambda", ast.ClassDef: "class",
    }

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                emit("module", alias.name.split(".")[0])
        elif isinstance(node, ast.ImportFrom):
            if node.module and node.level == 0:
                emit("module", node.module.split(".")[0])
        elif isinstance(node, ast.Call):
            func = node.func
            if isinstance(func, ast.Name) and func.id in BUILTINS and func.id not in user:
                emit("builtin", func.id)
            elif isinstance(func, ast.Attribute) and func.attr in METHODS and func.attr not in user:
                emit("method", func.attr)

        if isinstance(node, ast.If):
            emit("keyword", "elif" if line_at(node.lineno).startswith("elif") else "if")
        for node_type, word in keyword_of_node.items():
            if isinstance(node, node_type):
                emit("keyword", word)
                break
        orelse = getattr(node, "orelse", None)
        if orelse:
            is_elif = (isinstance(node, ast.If) and len(orelse) == 1 and isinstance(orelse[0], ast.If)
                       and line_at(orelse[0].lineno).startswith("elif"))
            if not is_elif:
                emit("keyword", "else")
    return out


def main():
    payload = json.loads(sys.stdin.read() or "{}")
    results = []
    for item in payload.get("items", []):
        entry = {"id": item.get("id", "")}
        try:
            entry["ok"] = True
            entry["elements"] = elements_of(item.get("code", ""))
            entry["error"] = ""
        except SyntaxError as exc:
            entry["ok"] = False
            entry["elements"] = []
            entry["error"] = "syntaxe Python : ligne %s" % (exc.lineno or "?")
        except (ValueError, RecursionError, MemoryError) as exc:
            entry["ok"] = False
            entry["elements"] = []
            entry["error"] = type(exc).__name__
        results.append(entry)
    sys.stdout.write(json.dumps({"results": results}, ensure_ascii=False))


if __name__ == "__main__":
    main()

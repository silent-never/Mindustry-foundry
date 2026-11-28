"""Extract the Mindustry v8 logic vocabulary from the game source tree.

This intentionally reads Mindustry source files directly. Mindcode can consume
the resulting JSON as a compiler backend, but it is not the authority for the
instruction and built-in-property list.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path


REGISTERED = re.compile(
    r'@RegisterStatement\("(?P<name>[^"]+)"\)\s*'
    r'public static class (?P<class>[A-Za-z0-9_]+)'
    r'(?P<body>.*?)(?=\n\s*@RegisterStatement|\n\s*public static class|\Z)',
    re.S,
)
EXECUTOR = re.compile(r'new\s+(?P<executor>[A-Za-z0-9_]+I)\s*\(')
ACCESS = re.compile(r'^\s*(?P<name>[A-Za-z][A-Za-z0-9_]*)\s*(?:\([^;]*\))?,?\s*(?://.*)?$', re.M)
FIELD = re.compile(r'(?m)^\s*public\s+(?:transient\s+)?String\s+(?P<decl>[^;]+);')


def git_revision(repo: Path) -> str:
    try:
        return subprocess.check_output(
            ["git", "-c", f"safe.directory={repo.resolve()}", "-C", str(repo), "describe", "--tags", "--always"],
            text=True, stderr=subprocess.DEVNULL,
        ).strip()
    except Exception:
        return "unknown"


def extract_access(path: Path) -> list[dict[str, object]]:
    text = path.read_text(encoding="utf-8")
    body = text.split("public enum LAccess{", 1)[1].split(";", 1)[0]
    result = []
    for match in ACCESS.finditer(body):
        name = match.group("name")
        if name in {"values", "all", "senseable", "senseablePrivileged", "controls", "settable"}:
            continue
        raw = match.group(0).strip()
        result.append({
            "name": name,
            "object": bool(re.search(r"\btrue\b", raw)),
            "parameters": re.findall(r'"([^"]+)"', raw),
        })
    return result


def extract_statements(path: Path) -> list[dict[str, object]]:
    text = path.read_text(encoding="utf-8")
    result = []
    # Ignore commented-out registrations such as //@RegisterStatement("#").
    text = re.sub(r"(?m)^\s*//\s*(@RegisterStatement\([^\n]+\))", r"/* \1 */", text)
    for match in REGISTERED.finditer(text):
        body = match.group("body")
        executor = EXECUTOR.search(body)
        category = re.search(r"LCategory\.([A-Za-z0-9_]+)", body)
        parameters = []
        for field in FIELD.finditer(body):
            parameters.extend(re.findall(r'(?:^|,)\s*([A-Za-z][A-Za-z0-9_]*)\s*=', field.group("decl")))
        result.append({
            "name": match.group("name"),
            "class": match.group("class"),
            "executor": executor.group("executor") if executor else None,
            "category": category.group(1) if category else None,
            "parameters": parameters,
        })
    return result


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("repo", type=Path, help="Mindustry source root")
    parser.add_argument("-o", "--output", type=Path, required=True)
    args = parser.parse_args()

    source = args.repo / "core/src/mindustry/logic"
    data = {
        "schema": "mindustry-logic-v8",
        "sourceRevision": git_revision(args.repo),
        "sourceFiles": [
            "core/src/mindustry/logic/LStatements.java",
            "core/src/mindustry/logic/LExecutor.java",
            "core/src/mindustry/logic/LAccess.java",
        ],
        "statements": extract_statements(source / "LStatements.java"),
        "access": extract_access(source / "LAccess.java"),
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Extracted {len(data['statements'])} statements and {len(data['access'])} access values from {data['sourceRevision']}")


if __name__ == "__main__":
    main()

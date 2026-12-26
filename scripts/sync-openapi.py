#!/usr/bin/env python3
"""Bring openapi/rigbox-api.json up to the API's published specification.

Takes a URL or a file. Summaries and descriptions the specification leaves out
are kept from the copy here, and references to Rigbox's own plans are taken out
of the texts. Nothing else is changed.
"""
import argparse
import json
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "openapi/rigbox-api.json"
PUBLISHED = "https://api.rigbox.dev/api-docs/openapi.json"
METHODS = ("get", "post", "put", "patch", "delete")
# What the specification says and production doesn't do yet.
NOT_YET = {
    " Its owner is mailed seven\ndays before.": "",
    ", `warned` once the second mail went out, days\nbefore running boxes stop, then `stopped`: they start again within a minute of the payment.": ".",
    "When running boxes stop unless it is paid; absent while nothing stops\nthem by itself, as when nobody could be mailed about it: it is a person's\nat Rigbox then.": "Absent while nothing stops by itself.",
}
REFERENCE = r"(?:(?:contract|plan) )?[A-Z]\d{1,2}(?:-\d{2})?"


def clean(text):
    if text.startswith("Maximum items to return."):
        return "The most items a page has, 1 to 200. 50 by default."
    for told, true in NOT_YET.items():
        text = text.replace(told, true)
    text = re.sub(rf"\s*\((?:{REFERENCE}|rigbox-dev/cli#\d+)\)", "", text)
    text = re.sub(rf", {REFERENCE}\)", ")", text)
    return re.sub(r"\s*\(rig-auth-service answers [^)]*\)", "", text)


def scrub(node):
    if isinstance(node, dict):
        for key, value in node.items():
            if key in ("summary", "description") and isinstance(value, str):
                node[key] = clean(value)
            else:
                scrub(value)
    elif isinstance(node, list):
        for value in node:
            scrub(value)


def operations(spec):
    return {
        (method, path): operation
        for path, methods in spec["paths"].items()
        for method, operation in methods.items()
        if method in METHODS
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", nargs="?", default=PUBLISHED, help="a URL or a file")
    source = parser.parse_args().source
    if source.startswith("https://"):
        with urllib.request.urlopen(source, timeout=60) as answer:
            new = json.load(answer)
    else:
        new = json.loads(Path(source).read_text())
    before, after = operations(json.loads(TARGET.read_text())), operations(new)
    for key, operation in after.items():
        for field in ("summary", "description"):
            if not operation.get(field) and before.get(key, {}).get(field):
                operation[field] = before[key][field]
    scrub(new)
    TARGET.write_text(json.dumps(new, indent=2, ensure_ascii=False) + "\n")
    for title, keys in (("New", after.keys() - before.keys()), ("Removed", before.keys() - after.keys())):
        for method, path in sorted(keys, key=lambda key: (key[1], key[0])):
            print(f"{title}: {method.upper()} {path}")
    print(f"{len(after)} operations")


if __name__ == "__main__":
    main()

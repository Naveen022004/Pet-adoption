#!/usr/bin/env python3
"""Lightweight accessibility smoke checks for the static pet-adoption pages."""
from html.parser import HTMLParser
from pathlib import Path
import sys

PAGES = sorted(Path(".").glob("*.html"))

class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = False
        self.title = False
        self.title_text = False
        self.main = False
        self.main_id = None
        self.skip_target = None
        self.ids = set()
        self.images_without_alt = []
        self.nav_without_name = []
        self.h1_count = 0
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = bool(a.get("lang"))
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "title":
            self._in_title = True
        if tag == "main":
            self.main = True
            self.main_id = a.get("id")
        if tag == "a" and "skip-link" in a.get("class", "").split():
            self.skip_target = a.get("href", "").lstrip("#")
        if tag == "img" and "alt" not in a:
            self.images_without_alt.append(a.get("src", "(unknown image)"))
        if tag == "nav" and not (a.get("aria-label") or a.get("aria-labelledby")):
            self.nav_without_name.append("nav")
        if tag == "h1":
            self.h1_count += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title and data.strip():
            self.title_text = True

def main():
    if not PAGES:
        print("No HTML pages found.")
        return 1
    failures = []
    for page in PAGES:
        audit = Audit()
        audit.feed(page.read_text(encoding="utf-8"))
        checks = {
            "html lang attribute": audit.lang,
            "non-empty document title": audit.title_text,
            "main landmark": audit.main,
            "exactly one h1": audit.h1_count == 1,
            "named navigation": not audit.nav_without_name,
            "skip link target exists": bool(audit.skip_target and audit.skip_target in audit.ids),
            "all images have alt attributes": not audit.images_without_alt,
        }
        for name, passed in checks.items():
            if not passed:
                failures.append(f"{page}: missing/failed {name}")
        for src in audit.images_without_alt:
            failures.append(f"{page}: image missing alt: {src}")
    if failures:
        print("\n".join(failures))
        return 1
    print(f"Accessibility smoke checks passed for {len(PAGES)} HTML pages.")
    return 0

if __name__ == "__main__":
    sys.exit(main())

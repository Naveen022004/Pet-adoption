#!/usr/bin/env python3
"""Validate local links, assets, and in-page anchors in the static website."""
from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(__file__).resolve().parents[1]
SKIP_SCHEMES = {"http", "https", "mailto", "tel", "javascript", "data"}

class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.targets: set[str] = set()
        self.references: list[tuple[str, int]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for key in ("id", "name"):
            if values.get(key):
                self.targets.add(values[key] or "")
        for key in ("href", "src", "poster"):
            value = values.get(key)
            if value:
                self.references.append((value.strip(), self.getpos()[0]))

def parse_page(path: Path) -> PageParser:
    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8"))
    parser.close()
    return parser

def main() -> int:
    errors: list[str] = []
    pages = sorted(ROOT.rglob("*.html"))
    pages = [p for p in pages if not any(part.startswith(".") for part in p.relative_to(ROOT).parts)]
    if not pages:
        print("No HTML pages found.")
        return 1

    parsed = {page: parse_page(page) for page in pages}
    for page, parser in parsed.items():
        for raw, line in parser.references:
            parts = urlsplit(raw)
            if parts.scheme.lower() in SKIP_SCHEMES or parts.netloc:
                continue
            if raw.startswith("//"):
                continue
            target_path = unquote(parts.path)
            if not target_path:
                target = page
            elif target_path.startswith("/"):
                target = ROOT / target_path.lstrip("/")
            else:
                target = page.parent / target_path
            target = target.resolve()

            if not target.is_relative_to(ROOT.resolve()):
                errors.append(f"{page.relative_to(ROOT)}:{line}: link escapes repository: {raw}")
                continue
            if target.is_dir():
                target = target / "index.html"
            if not target.is_file():
                errors.append(f"{page.relative_to(ROOT)}:{line}: missing local target: {raw}")
                continue

            fragment = unquote(parts.fragment)
            if fragment and target.suffix.lower() == ".html":
                target_parser = parsed.get(target)
                if target_parser is None:
                    target_parser = parse_page(target)
                    parsed[target] = target_parser
                if fragment not in target_parser.targets:
                    errors.append(
                        f"{page.relative_to(ROOT)}:{line}: missing anchor '#{fragment}' in "
                        f"{target.relative_to(ROOT)}"
                    )

    if errors:
        print("Website link validation failed:")
        for error in errors:
            print(f" - {error}")
        return 1
    print(f"Website link validation passed: checked {len(pages)} HTML pages.")
    return 0

if __name__ == "__main__":
    sys.exit(main())

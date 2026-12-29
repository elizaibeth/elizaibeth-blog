#!/usr/bin/env python3
"""Check a built Hugo site for broken internal links and images.

Usage:
    hugo && python3 scripts/check-links.py public

Every href, src and srcset that points at this site must resolve to a file in
the build. Links to other websites are not checked here; the weekly "Check
external links" workflow reports on those. Exits 1 if anything is broken.
"""
import pathlib
import re
import sys
import urllib.parse

SITE = "https://elizaibeth.com"
ATTRIBUTE = re.compile(r"""\b(href|src|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)')""", re.I)
SKIP = ("mailto:", "tel:", "javascript:", "data:", "#")


def targets(attribute, value):
    if attribute.lower() == "srcset":
        return [part.split()[0] for part in value.split(",") if part.strip()]
    return [value]


def resolve(root, page, link):
    """Return the file a link should point at, or None for links to other sites."""
    link = link.strip().replace("&amp;", "&")
    if not link or link.startswith(SKIP):
        return None
    if link.startswith(SITE):
        link = link[len(SITE):] or "/"
    elif re.match(r"^([a-z][a-z0-9+.-]*:)?//", link, re.I):
        return None
    path = urllib.parse.unquote(link.split("#")[0].split("?")[0])
    if not path:
        return None
    return root / path.lstrip("/") if path.startswith("/") else page.parent / path


def main():
    root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()
    if not root.is_dir():
        sys.exit(f"{root} is not a directory. Run hugo first.")
    broken = {}
    pages = sorted(root.rglob("*.html"))
    for page in pages:
        html = page.read_text(encoding="utf-8", errors="replace")
        for attribute, double, single in ATTRIBUTE.findall(html):
            for link in targets(attribute, double or single):
                target = resolve(root, page, link)
                if target is None or target.is_file() or (target / "index.html").is_file():
                    continue
                broken.setdefault(link, []).append(page.relative_to(root))
    if not broken:
        print(f"Checked {len(pages)} pages: no broken internal links or images.")
        return
    print(f"{len(broken)} broken internal links or images:\n")
    for link, found_on in sorted(broken.items()):
        print(f"  {link}")
        for page in found_on[:3]:
            print(f"      on {page}")
        if len(found_on) > 3:
            print(f"      and {len(found_on) - 3} more pages")
    sys.exit(1)


if __name__ == "__main__":
    main()

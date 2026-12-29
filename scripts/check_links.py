"""Validate internal links, assets and fragments in production HTML.
Use --manifest only when auditing a text-only snapshot of tracked files.
"""
import argparse
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://myahlovvlad.github.io"
EXCLUDED = {".git", ".github", "pr-preview", "docs", "source-material"}

class Page(HTMLParser):
    def __init__(self, content):
        super().__init__(convert_charrefs=True)
        self.ids, self.refs = set(), []
        self.feed(content)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("name"):
            self.ids.add(attrs["name"])
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.refs.append(attrs[key])

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", type=Path)
    args = parser.parse_args()
    paths = set(json.loads(args.manifest.read_text())) if args.manifest else {
        p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*") if p.is_file()
    }
    paths = {p for p in paths if p.split("/")[0] not in EXCLUDED}
    pages = {p: Page((ROOT / p).read_text(encoding="utf-8")) for p in sorted(paths) if p.endswith(".html")}
    errors = []
    for path, page in pages.items():
        route = "/" + path.removesuffix("index.html") if path.endswith("/index.html") or path == "index.html" else "/" + path
        for ref in page.refs:
            url = urlsplit(urljoin(ORIGIN + route, ref))
            if url.scheme not in {"http", "https"} or url.netloc != urlsplit(ORIGIN).netloc:
                continue
            target = unquote(url.path).lstrip("/")
            if not target or url.path.endswith("/"):
                target += "index.html"
            elif target not in paths and target + "/index.html" in paths:
                target += "/index.html"
            if target not in paths:
                errors.append(f"{path}: missing {ref}")
            elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids and not url.fragment.startswith(":~:text="):
                errors.append(f"{path}: missing fragment {ref}")
    print(f"Checked {len(pages)} HTML pages; {len(errors)} internal link errors")
    for error in errors:
        print(error)
    return bool(errors)

if __name__ == "__main__":
    raise SystemExit(main())

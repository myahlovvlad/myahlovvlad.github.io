"""Check local bilingual routes and training records without starting a server."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
import csv
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "https://myahlovvlad.github.io"
ROUTES = ("evidence/", "articles/sdlc-ai.html", "cases/uvvis-oq.html",
          "cases/pharmacopoeia-uvvis.html", "projects/run-integrity.html")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links = []
        self.headings = 0
        self.alternates = {}
        self.canonical = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag == "h1":
            self.headings += 1
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a["href"])
        if tag == "link" and a.get("hreflang"):
            self.alternates[a["hreflang"]] = a["href"]


def check():
    sitemap = {node.text for node in ET.parse(ROOT / "sitemap.xml").findall(".//{*}loc")}
    for lang, prefix in [("ru", "/ru/"), ("en", "/")]:
        folder = ROOT / prefix.strip("/")
        for route in ROUTES:
            path = folder / route
            page = Page(path / "index.html" if path.is_dir() else path)
            assert page.headings == 1, path
            assert page.canonical == [DOMAIN + prefix + route], path
            assert page.canonical[0] in sitemap, path
            for other, base in [("ru", "/ru/"), ("en", "/")]:
                assert page.alternates[other] == DOMAIN + base + route, path
            for href in page.links:
                link = urlsplit(urljoin(prefix + route, href))
                if not link.netloc and not link.scheme:
                    assert (ROOT / link.path.lstrip("/")).exists(), (path, href)
        home = Page(folder / "index.html")
        assert prefix + "evidence/" in home.links
        assert "#roles" in home.links
        assert prefix + "cases/pharmacopoeia-uvvis.html" in home.links
        assert prefix + ROUTES[-1] in Page(folder / "projects/index.html").links
        with (ROOT / "assets" / f"trace-{lang}.csv").open(encoding="utf-8-sig", newline="") as stream:
            header, *rows = csv.reader(stream, delimiter=";")
        assert [r[2] for r in rows] == ["T-07A", "T-07B", "T-07C"]
        assert all(len(r) == len(header) == 7 and r[-2:] == ["", ""] for r in rows)
    print("PASS: bilingual routes, sitemap, links and 2 training matrices")


if __name__ == "__main__":
    check()

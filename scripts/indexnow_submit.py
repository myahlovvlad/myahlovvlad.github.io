"""Notify IndexNow using the existing public ownership key, after deployment."""
from pathlib import Path
import json
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
HOST = "myahlovvlad.github.io"
BASE = "https://" + HOST
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
keyfile = ROOT / "0b3202d8d9c6eca67a6691ccbd19fd4d.txt"
key = keyfile.read_text(encoding="utf-8").strip()
local = {u.text for u in ET.parse(ROOT / "sitemap.xml").findall(".//s:loc", NS)}
with urllib.request.urlopen(BASE + "/sitemap.xml", timeout=30) as res:
    remote = {u.text for u in ET.fromstring(res.read()).findall(".//s:loc", NS)}
if not local or local != remote:
    raise SystemExit("Published sitemap does not match current revision; no submission.")
with urllib.request.urlopen(BASE + "/" + keyfile.name, timeout=30) as res:
    if res.read().decode().strip() != key:
        raise SystemExit("Published ownership key mismatch.")
payload = {"host": HOST, "key": key, "keyLocation": BASE + "/" + keyfile.name, "urlList": sorted(local)}
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=json.dumps(payload).encode(), headers={"Content-Type": "application/json; charset=utf-8"}, method="POST")
try:
    with urllib.request.urlopen(req, timeout=60) as res:
        print("IndexNow HTTP", res.status, "URLs notified:", len(local))
        print("Notification accepted or pending validation; indexing is not guaranteed.")
except urllib.error.HTTPError as exc:
    raise SystemExit("IndexNow failed, HTTP " + str(exc.code))

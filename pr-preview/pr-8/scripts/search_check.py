"""Validate the published HTML, including the on-disk structured data and image map."""
import json
import re
from xml.etree import ElementTree as ET
from seo_geo import BASE, ROOT, Page, enrich, route_file

routes, pages = enrich()
titles, descriptions = set(), set()
for p, content in pages.items():
    assert content == p.read_text(encoding='utf-8'), f'Run python scripts/seo_geo.py --write for {p}'
    page = Page(content)
    assert page.title not in titles, p
    assert page.meta['description'] not in descriptions, p
    titles.add(page.title)
    descriptions.add(page.meta['description'])
    graphs = re.findall(r'<script type="application/ld\+json">(.*?)</script>', content, re.S)
    assert len(graphs) == 1, p
    nodes = json.loads(graphs[0])['@graph']
    assert all(node.get('@id') and node.get('@type') for node in nodes), p
    assert page.alt['x-default'] == page.alt['en'], p
    assert page.meta['og:url'] == page.canonical[0], p
    assert route_file(page.meta['og:image']).is_file(), p

image_map = ET.parse(ROOT/'sitemap-images.xml')
for url in image_map.getroot():
    assert url.findtext('{*}loc') in [BASE + r for r in routes]
    for image in url.findall('{*}image'):
        assert route_file(image.findtext('{*}loc')).is_file()
print('Verified', len(routes), 'unique pages, image map and structured data')

# Vlad Myahlov — Scientific R&D & Systems Engineering

Bilingual static GitHub Pages portfolio: [English](https://myahlovvlad.github.io/) · [Русский](https://myahlovvlad.github.io/ru/).

## Structure
- `index.html`, `ru/index.html`: evidence-first landing pages.
- `projects/`, `ru/projects/`: product and research catalog, maturity and limitations.
- `cases/`, `articles/`, `lab/`, `skills/`, `about/`, `collaboration/` and localized counterparts: engineering methods, writing, demos, skills, biography and contacts.
- `design-system/site.css`, `design-system/site.js`: responsive visual system and interactive educational examples.
- `data/portfolio/`: machine-readable public catalog and evidence records.
- `assets/projects/`: approved product media.
- `sitemap.xml`, `sitemap-images.xml`, `llms.txt`: public discovery.
- `scripts/seo_check.py`, `scripts/seo_geo.py`: static validation and deployment metadata.

## Publication rules
Only permission-cleared materials; label screenshots, synthetic demonstrations and experimental results separately. Never infer measured business benefits or physical validation from an illustration. Archived routes removed from the public catalog must not appear in the sitemap or structured product data. CardVault is excluded from this portfolio; its independent repository is untouched.

## Local checks
```sh
python scripts/seo_check.py
python scripts/seo_geo.py
python -m http.server 8000
```
The Pages workflow enriches and validates the static site before deployment. See `docs/MEDIA_REQUESTS.md` for evidence intake guidance.

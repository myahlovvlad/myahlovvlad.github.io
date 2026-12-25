# Context Pack — Portfolio Rebuild

## Existing site (verify current branch before relying on this snapshot)
Repository: `myahlovvlad/myahlovvlad.github.io`, static GitHub Pages, English `/`, Russian `/ru/`.
Existing: `index.html`, `ru/index.html`, `cases/`, `projects/`, `articles/`, `lab/`, `data/portfolio/`, `design-system/site.css`, `design-system/site.js`, `assets/projects/`, `docs/MEDIA_REQUESTS.md`, `scripts/seo_check.py`, `scripts/seo_geo.py`.
Preserve routes and crawlability. Audit current markup, styles, scripts, existing tests and deployment before changing.

## Positioning
Interdisciplinary engineer: scientific research -> instrumentation -> software -> verification -> product. Primary audience: R&D leaders and research teams. Secondary paths: international careers and engineering collaboration/consulting. Equal-quality EN/RU, not machine-translated fragments.

## Editorial flagship candidates
1. Scientific instrument software / SpectroNex (EC5X-ST): acquisition workflow, instrument control, spectrum visualization, export, validation boundaries. Require actual screen recordings and hardware evidence before physical claims.
2. LCD-bitmap IDE: user-authored desktop product; supplied screenshots show LCD editor (128x64), FSM graph, physical control-panel designer, RU/EN/ZH text registry. Screenshot demo project shows 11 FSM states, 24 transitions, 11 screens, 8 panel objects and 126 text rows; do not present as platform limits. One screenshot has three missing FSM button bindings: explain diagnostic capability, not a fully passing validation.
3. Firmware reconstruction and differential verification: original vs reconstructed behavior, Renode / 8051 emulation where relevant, golden masters, traceability, hardware qualification boundary. Never expose vendor IP.
4. MoleculeLab / scientific computing: molecular workflows, calculations and reference tests; label alpha/incomplete functions.
5. LabMan Peltier Sipper System / SpectroBridge: localization, HMI design, operator flows and instrumentation. The LabMan `emulator/core.js` executes 8051 HEX instructions in a modeled environment, while `v3/` is a separate browser model, not equivalent execution of graphic APROM. Do not conflate them.

## Content forms
Home: editorial statement and 3–5 selected works, not a tiled repository dump.
Case: problem -> constraints -> individual contribution -> decisions -> actual implementation -> test evidence -> limitations -> next step.
Research/Methods: Harness Engineering, hypothesis-to-MVP with Codex, evidence-driven SDLC and AI-assisted engineering traceability.
Interactive Lab: educational instrument models and bounded firmware demos, with model assumptions and explicit labels.

## Proof taxonomy
E0 concept; E1 executable prototype; E2 reproducible software verification; E3 documented hardware testing; E4 demonstrated operational outcome. Assign to each *claim*, not to a project globally. Show development maturity separately. Preserve artifact ID, commit/version, date, conditions, expected/actual, limitations and publication clearance.

## Media
Prioritize user-supplied LCD IDE screenshots, real SpectroNex capture (confirm actual file availability), real instrument photography, plots with units/source data, sanitized test artifacts, short silent clips, architecture diagrams, and actual 3D assets if rights-cleared. Do not substitute generative images for evidence.

## IP/publication
Public repository != unlimited right to republish vendor assets. Personal authorship != clearance for employer material. Redact customer data, credentials, serial numbers, confidential protocols, firmware binaries and private logs. Any unreviewed material remains local/private.

## Content hygiene
Avoid unsupported claims of certification, GMP compliance, 21 CFR Part 11 compliance, metrological qualification, customer adoption or economic gains. A standards-aligned design intent is not validated compliance. Attribute AI-assisted code honestly with specific human design, review and verification responsibilities.

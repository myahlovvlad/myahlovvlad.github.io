# Public portfolio production brief — 28 Dec 2026

## Positioning
**Scientific software & instrumentation engineer.** I turn laboratory and embedded-system constraints into testable instrument software, firmware-analysis workflows and accessible operator interfaces. AI-assisted development uses Codex/Claude Code as tools under explicit specifications, architecture ownership, traceable tests and human review.

## Three flagship narratives
### Case 1 — Firmware Research: before / after / proof
Show the actual instrument and original screen, boot original binary in Renode (where verified), compare with localized/reconstructed version, explain architecture + test matrix, link permitted evidence. Group ECROS 53XX, ECROS 5400UV and 55XX/56XX as clearly separated sub-stories, each with its own hardware model and evidence tier. Add a technical article and an optional local replayable web viewer using non-proprietary frames.
### Case 2 — Measurement Software: PC-to-instrument-to-report
XL5X00 / SpectroBridge exports from UART to XLSX and calibration handling; EC5X-ST / SpectroNex demonstrates controlled spectral workflows and trace. Use an actual sanitized recording with stage captions, not generic cinematic visualization. Explain Tauri/Rust/TypeScript/Python layers and verification boundaries.
### Case 3 — Embedded HMI: LabMan before / after
Show the original menu and pain, 8051 emulation / localized firmware, then separate v3 web design. Demonstrate time, volume, rinse, flow and error-handling state transitions. Mark which results were observed on actual equipment, emulated from machine code or mocked in web v3.

## Landing page structure
1. Hero: positioning, three concise capabilities (instrument software, firmware reconstruction, verification), link to Case 1 and contact.
2. Large media-first flagship Case 1 and Case 2, followed by Case 3.
3. Evidence register (type, date, version, tested configuration, source, limit), not vanity metrics.
4. Three-stage professional progression / timeline with short outcomes.
5. Supporting tools: LCD-bitmap IDE, computational chemistry research and educational work.
6. Contact and concise collaboration/vacancy directions.
Navigation: Work / Cases / Articles / About / Contact, with RU/EN.

## Before/after presentation
Use an accessible two-panel viewer instead of deceptive draggable image overlays when screens differ in aspect ratio. Label **original vendor firmware**, **reconstructed firmware**, **web design simulation**. Record which images are real device photos, emulator output, UI mockups or documented screenshots. Provide alternate descriptions and download links. Do not invent test outcome metrics.

## Article outline (each flagship)
1. Engineering challenge, constraints and context.
2. Baseline / what existed.
3. Reverse engineering or workflow architecture.
4. Personal contribution, AI tooling and verification ownership.
5. Decisions, discarded approaches, reproduced tests.
6. Before / after demonstration.
7. Evidence index + limitations + rights/licensing.
8. Reproducibility instructions / contact.

## Resume summary proposal
**Scientific Software / Embedded Systems Engineer** — 2026: AI-assisted full-stack laboratory applications (Rust, TypeScript, Python), instrument communication, firmware reconstruction and emulation, Renode, HMI/FSM, test automation. **2024–2025: Laboratory methodologist / QA engineer** — device specifications, measurement workflows, QA protocols, metrological support, documentation. **2019–2024: STEM educator / analytical chemistry** — laboratory methods, training and technical mentorship. All role dates and titles must be reconciled with employment records before publication.

## Acceptance criteria
- Three cases show a concrete before/after and at least one direct artifact link, plus named personal contribution.
- Every screenshot and video has a provenance and privacy review.
- Search metadata and RU/EN mirrors are consistent and SEO CI passes.
- Case 1 states Renode model, binary source (where publishable), SHA or revision, reproducible tests, and hardware evidence separately.
- No proprietary firmware source, customer secrets, signed test protocols or real-data logs are released without approval.
- Each case has concise call-to-action linking to relevant collaboration/contact.
- Links to resume, GitHub and portfolio work without authentication; underlying commercial repos can remain private.

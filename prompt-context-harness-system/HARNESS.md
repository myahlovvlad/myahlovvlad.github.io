# Prompt / Context / Verification Harness

## Source-of-truth precedence
1. Human-approved requirements and publication permissions.
2. Repository source and immutable commit IDs.
3. Raw test artifacts and documented hardware measurements.
4. Dated project documentation.
5. Agent interpretation (explicitly labeled).
Never treat a screenshot or generated prose as proof of unseen behavior.

## Phase workflow
S0 DISCOVER (read-only): inventory routes, dependencies, CI, assets, responsive states, bilingual coverage, SEO, accessibility, performance and claims. Output baseline and risk register.
S1 EVIDENCE: claim ledger + permission matrix + media inventory. No unverified facts in production copy.
S2 ART DIRECTION: coded prototypes and screenshots, original content-driven compositions; human selects.
S3 BUILD: smallest viable vertical slice (home + one complete flagship case), then expand.
S4 INTERACTIVE: integrate only bounded, validated demos with source and simulation labels.
S5 VERIFY: independent reviewer and repeatable checks on final commit.
S6 RELEASE: evidence and rights approval before any public commit -> clean draft PR -> independent review -> human merge approval -> deployment checks. Preview requires explicit approval of the exact revision.

## Required ledgers
Only the public, cleared claim ledger may enter this repository. Private evidence and sensitive metadata stay in an authorized private location.
Claim ledger fields: claim_id, language, project, statement, evidence_ref, commit/version, conditions, E0–E4, limitations, author_role, clearance, status.
Asset manifest fields: asset_id, origin, creator, permission, visible identifiers, dimensions, intended use, alt/caption, optimization, checksum.
Decision log fields: ADR id, options, decision, reason, rejected alternatives, rollback.

## Harness tests
- Static: current `python scripts/seo_check.py` and `python scripts/seo_geo.py` (inspect expected environment first).
- Links: no dead internal routes, EN/RU links reciprocal, sitemap consistent with published pages.
- Browser: desktop 1440/1280, tablet 768, mobile 390/360; capture home, all flagship cases, menu, galleries, embeds, error states.
- A11y: keyboard order, focus visibility, landmarks/headings, contrast, captions/transcripts, reduced motion, alt text; automated checks plus manual review.
- Performance: measure actual Lighthouse/Web Vitals on representative pages; set budgets only after baseline; avoid blocking 3D and layout shifts.
- Evidence: verify every claim against source and distinguish simulated, software-verified, hardware-verified, field-deployed.
- Security: inspect all changed files and history before push. No credentials, proprietary binaries, employer source, private names, identifiers, logs, archives, embedded payloads, or private evidence in any public path or build output. Review videos (frames/audio/subtitles), metadata, licenses, synthetic fixture origins, source maps and generated assets. Preview must use a restricted public site allowlist and never copy the whole checkout.
- Localization: EN/RU equal factual content, correct terminology and metadata, no orphan untranslated sections.
- Regression: screenshot diffs reviewed for intentional changes, functionality and existing routes preserved.

## Failure rules
Do not mark tests PASS without executed command and dated output. If browser or tooling unavailable, record NOT RUN and exact manual follow-up. Never claim hardware tests from browser simulation; no protocol or video may be published without asset-specific clearance. Do not update Golden Master merely to make tests green. No merge without owner approval.

## Acceptance report template
- Commit/branch and changed-file inventory
- Requirements -> evidence mapping
- Checks executed (command, result, artifact)
- Visual review at each viewport
- Accessibility/SEO/performance findings
- Claim/IP clearance summary
- Unverified items and release blockers
- Gate: OPEN / BLOCKED / APPROVED_BY_HUMAN (only with actual approval)

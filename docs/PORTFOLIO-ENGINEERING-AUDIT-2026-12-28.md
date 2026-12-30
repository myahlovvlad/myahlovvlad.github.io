# Engineering portfolio audit — 2026-12-28

Scope: 27 repositories visible under myahlovvlad (17 public, 10 private) and the root static portfolio.

## Findings
- Successful Pages deployment on 2026-12-27: [Actions run](https://github.com/myahlovvlad/myahlovvlad.github.io/actions/runs/52096291937). Live availability and Google/Yandex indexed-page counts have NOT been verified.
- Prior custom deployment failed 2026-12-14 due to two artifacts named `github-pages`: [failed run](https://github.com/myahlovvlad/myahlovvlad.github.io/actions/runs/49359305687). GitHub's automatic Pages deployment subsequently passed. Resolve deployment-source ambiguity before modifying Pages settings.
- `robots.txt` allows indexing except `/pr-preview/`; sitemap, canonical and RU/EN hreflang exist. IndexNow successful execution was recorded 2026-12-13, later notifications were skipped after unsuccessful deployments. A successful action is not proof of indexing.
- Landing page leads with LCD IDE, EnzymeKinetics, Instrument Lab and Q2SC; instrument firmware reconstruction, Renode execution, comparative qualification and Excel bridge are comparatively under-promoted.
- Existing case pages often show **educational mock interactions**, not direct evidence from original firmware or real hardware. Label them precisely.

## Priority proof stories
1. **Instrument firmware reconstruction and executable emulation**: ECROS 53XX, ECROS 5400UV, ECROS 55XX/56XX; separate original, reconstructed and emulator outcomes. Suggested sources: `Reverse_firmware_ECROS-5400UV` (public), `Reverse-engineering-firmware-PE-5400UV` (public), `Reverse_firmware_ECROS-5300` (private), `LCD-bitmap-IDE` (public). Do not imply that a mock simulator is the original firmware running in Renode unless execution logs show that.
2. **Measurement software and controlled data transfer**: XL5X00/SpectroBridge and EC5X-ST/SpectroNex; reproducible transfer, serial protocol evidence, spreadsheet workflow and architecture. Sources: `spectrobridge-tauri`, `SpectroNex`, `wavelength-scan` (private).
3. **Embedded HMI redesign**: LabMan Peltier Sipper System, original to localized to redesign; compare original bench frames with emulator and web v3. Sources: `Reverse-engineering-Peltier-Sipper-System-LabMan` (private). Note that web v3 is not itself the bench HEX.

## Publication boundaries (P0)
- Confirm permission to publish work products, original manufacturer firmware, device-specific technical data, photographs, test protocols, client/company names, and commercial source code. **A GitHub public repository does not demonstrate ownership/licensing of embedded original firmware.**
- Export only a clean standalone demonstration with mock/synthetic signals and synthetic calibration data. Remove passwords, tokens, serial numbers, third-party proprietary binaries, private URLs, and sensitive internal logs.
- Evidence tiers: **recorded physical test**, **original binary executed in emulator**, **reconstructed binary executed in emulator**, **mock GUI/behavioral model**, **proposed design**. No cross-tier equivalence claims.
- The 2026-12-25 comparative physical tests of ECROS-5300VI and 5310 are author-reported; retain protocol references and transcribed results before public claims. Repo README currently says ECROS-5310 hardware tests unconfirmed: reconcile.

## Media
Requested Windows local asset: `C:\Users\myahl\Documents\GitHub\Video-montage Codex\EC5X-ST-Product-Film-v2-Music.mp4`. This chat's GitHub connector cannot access a Windows local path. Upload the MP4 to a visible location or publish a reviewed video to a suitable streaming host; prefer privacy-safe, permission-cleared clip and poster, subtitles, transcript. Avoid embedding a large MP4 into the site git tree.
Other needed clips: XL5X00 operator-to-XLSX flow; LabMan original/translated HMI and v3 prototype (separately labeled); 53XX and 5400 original vs reconstructed emulation; 55XX/56XX Renode boot and workflow where verified.

## SEO/availability checklist
- Verify HTTP 200 for /, /ru/, /robots.txt, /sitemap.xml, /sitemap-images.xml, three case URLs; verify HTTPS, headers and no noindex.
- Verify exact Pages publishing source and ensure only one workflow uploads `github-pages` per run.
- Check for mixed canonical, unlinked pages, sitemap stale URLs and duplicate URLs, especially `pr-preview`; run `python scripts/seo_check.py` and `python scripts/seo_geo.py`.
- Inspect Search Console URL Inspection and Yandex Webmaster Indexing → Searchable pages; submit canonical sitemap and request indexing of the primary three case pages.
- Acquire links from GitHub profile, LinkedIn, articles and relevant professional profiles.

## Presentation requirements
Each flagship case: issue → original behavior → investigation/constraints → architecture and personal responsibility → interactive replay/video → evidence and comparison → limitations → article → code/release where permitted → contact CTA. Use RU/EN. Make result visible in first viewport; no abstract portfolio filler.

## Professional progression
2019–2024 STEM teaching, analytical chemistry and biotech foundations;
2024–2025 laboratory method development, specifications, QA/testing, verification and metrology;
2026 AI-assisted full-stack software development, Rust/Python/TypeScript, firmware research, reconstructed firmware, Renode, HMI and programmable video production.
Avoid describing 2026 as merely 'vibe coding': explicitly show requirement ownership, architecture decisions, test harness, reproducibility and final human acceptance.

## Release gate
Three independent proof pages, at least one runnable approved demo, and four short videos with before/after provenance. No numerical claims without signed/traceable artifacts. Do not delay job applications until all material is published.

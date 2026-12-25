# Engineering Evidence Registry — Publication Candidate v0.1

**Status:** editorial draft; NOT publication clearance. **Date:** 2026-12-25. Source snapshot: connected GitHub README files on default branches and user-provided LCD IDE screenshots in conversation. No tests were executed in this registry creation. The SpectroNex video was described by the owner but is not yet accessible as a verified file.

## Rules
- One claim per row, not one 'verified' badge per project.
- `E0` concept, `E1` executable implementation, `E2` software test/reference comparison, `E3` hardware test with recorded protocol, `E4` operational/business impact with independent evidence.
- Levels below are *current evidence ceiling inferred from inspected sources*, not independently rerun tests.
- Publication state: `PUBLIC_CANDIDATE` (publicly sourced, still editorial review), `MEDIA_INTAKE` (owner's attachment not yet committed), `PERMISSION_REQUIRED` (employer/private/vendor), `INTERNAL_ONLY` (not for publication), `BLOCKED` (unsupported claim).
- A repository being publicly visible does not clear embedded vendor material. Publishing original firmware, vendor assets, internal reports or private code is prohibited without explicit rights clearance.
- Hardware test reported by the author remains `owner-reported` until its signed/redacted protocol or equivalent trace is inspected. E3 requires actual protocol, not recollection.

## Register (canonical IDs)
| ID | Project | Publishable claim draft (subject to review) | Source / evidence | Evidence ceiling | Publication state | Required action |
|---|---|---|---|---|---|---|
| LCD-001 | LCD-bitmap IDE | The project provides a monochrome 128×64 LCD editor and portable .lcdproj model. | Public README, project docs | E1 | PUBLIC_CANDIDATE | Record exact release/tag/commit and capture workflow |
| LCD-002 | LCD-bitmap IDE | The UI includes FSM states/transitions and physical button binding. | Public README + owner screenshot FSM/control-panel | E1 | MEDIA_INTAKE | Asset ingestion, metadata, screen version |
| LCD-003 | LCD-bitmap IDE | The interface includes a RU/EN/ZH text registry. | Owner screenshot of localization registry | E1 | MEDIA_INTAKE | Confirm runtime export behavior separately |
| LCD-004 | LCD-bitmap IDE | Desktop installers are described for Windows, Linux and macOS. | Public README release links | E1 | PUBLIC_CANDIDATE | Verify release assets actually downloadable; no claim of all OS acceptance |
| LCD-005 | LCD-bitmap IDE | Demo project screenshot shows 11 states, 24 transitions, 11 screens, 8 panel items, 126 strings. | Four user-provided screenshots | E1 | MEDIA_INTAKE | Verify legibility; label demo project values, not product limits |
| LCD-006 | LCD-bitmap IDE | Panel designer detects unbound FSM controls. | Owner screenshot with three warnings | E1 | MEDIA_INTAKE | Describe diagnostic warnings; do not claim all bindings valid |
| SNX-001 | SpectroNex / EC5X-ST | Python-based measurement workflows and Rust migration coexist; full native migration remains incomplete. | Private README | E1 | PERMISSION_REQUIRED | Employer permission + sanitized architecture |
| SNX-002 | SpectroNex / EC5X-ST | Spectrum scanning and baseline workflows are implemented in Python; Rust end-to-end GUI workflow is not yet complete. | Private README and test matrix references | E1 | PERMISSION_REQUIRED | Obtain permission, real capture and test record |
| SNX-003 | SpectroNex / EC5X-ST | Hardware trials involve ECROS-5501 and ECROS-5621. | Private README, dated test documentation referenced | E2 candidate | PERMISSION_REQUIRED | Review specific reports, protocol, instrument IDs removed |
| SNX-004 | SpectroNex / EC5X-ST | Native Stage II qualification and full workflow acceptance are complete. | Private README contradicts claim; 13 failed acceptance checks documented | none | BLOCKED | Do not publish as achievement |
| SNX-005 | SpectroNex / EC5X-ST | A real dual-beam spectrum scan was recorded. | Owner statement; raw video not yet verified in file intake | unassigned | MEDIA_INTAKE | Receive video, inspect contents, confirm instrument/version/permissions |
| EC-001 | ECROS-5300 firmware | A reconstructed firmware implementation, emulator/test artifacts and documentation exist. | Private README and repository paths | E1/E2 candidate | PERMISSION_REQUIRED | Verify exact release SHA and test reports, publication rights |
| EC-002 | ECROS-5300 firmware | Reconstructed and original firmware passed comparative metrological and behavioral tests on 2026-12-25. | Owner report of paper protocol | E3 pending | PERMISSION_REQUIRED | Digitize/anonymize protocol, record conditions/limits/signatures and scope |
| EC-003 | ECROS-5300 firmware | Response time improved by several milliseconds. | Owner report | E3 pending | PERMISSION_REQUIRED | Obtain timing method, raw results, uncertainty and repeatability |
| EC-004 | ECROS-5300 firmware | Both ECROS-5300VI and ECROS-5310 passed full hardware acceptance. | Not established in inspected README | none | BLOCKED | Do not claim until separate records exist |
| LAB-001 | LabMan Peltier Sipper | Two modified APROM variants exist: classic RU and graphic RU. | Private README, bench/01_classic_BENCH.hex, bench/02_graphic_BENCH.hex | E1 | PERMISSION_REQUIRED | Check vendor/employer IP and safe illustration rights |
| LAB-002 | LabMan Peltier Sipper | 8051 HEX emulator produced LCD frames for graphic version. | Private README, emulator/core.js, docs/lcd/ | E2 candidate | PERMISSION_REQUIRED | Re-run version-pinned test; sanitized public frame permission |
| LAB-003 | LabMan Peltier Sipper | Graphic version booted on hardware and pump speed adjustment worked 2026-12-24. | Owner report in private README | E3 pending | PERMISSION_REQUIRED | Hardware log/protocol; no metrology/thermostat claim |
| LAB-004 | LabMan Peltier Sipper | Actual flow rate and thermoregulation are qualified. | Private README explicitly says not verified | none | BLOCKED | Physical measurement and test protocol required |
| LAB-005 | LabMan Peltier Sipper | Browser v3 is behaviorally equivalent to executing graphic HEX. | Private README explicitly distinguishes them | none | BLOCKED | Must label browser model separately |
| BRG-001 | XL5X00 / SpectroBridge | Application implements instrument packet handling and Excel mapping workflows. | Private README, scenario checks | E1 | PERMISSION_REQUIRED | Sanitized demo with synthetic data; review release and tests |
| BRG-002 | XL5X00 / SpectroBridge | Windows/Linux/macOS build workflows are configured. | Private README and Actions reference | E1 | PERMISSION_REQUIRED | Verify CI jobs and real install evidence before claiming cross-platform qualification |
| MOL-001 | MoleculeLab | Rust-first local workflow includes SMILES import, descriptor execution, SQLite history and exports in development. | Public README, architecture/verification plan | E1 | PUBLIC_CANDIDATE | Reproduce T01 run and pin commit |
| MOL-002 | MoleculeLab | Scientific correctness across all future compute engines is established. | README explicitly limits current scope | none | BLOCKED | Publish only qualified methods and their cases |
| ENZ-001 | EnzymeKinetics-Prediction | Public benchmark reports baseline kcat R²=0.3677 and physical v2 R²=0.3481; no robust improvement established. | Public README, docs/benchmarks/v2/README.md | E2 candidate | PUBLIC_CANDIDATE | Verify dataset/split/seed and figure source |
| ENZ-002 | EnzymeKinetics-Prediction | Km R² changes from 0.5031 to 0.5119 on reported test, single seed. | Public README and benchmark docs | E2 candidate | PUBLIC_CANDIDATE | Explicitly state limitations; no general improvement claim |
| ENZ-003 | EnzymeKinetics-Prediction | Physically validated kcat predictions are achieved. | README says not achieved | none | BLOCKED | Do not publish |

## Authorship and AI provenance
For each case record: problem owner, requirements author, architecture, implementation contributions, AI assistance, review responsibility, verification responsibility, employer/customer role and permission. Do not assume ownership from a personal GitHub account alone.

## Publication decision
**Wave 1:** LCD-bitmap IDE, selected public MoleculeLab and EnzymeKinetics methods with source-backed limitations.
**Wave 2 (after approval):** SpectroNex, ECROS-5300 firmware, LabMan, SpectroBridge sanitized case studies.
No automatic deployment. Every `PUBLIC_CANDIDATE` still needs editorial and media/license review.

# Public Engineering Evidence Registry — v0.2

Owner-approved publication scope: original personal projects and rights-cleared evidence only. Sources inspected on 2026-12-27. This is a **public planning ledger**, not a test report, validation statement or deployment approval. Tests were not rerun. Original personal-project scope approved by the owner; dependency and asset licensing and evidence gates remain required.

| ID | Project | Source-backed statement | Public source | Evidence status | Next verification gate |
|---|---|---|---|---|---|
| LCD-001 | LCD-bitmap IDE | Public documentation describes a 128×64 monochrome LCD editor and portable .lcdproj project model. | https://github.com/myahlovvlad/LCD-bitmap-IDE | E1 documentation | Record release/tag and capture neutral demo. |
| LCD-002 | LCD-bitmap IDE | Public documentation describes FSM states/transitions and physical button binding. | https://github.com/myahlovvlad/LCD-bitmap-IDE | E1 documentation | Run a version-pinned neutral demo before claiming behavior. |
| LCD-003 | LCD-bitmap IDE | Public documentation describes a multilingual text registry and CSV export. | https://github.com/myahlovvlad/LCD-bitmap-IDE | E1 documentation | Confirm languages and export in a neutral demo. |
| LCD-004 | LCD-bitmap IDE | README lists Windows, Linux and macOS desktop release artifacts. | https://github.com/myahlovvlad/LCD-bitmap-IDE/releases | E1 documentation | Check downloads and installation separately; no OS qualification claim. |
| MOL-001 | MoleculeLab | README describes the local desktop 0.1 development workflow: SMILES, descriptors, SQLite history and exports. | https://github.com/myahlovvlad/MoleculeLab | E1 documentation | Reproduce T01 and pin the method scope/version. |
| ENZ-001 | EnzymeKinetics-Prediction | README reports kcat test R² 0.3677 baseline versus 0.3481 physical v2; no robust gain. | https://github.com/myahlovvlad/EnzymeKinetics-Prediction/blob/main/README.md | E2 reported, not independently rerun | Single seed 42; previously inspected test; verify split and source artifact before promoting. |
| ENZ-002 | EnzymeKinetics-Prediction | README reports Km test R² 0.5031 baseline versus 0.5119 physical v2; no general improvement claim. | https://github.com/myahlovvlad/EnzymeKinetics-Prediction/blob/main/README.md | E2 reported, not independently rerun | Single seed 42, 4113 test rows after exclusion; verify split and source artifact. |

## Public demonstration policy
- Original, rights-cleared software and emulators may be demonstrated as evidence after source and asset review. Use synthetic fixtures, neutral HMI and public dependencies. Never embed or distribute unapproved third-party firmware, code, dumps, identifiers, internal logs or data, including as base64, generated assets or client-side bundles.
- Separate software execution, synthetic simulation, hardware observations, documented physical testing and operational outcomes. A browser mock is not proof of firmware execution.
- Methodological articles may describe general problem framing, reverse-engineering workflow, emulation, differential verification and AI-assisted engineering without identifying any restricted implementation.
- Presentation videos and anonymized protocols require individual permission and content review before intake; show no confidential interfaces, source, raw device data or identifiers. An anonymized protocol must retain necessary conditions, scope and limitations; publication is not certification.
- Only list claims supported by the public source. Record artifact version/hash, method, conditions, expected/actual result and limitation before advancing the evidence level. Never claim independent verification without a run.

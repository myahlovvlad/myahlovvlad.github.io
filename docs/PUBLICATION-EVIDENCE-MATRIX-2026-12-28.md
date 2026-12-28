# Public case evidence matrix — initial audit

| Case | GitHub source | Source visibility | Observable evidence | Gap / next action |
|---|---|---|---|---|
| ECROS 5400UV | [Reverse_firmware_ECROS-5400UV](https://github.com/myahlovvlad/Reverse_firmware_ECROS-5400UV) | Public | Renode STM32F107VCT6 boot model, screenshots, UART traces, RU localization, routes and saved reports | Validate reproduction instructions on clean machine; confirm rights to embedded original HEX and images before linking binaries prominently |
| PE-5400UV | [Reverse-engineering-firmware-PE-5400UV](https://github.com/myahlovvlad/Reverse-engineering-firmware-PE-5400UV) | Public | 8051 emulation, test reports, original binary execution, C-based editable twin | Separate from ECROS 5400UV and avoid conflating models |
| ECROS 5300VI/5310 | Reverse_firmware_ECROS-5300 | Private | Reconstructed C/Rust, Renode traces, UART CLI specification, tests, LCD screenshots, hardware test documentation | Request permission; extract redacted screenshots and test report; reconcile README hardware validation wording |
| ECROS 55XX/56XX | LCD-bitmap-IDE + related private projects | Mixed | ECROS5501 simulator, test code; Renode artifacts for each device **not yet individually validated** | Identify canonical firmware repo and exact binary/board/trace per model; label GUI mock vs firmware execution |
| XL5X00 (SpectroBridge) | spectrobridge-tauri | Private | Tauri/Rust interface, spreadsheet transfer and calibration import/export, guides, scenario tests | Expose standalone mock data demo, approved film and redacted architecture |
| EC5X-ST / SpectroNex | SpectroNex | Private | Python/Rust backends, measurements, acceptance and traceability, offline installers | Publish redacted diagrams and staged verified results only; distinguish Python/Rust and emulator/hardware acceptance |
| LabMan Peltier Sipper | Reverse-engineering-Peltier-Sipper-System-LabMan | Private | Original vs Russian interface, 8051 firmware emulation, v2 bench, v3 web HMI and FSM tests | Web v3 is independent from physical bench HEX; flow-rate dosing and thermostat not metrically verified; clear rights before publish |
| LCD-bitmap IDE | [LCD-bitmap-IDE](https://github.com/myahlovvlad/LCD-bitmap-IDE) | Public | Open UI source, visual screenshots, state editor, release installers and tests | Secondary supporting case and reusable technology, not a replacement for flagship firmware proof |

**Publication permissions pending:** Manufacturer binaries, instrument test reports, ownership of firmware/code and photographs must be explicitly cleared before public release. Public-ready media require a provenance statement.

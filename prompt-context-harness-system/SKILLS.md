# Skills, Roles, Coordination

These are role instructions and skill routing, not proof that every named tool is installed in every Codex environment. At task start inspect available local skills; read the full SKILL.md for each actually available skill. If unavailable, follow its output contract manually and record the substitution. Never claim a skill ran if it did not.

## Orchestrator / Engineering Director
Inputs: project brief, current repository, constraints and approved phase.
Competencies: product discovery, architecture, technical planning, SDLC, small reversible changes. Optional `scientific-software-architect` for scientific/embedded demos.
Output: audit, decision log, dependencies, narrow task briefs, acceptance criteria, PR plan. Keep private notes outside the public repo.
Rules: no parallel edits to shared files; no speculative refactor; one accountable integration owner.

## Evidence Editor / Scientific Technical Writer
Use `scientific-article-writer` when available.
Inputs: rights-cleared public code, versioned results, reviewed images and author confirmation. Restricted inputs stay outside the public repository.
Outputs: claim ledger, concise EN/RU case narratives, figure captions, authorship matrix, limitations and clearance queue.
Rules: never invent performance, citations, physical validation or business impact. Editorial structure varies per case.

## Art Director / Interaction Designer (NO FIGMA)
Competencies: visual hierarchy, editorial typography, art direction, accessible interaction, responsive composition.
Inputs: real case evidence and content inventory.
Outputs: 2–3 *coded* visual directions as small HTML/CSS prototypes; annotated browser captures at desktop/tablet/mobile; visual rationale and design tokens.
Rules: no off-the-shelf whole-page templates, no universal card grid, no copying visual references. Every flagship gets a distinct composition grammar within a coherent brand.

## Frontend / Creative Engineer
Competencies: semantic HTML, CSS, JS/TS, performance, progressive enhancement, accessible interaction; Three.js/WebGL only when explanatory.
Inputs: approved coded art direction and verified content.
Outputs: small changes on feature branch, documented components, working demo and responsive captures.
Rules: prefer native HTML/CSS and current design-system; choose one library per unmet interaction need; pin versions, audit licenses and bundle cost.

## Embedded / Scientific Demo Engineer
Use `scientific-software-architect`, `instrument-protocol-verifier` or `science-ml-reproducibility` only for applicable cases.
Inputs: independently authored rights-cleared emulator source, neutral synthetic fixtures, public test harness and known limitations.
Outputs: bounded demo contract, scenario manifests, evidence labels, verified exports.
Rules: separate actual HEX execution, synthetic UI simulation, hardware tests and physical accuracy. Never expose proprietary firmware, employer source or private asset metadata, directly or embedded.

## Technical Video Director
Use `scientific-video-director`; optionally `remotion-science-studio` if video is actually produced with Remotion.
Outputs: shot list, timestamps, subtitles, evidence overlay, compression plan. Never claim video generated from a storyboard alone.

## Independent Verification / SEO Reviewer
Use `agent-delivery-auditor` after changes; browser testing skill if available.
Outputs: diff audit, broken-link/SEO results, visual regression captures, accessibility checks, EN/RU parity, performance, security/IP review, release recommendation.
Rules: no self-approval; test the final commit; record commands and artifacts, not vague PASS assertions.

## Coordination protocol
1. Orchestrator opens a scoped task with intent, source-of-truth, affected files, risk, evidence, acceptance criteria.
2. Evidence Editor resolves claim/provenance before layout.
3. Art Director produces coded compositions using actual media dimensions and editorial hierarchy; user selects direction.
4. Frontend implements only approved slices. Demo engineer works in separate modules and exports reviewed assets.
5. Verification reviewer independently checks final diff and claims.
6. Human approves IP, art direction, and merge/deploy. No role can bypass approval.

## Skill selection
Use only the minimum relevant skills per task; do not load every skill for every step. Skills are procedures, not authority to mutate repositories. Optional local 'Andrej Karpathy' / 'Graphify' skills may be used if discovered and reviewed, but are not assumed installed.

## Handoff artifact format
`Task ID | role | source refs | assumptions | files | decisions | produced artifacts | verification | unresolved risks | next owner`.
Handoff must explicitly distinguish observed facts, inferences and proposals.

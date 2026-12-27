# Bespoke Design Direction — No AI Slop

## Quality bar
Target the editorial rigor, art direction, performance and finish expected of a bespoke ~$10k professional portfolio. This is a design ambition, not an assertion of price.

## Visual thesis
'Engineering as evidence.' Let real instruments, LCD pixels, FSM transitions, spectra, code diffs, and scientific diagrams determine the visual language. Contrast precision/measurement with human-readable narrative. The site should feel like a curated technical exhibition, not a software startup template.

## Composition principles
- Art-direct each section according to its content: a spectrum may occupy a wide analytical field; a firmware case can use a side-by-side sequence; an IDE case can use a large annotated interface and stepwise workflow; a molecular case can foreground an interactive model.
- Avoid repeated three-card rows, repeated 50/50 split sections, identical hero blocks and cloned case layouts.
- Use asymmetry only when it improves reading order; maintain grid discipline, legible line lengths and predictable navigation.
- Prefer real product screenshots as large, crisply cropped evidence; no fake device mockups that distort UI or hide diagnostics.
- Give every visual a caption stating source, version and what it actually proves.
- Use restrained motion to reveal causal sequences (state -> event -> output); no parallax for decoration.
- High craft in details: optical alignment, typographic scale, spacing rhythm, content density, image handling, hover/focus states, dark/light contrast, mobile hierarchy.

## Existing UI primitives — reuse and adapt, do not adopt a page template
- First: native HTML (dialog, details, figure, picture, video), existing site CSS/JS and CSS custom properties.
- Candidates to evaluate per need: Shoelace web components (accessible controls), Radix Primitives (only if React is justified), Open Props (tokens), Lucide (limited icons), PhotoSwipe (image gallery), Embla Carousel (only if necessary), model-viewer (real 3D models), Three.js (interactive instrument/chemistry), Chart.js or Observable Plot (real data). These are candidate libraries, NOT automatically approved dependencies.
- Assess license, maintenance, a11y, payload, build compatibility and progressive enhancement before choosing. Prefer modifying component appearance and behavior over copying entire compositions.
- Do not add React, Tailwind, Next.js, shadcn/ui or a site generator by default. A library requiring a framework does not justify a rewrite.
- No Figma workflow. Review coded prototypes and real browser screenshots.

## Distinct page grammar
Home: one authoritative statement, exceptional flagship media, selective evidence, intentional whitespace, three audience routes.
Scientific software: rights-cleared neutral demo → signal/data → engineering decisions → verification limits.
LCD IDE: high-resolution editor screenshot -> panel/FSM/text linkage -> proof of export and checks -> versioned release.
Engineering method: observe → reconstruct a neutral model → emulate → compare, with evidence and scope labels.
MoleculeLab: scientific question -> model -> calculation -> numerical verification -> limitations.
Articles: long-form editorial with diagrams and source-backed footnotes, not marketing cards.

## Interaction budget
3D only where it explains instrument mechanics, molecule structure or user decisions. Static alternative and reduced-motion always available. No heavy 3D on first contentful paint. Defer media, reserve dimensions, compress images/video.

## Design review gate
Reject if a section could be transplanted unchanged to an unrelated AI startup. Reject if evidence is decorative rather than informative. Reject if mobile reading order, contrast or keyboard access deteriorates. Require before/after browser screenshots and rationale for every large layout change.

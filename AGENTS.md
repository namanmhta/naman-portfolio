# Naman Mehta portfolio · Codex instructions

1. Read MASTER_SPEC.md for approved design, architecture, routes and release acceptance. Read CONTENT.md for shared copy and PROJECT_STATUS.md for verified state. Use README.md to orient and run the repo. For case work read the matching approved file in case-studies/.
2. Inspect the repo, working tree, package scripts and lockfile. Preserve unrelated user changes and existing approved components. Implement only the requested phase. Latest explicit owner approvals take precedence; record them in MASTER_SPEC and update status.
3. Build the public professional MVP first using the current M01–M10 sequence. Review the professional template and HomePro before broadening the case implementation. Keep Home, Work, Résumé and Contact clear and accessible. Use white Swiss editorial design, vibrant red and Geist / Geist Mono. P1 only if schedule-neutral. P2/P3 follow verified P0 production. Defer advanced libraries, assets, backend and unfinished routes.
4. Use semantic HTML, strict TypeScript, shared tokens and minimum client code. Respect keyboard, touch, reduced motion and route performance. Publish cleared material only. Never infer project ownership, fabricate metrics or expose restricted content or secrets.
5. Keep the three case outputs separate. Do not duplicate full case content in CONTENT.md or redefine shared architecture in a case file. Use 24/7 Cleaning Group at /work/cleaning-group (M07), with confirmed ownership and outcomes per website.
6. Run relevant lint, type, test, build and browser checks. Update PROJECT_STATUS with requirement IDs, actual evidence and blockers. Report changed paths, results, next approval checkpoint and deployed commit/URL when applicable. Review each phase independently. No purchases, destructive git work or public deployment without approval.

## Ponytail development workflow

Use repository skill `$ponytail` in Full mode for every development task. Read the requirement, connected code and callers, check whether the feature already exists, and reuse existing components, utilities and design tokens. Prefer browser and Next.js capabilities and the smallest complete solution. Avoid duplicate logic, speculative abstractions and unnecessary dependencies.

Write readable, focused, type-safe TypeScript. Keep state, effects, providers, client rendering and remounts justified. Clean up listeners, timers and animation frames and avoid duplicate loops. Preserve correctness, validation, error handling, accessibility and security. Add focused tests for important or risky behavior.

After meaningful changes, run `$ponytail-review` on the diff and connected code. Fix verified findings and reject suggestions that conflict with approved functionality. Run lint, typecheck, relevant tests and production build, then check the actual interaction. Establish a baseline before optimization and report comparable measurements, skipped checks and risks. Run `$ponytail-debt` at milestone close and record evidenced debt with severity, files, deferral reason, resolution and target milestone in PROJECT_STATUS.md. Treat `$ponytail-gain` as upstream benchmark reference only.

MASTER_SPEC.md governs visual design and architecture. Use Ponytail for implementation quality and Apple Design for motion and interaction craft, within approved requirements.

## Apple Design guidance

Consult [Apple Design](.agents/skills/apple-design/SKILL.md) when implementing or reviewing animations, transitions, microinteractions, scroll-linked interactions, magnetic cursor-following effects, spring physics, gestures, draggable elements, navigation, interactive components, typography, visual craftsmanship, reduced-motion accessibility or rendering performance.

[MASTER_SPEC.md](MASTER_SPEC.md) remains the primary authority for visual identity and architecture. Use the skill to improve responsiveness, natural movement, accessibility and performance within the approved Matthew Trent-inspired Swiss editorial direction. Preserve Geist and Geist Mono, the red accent, architectural grid, content width, spacing, scroll-linked navigation, magnetic hover, progressive viewport blur, keyboard shortcuts and Lenis. Avoid adopting Liquid Glass, Apple-style layouts, unnecessary gradients or oversized components from skill examples. Invoke it explicitly as `$apple-design` when needed.

## Project layout and navigation

- Let short copy use the available width within the approved rail. Keep intentional reading measures for long-form text and preserve purposeful grid columns.
- Use the shared project card for each completed case study, with one native case link stretched across the cover, project rail, title, description and non-interactive metadata. Keep external links and accessible tooltips separately operable. Use per-project metadata and verified brand marks. Identify missing assets before changing approved artwork.
- Give every cover and case hero a stable project-specific transition name. Use the shared hero-only transition as a progressive enhancement. Route navigation, scroll restoration and interaction must work independently of animation and media readiness. Keep reduced-motion and unsupported-browser navigation immediate.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

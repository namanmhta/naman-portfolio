# Project status · 2026-12-13

**Current checkpoint: M04 is approved. M05 HomePro is the active development milestone and awaits private visual approval.** The selected repository is `namanmhta/naman-portfolio`.

## Design skill installation

- Installed Emil Kowalski’s Apple Design skill at `.agents/skills/apple-design/` from upstream revision `8660acef2380863cd8a6f40febd208e4f396d0d2`. Its MIT license and rendering-performance reference are stored locally. AGENTS.md records when to consult the skill and keeps MASTER_SPEC.md as the primary design authority. This installation changes repository guidance only.

| State | Evidence |
|---|---|
| Approved | DEC-01 through DEC-16 in the decision log. |
| Implemented | DEC-01–04 and DEC-08 are reflected in the name, positioning, editorial styles, fonts and target-domain text. ADR-001 is implemented with a static Next.js App Router page and strict TypeScript. |
| Tested | M03 build and browser evidence below. |
| Deployed | Pending M10. |

## M03 verification

- `npm ci` passed from the committed npm lockfile on Node.js 24.22.3 and npm 11.19.1. Next.js 16.5.1 resolved with React and React DOM 19.3.1. npm marks ESLint 9.39.5 deprecated. The locked Next.js lint plugins still declare ESLint 9 compatibility.
- `npm run lint`, `npm run typecheck` and `npm run build` passed. The production build prerendered `/` and the framework's not-found page. The application served on port 3000.
- NAV-001 and A11Y-001, M03 scope. Headless Chromium 156 passed at 320×640, 390×844, 768×1024 and 1440×900. Verified header, main and footer order, one H1, Home and skip targets, forward and reverse tab order, skip focus landing on main, and visible keyboard focus. The skip link also worked with JavaScript disabled. A direct request to `/work` returned 404.
- The browser confirmed the 4/8/12-column grid, specified gaps and container cap, both local fonts, zero horizontal page overflow and zero third-party requests from the shell. The Home target was at least 44×44 CSS px at every width.
- Computed contrast on white was 5.88:1 for the default link, 7.58:1 on hover, 9.94:1 when pressed and 7.58:1 for the focus ring. Body, heading, positioning and footer text met the 4.5:1 text threshold. Screen-reader, other-engine, physical-device and browser zoom checks were outside this smoke run.
- M04 starts after review. Case clearance, résumé/contact approval and domain verification remain later release gates.

Priority owner inputs are permission checks for three cases, public résumé/contact approval and project source assets. Later inputs include RR24 photos, curator selections, sound and artwork licences, final color approval, domain availability and backend operating decisions. No setup blocker arises from waiting for experimental assets.

Inputs reviewed for this brief: 14 uploaded reference screenshots, the public reference page text, the submitted PDF and current revised résumé, and a 1280×1280 portrait. The ZIP also includes an editable résumé. LinkedIn and Behance were supplied directly. Live interaction and mobile reference behavior remain untested.

The Phase 0 handoff led to the M03 implementation above. Preserve this log as owner-approved decisions change.

## Release checkpoints

DEC-15 approved. P0 has no verified production release yet. The foundation checkpoint is verified locally. The professional homepage, three cleared studies plus résumé/contact, and public QA/deployment remain pending. Record evidence as each checkpoint passes. P1 is optional and schedule-neutral. P2/P3 concepts remain planned and depend on verified P0 production and individual phase approval.

## DEC-16 scope update

M07 · 24/7 Cleaning Group remains pending. Await Figma links, contribution confirmation, site-specific evidence and publication permissions. P0 launch sequence continues. No progress credit for the rename alone.

## Master workspace organization

This conversation owns vision, homepage, shared standards, technical architecture and release tracking. Dedicated conversations own detailed HomePro, Leep Ring and 24/7 Cleaning Group work. Each returns one Markdown file. No case is verified or approved for publication on the basis of this consolidation.

Track milestones independently. Prior roadmap baseline is 1/10 completed by count (M01), with no verified code or completed cases. M02 awaits owner review of the consolidated handoff.

| ID | Milestone | State |
|---|---|---|
| M01 | Creative direction | Approved |
| M02 | Master documentation | Research and five documents delivered, pending owner review |
| M03 | Verified repo foundation | Verified locally, ready for review |
| M04 | Professional homepage | Pending |
| M05 | HomePro | Pending dedicated workspace and clearance |
| M06 | Leep Ring | Pending dedicated workspace and clearance |
| M07 | 24/7 Cleaning Group | Pending Figma links, ownership, evidence and clearance |
| M08 | Résumé, contact and navigation | Pending |
| M09 | Launch QA | Pending |
| M10 | Verified public deployment | Pending |

Record actual preview, commit or test evidence for each completed milestone. P1 can ship only if schedule-neutral. Review P2/P3 independently after production P0.

## Assets and decisions before release

- Foundation: review the M03 shell and tokens using the local evidence above.
- Homepage: use the supplied portrait if approved for publication. Create a responsive export with privacy metadata removed. No pixel-art file is required. Review contact link destinations, copy and the red token in preview.
- Cases: request Figma links and asset-level permission in their own Work conversations. Obtain cover crops or approve a text-led treatment. Verify exact contributions and outcomes, including attribution to each Cleaning Group site.
- Résumé and privacy: approve an accessible public PDF and public email. Verify provider behavior, release hostname and custom-domain ownership. None of these holds the foundation.

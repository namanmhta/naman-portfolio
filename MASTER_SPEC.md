# Portfolio master specification

## Product intent

**Come for the work. Stay for the experience. Remember the person.**

Naman Mehta is a Product Designer & Design Engineer with a Computer Science and Engineering background. The portfolio should demonstrate his ownership of AI-enabled workflows, visual and systems craft, developer collaboration and AI-assisted frontend prototyping using examples from 10 delivered projects. Recruiters and hiring managers need a fast scan and credible evidence. Design leaders need the decisions and constraints underneath the screens. Founders need to see ownership and how to make contact. Visitors who want to explore can find football, music and creative code after the work is established.

P0 ends at the public professional production release, after the homepage, three independently cleared case studies, résumé, contact and release QA. P1 polish can ship alongside P0 only if it passes review inside the existing schedule. P2 and P3 begin after the public checkpoint. The full experience includes active versions of these features where prerequisites are met. Future work excludes site accounts for visitors, Spotify account integration, personal listening activity and community music features.

## Routes and primary journeys

| ID | Route | Purpose and acceptance |
|---|---|---|
| NAV-001 | Global | Home, Work and Résumé are recognizable links. Contact is reachable in the global footer and from the homepage. Current route, visible focus, skip link and normal browser navigation work with keyboard and mobile. |
| HOME-001 | `/` | Establish name, role and work links immediately. Introduce selected work in the initial reading sequence. On desktop use a compact two-column hero and editorial project rows. On phones stack the introduction, actions, portrait and work in that order. |
| CASE-001 | `/work` | Provide a stable all-work link to approved studies. Keep the homepage a curated preview. If all three appear there, the index adds comparison by role and design problem. |
| CASE-002 | `/work/homepro`, `/work/leep-ring`, `/work/cleaning-group` | Use an executive scan, decisions, evidence and next-project navigation. Draft routes stay out of public links, sitemap and deployment if clearance is pending. Use the shared case study contract below. |
| RES-001 | `/resume` | Publish accessible HTML résumé and a working approved PDF download. Verify dates, employers, public contact details and link targets with the owner. |
| PLAY-001 | `/playground` | Host verified experiments and optional football games after the professional release. Keep each feature understandable before activation. |
| JAM-001 | `/jam` | A playable black-and-gold Jackson RR24 with opt-in sound, DOM controls and a 2D fallback. See the future releases below. |
| MUSIC-001 | `/music` | Manual album and song curation, supported Spotify embed or links and licensed custom radio. See the future releases below. |
| ARC-001 | `/about` | Personal archive and biography, with approved photographs in a semantic gallery. Homepage shows a small preview. |
| CONTACT-001 | `/#contact` | Direct verified email link and approved professional profiles. Keep the footer path reachable from all published pages. |
| PRIVACY-001 | `/privacy` | Accurately describe actual storage, audio and embed behaviors, providers, visitor signals and guestbook handling when enabled. |

Recruiter path: home → selected work → case study overview and evidence → résumé or contact. Design review path: work index → full case study → next case. Exploration path: homepage experiments → Playground, Music or Jam Room → home or work. Use page titles, descriptive links, clean URLs and a sitemap limited to published pages. Do not link routes until useful and ready.

## Homepage sections

Each section uses the shared editorial container. Follow DOM reading order on mobile and desktop. Date and status text use plain language. Hide a section when its evidence or actual destination is missing.

| ID / section | Content and layout | Interaction, dependencies and acceptance |
|---|---|---|
| HOME-002 Availability | Short line near intro, conditional on owner-confirmed status | Plain text and optional contact link. Remove when stale. |
| HOME-003 Intro / portrait | Name, role, concise proposition, work and résumé CTAs. Approved glitch portrait with its original transparent artwork. | The portrait and name have independent desktop mouse interactions. Keep the original portrait, name and layout as the resting state and on touch or reduced-motion devices. |
| HOME-004 Highlights | Small row or list of defensible achievements, including 10 delivered projects | Permit only sourced claims. Stack on narrow viewports. |
| HOME-005 Selected work | Case title, product problem, ownership, cover and configurable tools and timeline per case | Use a single descriptive case link across each completed card. Keep external links and tooltips independently operable. Use the supplied 16:9 frame for approved covers. Group the projects by year in a shared hatched rail that sticks below the navbar and ends with its group. Show month ranges on homepage cards and keep full dates in the case studies. |
| HOME-006 Experience | Role and dates above concise accomplishments | Native disclosure for detail. Primary responsibilities visible without expanding. Requires verified résumé. |
| HOME-007 Experiments | Short previews with clear playable destinations | Static links open known routes. Hide demos until usable. |
| HOME-008 Education | Ticket-inspired layout for verified education and certification | Shared list or articles. Details read logically and do not rely on the ticket treatment. |
| HOME-009 Skills | Small grouped list of demonstrated competencies | Wrap on mobile. Use project links when there is a meaningful example. |
| HOME-010 Testimonials | Receipt-style attributed excerpts | Semantic quotation, attribution and publication approval. Omit pending quotes. |
| HOME-011 Vinyl | Small album preview leading to Music | Cover rights, static fallback and keyboard-accessible links. Keep audio silent. |
| HOME-012 Jam intro | Approved still and plain invitation to play | Link only when usable. The homepage loads no guitar renderer, engine or samples. |
| HOME-013 Archive | Small captioned set of approved personal photographs | Static gallery is sufficient. Drag movement optional and never changes content or reading order. |
| HOME-014 Guestbook | Receipt list and accessible submission form | Show only approved entries. Empty and unavailable states are truthful. Requires post-launch moderation service. |
| HOME-015 Contact / footer | Email, verified profiles, privacy and relevant credits | Accessible links, large touch targets, wrap without clipping. Credits reflect real assets and rights. |

Desktop starts with nav, split introduction and portrait, then project rows, experience and secondary content. Mobile starts with compact nav, introduction and links, then portrait, project list and the same section order. Design decisions and layout values are tracked in the design system below.

## Feature ownership and quality

| ID | Requirement | Detail and verification |
|---|---|---|
| A11Y-001 | WCAG 2.2 AA target | Semantic structure, labelled controls, focus visibility and order, alternatives for pointer and 3D, audio controls, contrast, reduced motion. Manual keyboard, mobile and screen-reader checks with automated scans. |
| PERF-001 | Keep the professional path light | Enforce route loading boundaries and proposed budgets in technical architecture. Record lab conditions and field data only when available. |
| INT-001 | Contextual global interactions | Adaptive nav, shortcut map, ruler, edge blur, portrait, photos and sounds. Test layering and conflict behavior in the interaction rules below. |
| MASCOT-001 | Optional Little Capitano | Unofficial 2002–03 Juventus-inspired No. 10 tribute. Dismissible controls and local scores. See the future releases below. |
| PRIVACY-002 | Genuine anonymous visitor presence | Count short-lived participating sessions, display only suitably coarse information and handle missing or stale results. |
| GUEST-001 | Receipt guestbook | Validated submissions, pending moderation and approved-only public output. |
| CONTENT-001 | Evidence and permissions | Track each claim, asset and approval. Never invent metrics, testimonials, research, activity or completion status. |

Architecture is Next.js App Router with server-rendered professional content and limited client components. Backend proposals apply to presence and guestbook. The proof-of-concept gates cover model rights, audio quality and device performance. Key open decisions are exact red tokens, asset and case clearance, résumé/contact approval, domain ownership and privacy and operational settings. See `PROJECT_STATUS.md` for current status.

## Release assignments

| Priority | Scope and milestone |
|---|---|
| P0 | White Swiss editorial design, vibrant red, Geist and Geist Mono. Homepage, positioning, selected work, HomePro, Leep Ring, 24/7 Cleaning Group, experience, education, skills/tools, HTML résumé and PDF, contact and LinkedIn/verified professional links. Responsive QA, accessibility, basic SEO, performance and production deployment complete this milestone. |
| P1 | Optional grid rules, pixel portrait, expandable experience, education tickets, floating navigation, basic shortcuts, segmented ruler, hover motion, viewport blur, cleared testimonials and a short personal-interest section. Any item can follow launch. |
| P2 | After public P0: vinyl, Music route, radio, archive and photo dragging, UI sounds and expanded Playground. Release independently after content and interaction QA. |
| P3 | After public P0: Little Capitano (including advanced clips and games), RR24 3D guitar, Smart Jam, pedals and audio engine, real presence and country grouping, moderated receipt guestbook, advanced music and recordings. Pass each specialist proof and rights gate before release. |

## P0 implementation details

- Home header exposes Home, Work and Résumé, with Contact in the first reading path. Set one H1 for Naman and show the Product Designer & Design Engineer positioning as text. Place the work and résumé links beside the intro before the portrait. Use the approved typography and proposed responsive editorial grid; keep sufficient width for readable body text. At phone widths use a single-column flow. Selected work follows immediately, with three descriptive project links and short role/problem summaries. Follow with experience, education, skills/tools and contact. P0 renders these as editorial text and lists without requiring image treatments. Use approved covers where available.
- Each of the three studies opens with summary, role, scope and one concrete design decision. HomePro explains how the customer, provider and admin flows connect and where AI summarizes requests. Leep Ring explains before/after hierarchy and chart readability. 24/7 Cleaning Group maps the parent and service-specific sites for fleet washing, pressure washing and truck washing. Show shared components and visual identity, service-specific quote journeys, confirmed design ownership and developer handoff, with evidence for reuse and design efficiency. Attribute outcomes to the individual website measured. Use annotated approved evidence, clear captions and a path to the next case. An independently approved text-led case can ship with no restricted visual assets. If a case cannot be cleared, continue the rest of the build and bring a narrower public scope to the owner for approval.
- Résumé offers semantic HTML and a clearly labelled PDF download near the top. Verify the accessible PDF opens, downloads and matches the approved public details. Contact uses an approved email link, LinkedIn and relevant validated professional URLs. Verify from both homepage and case-study footer.
- Use static-first pages and CSS tokens from the design system. Keep navigation and primary calls to action functional before enhancement. Exclude deferred links, content, route index entries and interactive bundles from the public P0 surface.

## P0 acceptance · professional production checkpoint

### Navigation and route performance

- Use Next.js App Router links for internal page transitions and share destination handling with keyboard shortcuts. Preserve native link affordances, direct fragments, browser history and scroll restoration. Repeating the active destination must not add history entries.
- Keep global navigation, shortcut handling, the smooth-scroll provider and edge blur in the root layout. Use route-specific section targets for the homepage ruler and case chapter index. Keep the current route visible while the next route resolves.
- Prefer static professional routes and idle prefetch for the homepage and the currently available case study. Skip speculative requests on data-saving and 2G connections. Add further destinations once implemented and avoid speculative requests for experimental assets.
- Verify fresh and prefetched navigation in a production build, with development timing reported separately. Use under 100ms from input to route content as the lab target for lightweight prefetched paths. Verify persistent shell identity, shortcuts, direct links, back and forward, scroll restoration, rapid input, mobile and reduced motion.
- Use forward-only shared artwork motion on completed project cards. Keep native App Router links, route prefetching and Lenis independent of the animation. Use a stable project-specific name for each cover and corresponding hero. Interpolate position and bounds, preserve the image aspect ratio and crossfade differing artwork within the moving element. Use approximately 440ms with cubic-bezier(0.22, 1, 0.36, 1) and a brief heading reveal. The rest of the page swaps immediately.
- Use React and the browser's View Transition API without a separate animation library. Warm only the responsive hero for a visible project card, when the browser and connection support it. If artwork is still pending on activation, use normal navigation. Leave the root shell, pointer input, route commit, scrolling, loading and native history independent of the animation. Reduced motion disables movement.

- A recruiter can open the production HTTPS URL, identify the role, reach each independently cleared case, view and download the résumé, and contact Naman. Verify scope and permissions before publishing.
- At 320px, standard phone, tablet and desktop widths there is no unintended horizontal scroll. Check keyboard use, focus, contrast, zoom/reflow and accessible headings and link names. Apply A11Y-001 and PERF-001 to the released routes and record measurements.
- Check page titles, descriptions, canonicals, social metadata, sitemap, indexing, valid links, missing-route handling and zero advanced asset/service requests. No unfinished controls or pages are public.
- Owner approves P0 after review. Record public URL, deployed commit, smoke-test evidence and rollback version. A working provider domain satisfies deployment while custom-domain ownership remains pending.

## Full interactive acceptance · after P0

- All released P1–P3 requirements pass the corresponding specialist specs, rights checks and flow tests. This includes original mascot art and local games, accessible playable Jam with cleared guitar and audio, curated music and radio, photo archive, real expiring presence and approved-only guestbook.
- Test audio focus, keyboard priority, touch/reduced motion, error recovery, privacy and moderation. Re-run the P0 suite and confirm professional content and performance still pass. Owner approves each incremental release, with verification and remaining exceptions recorded.

## M07 evidence gate

- The Cleaning Group case uses the shared overview and 16:9 previews with on-demand full website views. Its approved Colour Ribbon presents five brand foundations using original logos, project-scoped fonts and the supplied palette values. The original loader runs only as a visible, optional exhibit and falls back to its poster with reduced motion.
- Shared expandable images show a persistent icon and a contextual full-image or full-website label on pointer hover and keyboard focus.


Before writing, verify who owned each parent or service-site deliverable. Use connected Figma when links arrive and confirm ownership with Naman. Record what he designed, co-designed, handed off or supported and credit collaborators. Show at least one approved example of a shared component and its service variant if available. An outcome needs its website, metric definition, baseline, period, source and clearance. Omit claims without evidence.

## Shared case study contract

The case workspaces conduct project-level research and deliver exactly one consolidated file each. Use `case-studies/HOMEPRO.md`, `case-studies/LEEP_RING.md` and `case-studies/CLEANING_GROUP.md` in the repo. The file may contain internal evidence metadata. Only fields and assets explicitly cleared for publication enter the site. Keep protected material outside Git and deployment. Use this spec as the shared design and technical authority. Bring requested changes to the central workspace for approval.

### Required structure

1. Metadata: title, approved route, owner, collaborators, period, status and last approval date.
2. Approved reader-facing copy: executive summary, role and scope, problem, business context, constraints, evidence and methods, key decisions and iterations, final experience, implementation/handoff, outcomes and reflection.
3. Evidence register: claim, source, who supplied it, confidence, approval and what still needs verification. For metrics record definition, baseline, timeframe and measured product or website.
4. Asset register: frame/link or approved export, intended placement, alt text, caption, rights, credit and redaction status.
5. Implementation: ordered sections, media and interaction requirements, responsive/accessible alternatives, acceptance checks and open questions.

### Shared visual, technical and editorial acceptance

- Put role, problem, scope and one major decision in the opening scan. Explain trade-offs and who did the work. Credit collaborators. Keep uncertain research and metrics out of approved public copy.
- Use a shared server-rendered case layout: breadcrumb or Work link, H1, metadata, executive summary, authored sections, annotated figures and next case link. Add optional contents navigation only when the page warrants it. Use shared Geist typography, spacing, rules and red focus tokens. Keep body copy within the shared reading measure. Stack figures on mobile and keep captions and alt text meaningful. Any zoom uses labelled controls and restores focus.
- Use typed content and approved static media with sizes and captions. Reuse primitives and keep case-specific scripts off shared routes unless necessary. Verify headings, reading order, mobile reflow, direct URL, next-case link, metadata, keyboard use and permissions. An approved text-led case can pass if it clearly communicates decisions. Until approved, omit the route from the public build, links and sitemap.
- For HomePro, use the homepage’s centered inner rail and responsive gutters for all copy, tables, media and the footer. Link the HomePro Selected Work entry to the case study and reuse the supplied hero artwork as its cover. A Geist Mono eyebrow and regular-weight Geist H1 sit above the supplied hero, followed by the overview and metadata. Preserve the bottom Work link and fixed chapter ruler. Keep the service blueprint’s Audience labels on one line and stack the labelled rows on phones. Product media grids fill the rail, with uncropped images centered in equal-height surfaces within each row and captions aligned below. Use a shared minimum 16px radius for the hero and product imagery. A 4px fine-pointer lift may move each inner screenshot independently. Keep the hero, surfaces and captions stationary, including the product screenshots in touch and reduced-motion modes.
- For Leep Ring, keep the HomePro rail, hierarchy and chapter navigation. Use the supplied dark Leep Ring composition for both the Featured Projects cover and the case study hero. Introduce the ring and companion app before the design challenge. Distinguish the original, explored and refined Home designs, and use focused Vitals crops with accurately labelled measurements. Treat individual explorations and release chronology according to the case evidence. The navbar shows Work as selected within case study routes.

- HomePro workspace validates AI and cross-panel flows. Leep Ring validates hierarchy, chart decisions and health-data redaction. Cleaning Group validates parent and service architecture, ownership per site, reusable components, quote flows and site-level outcomes. Inspect approved Figma links when provided. Confirm Cleaning Group contributions with Naman before drafting.

## Design system and homepage styling

### Content alignment and project cards

- Short introductions, project descriptions, featured metadata and experience details use their available width inside the existing rail and margins. Keep text naturally left-aligned, preserve deliberate grid columns and use a reading measure where it helps long-form content.
- Completed cards reuse the cover, hatched rail, title, summary, case link and a ruled tools/timeline row. The case link spans the card, including empty space and non-interactive metadata. Keep the existing CTA treatment and turn it red on card hover. Leave external links, tooltips, focus and native open-in-new-tab gestures independently operable. Projects without a completed route remain plain content.
- Tools and timelines come from each project's data. Use the verified official marks at consistent optical sizes. Record missing marks or artwork in the handoff and keep any available brand name as text until the marked asset is approved.

### M04 reference-led revision

The owner approved a refinement to the M04 layout. On desktop, use a 68vw rail capped at 1280px. Set the main name to weight 400. The homepage opens with a non-sticky availability link to Contact. The desktop navigation is 36px tall, with 12px Geist labels at weight 450 and lowercase 12px Geist Mono keycaps at weight 500. Position interpolates linearly from its grid-aligned origin to a centred position 10px below the viewport top. Progress runs from page top to the measured hero bottom and reverses with scrolling. Reduced motion keeps the navigation left-aligned and sticky.

Each navigation item has a stable hit area and a magnetic inner visual. On mouse or pen hover, its grey background, label and keycap translate together up to 4px horizontally and 3px vertically. Other items stay put, with the active item white when idle. The inner visual returns in 175ms. Touch and reduced motion keep translation disabled, and keyboard focus remains visible.

The homepage desktop ruler has one tick per available top-level destination: Introduction, Featured Projects, Experience, Education, Skills and Contact. The red tick tracks the active section, and Lenis handles jumps. Labels appear beside the expanded ticks on hover or keyboard focus. Programmatic section focus preserves reading order without a section-wide outline. The navigation reads the hero boundary even when a large scroll skips the boundary between frames. The H, W and C shortcuts accept unmodified letters by default, with the legacy Alt + Shift chords retained. The ? control opens the guide and a locally remembered single-letter preference. Skip editable fields, composition and repeated keystrokes.

The owner rejected the first M04 layout. Use the seven captures in the M04 resource ZIP as the visual baseline for the professional homepage. This supersedes the wider split hero and text-led rows in the original layout handoff below. The reference establishes proportions and rhythm. Use Naman's approved copy, distorted portrait, Geist and Geist Mono, and the project's contrast-tested red. Keep the reference screenshots and third-party work out of published assets.

- Center the homepage on an approximately 1128px desktop rail, with faint inner and outer vertical guides, an off-white surface and thin horizontal section rules. Use a compact left-aligned keycap nav that docks centrally on desktop scroll. Keys use Alt + Shift with H, W or C. Standard links work independently.
- Place the transparent portrait above the compact name and role band. Keep the introduction, the sourced 10-project highlight and the Selected Work link directly below it. At small widths, stack the identity and allow the rail and its contents to reflow.
- Give project entries a roughly one-sixth desktop title rail and a wide cover and caption column. Preserve reserved cover space until cleared images are available. Use the project names where the capture uses years, since project dates are pending. Only link to released studies.
- Use the Experience capture's compact employer, role, dotted leader and date row. Keep the confirmed role visible and use a native disclosure for scope. Use ruled ticket-style credentials, grouped skills, and a compact contact footer. The ZIP does not include dedicated Education, Skills or Contact captures.
- Keep mascot, radio, music, visitors, guestbook and the other future features outside M04. Screenshots and the comparison accompany the visual review. Hold M05 until the owner approves this revision.


White Swiss editorial. Use a consistent baseline, visible alignment, thin rules and relatively flat surfaces. Use physical treatments where they clarify the content, such as an education ticket or a guestbook receipt. Intimate object details belong in their own sections.

All numeric values below are starter proposals for desktop and mobile browser review.

| Token | Proposal and use |
|---|---|
| Canvas / surface | `#FFFFFF` / `#F7F7F5` for inset neutral surfaces |
| Text / secondary / muted | `#171717` / `#444444` / `#606060` |
| Rule / control border | `#DFDFDB` for decorative dividers / `#767676` where a boundary identifies a control |
| Accent / hover / active | `#C71624` / `#A8121E` / `#870F19`. Candidate bright decorative red `#F5323E`. Reserve for action, selected states and small indicators. |
| Focus | 2px `#A8121E` ring and 2px offset or light underlay for dark backgrounds |
| Semantic | Success `#12633B`, warning `#785300`, error `#B01020`. Pair color with text or icon. |
| Space | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| Grid | 4 columns below 640px with 20px margins and 16px gaps. 8 columns at 640px with 32px margins and 20px gaps. 12 columns from 1024px with 48px margins and 24px gaps. Cap container at 1200px. |
| Reading measure | 62–70ch for prose, fluid 16–18px body, line height 1.6. Keep captions 13–14px at 1.45. |
| Type | Geist. H1 34–56px at 1.08, tracking -0.035em. H2 26–38px at 1.15, H3 20–24px at 1.25. Geist Mono for 12–14px metadata, shortcut hints and receipt details. |
| Borders / elevation | 1px rules. 0–4px default radius. 8px for panels where needed. Subtle shadow only for floating controls. |
| Icons | 16–20px line icons with visible labels or accessible names. Use original approved graphics for identity. |
| Motion | 120ms state, 180ms small item, 240ms layout interpolation. Exit `cubic-bezier(.4,0,1,1)`, enter `cubic-bezier(.2,.7,.2,1)`. Reduced motion uses static state or immediate transitions. |

## Components and states

- Navigation uses text with an underline or marker for current route. Keycaps are hints and can be toggled with shortcuts. Keep the menu and focus affordances visible during layout changes.
- Primary button uses solid tested red, white label and clear hover, pressed, focus, disabled and busy states. Secondary button uses a bordered neutral surface. Keep 44px targets as an internal touch goal.
- Inline links are underlined where surrounding copy could obscure affordance. Visited case links may use a quieter text treatment with underline retained.
- Project previews pair title, context and a cover. Use separators and alignment for hierarchy. The primary stretched link and any external links are siblings. Keep one tab stop for the case destination.
- Forms have persistent labels, field-level messages, an error summary when useful and pending/success announcements. Busy states preserve label and layout. Disabled states explain blocked actions in nearby copy when needed.
- Receipt, ticket and vinyl styles wrap semantic articles, lists or figures. Background textures are decorative. Avoid clipping at 200% zoom.
- Modal, media, carousel and disclosure controls follow their semantic pattern and remain usable by keyboard and touch.

Test foreground/background pairs to 4.5:1 for regular text and 3:1 for qualifying large text and essential non-text boundaries. Test all hover, active and focus combinations, including over photos. Review the hero and project rows at 390px and 1440px, reflow at 320px and text/browser zoom before locking tokens.

### Section spacing and editorial headings

- Use `--section-heading-gap: clamp(24px, 2.3vw, 32px)` from the heading box to the first associated content block. Featured Projects is the reference and measures 24px at 390px, 768px and 1024px, and 32px at 1440px. Apply it to homepage section headings, case study heroes, and chapters. In a case study with a lead paragraph, the paragraph is the first content block. Keep the existing rhythm between that paragraph and subsequent content. Apply the token to stacked overviews and keep the side-by-side layout at wider widths.
- Keep the existing major section separation, nested heading and media rhythm, list spacing, and inter-project hatching. Use the normal layout edge of the content block for alignment, including for the group of overlapping education tickets. Interests shares the Education & Areas of Interest heading.
- Keep major section headings in Geist at weight 450. Use `--color-text` (#080808) for the principal phrase and `--color-heading-secondary` (#707070) for supporting words. The secondary tone measures 4.66:1 on the portfolio paper (#F8F8F8) and 4.95:1 on white. Select each phrase explicitly inside a single semantic heading, retain the original text and natural wrapping, and keep single-word headings and proper names in the primary tone. This treatment is for editorial headings.

## Shared technical architecture

## Baseline and staged choices

Use a single Next.js App Router app, React, strict TypeScript, CSS Modules and semantic CSS custom properties. Keep Tailwind if already integrated or select it only if an existing convention warrants it. Pin compatible versions in the committed npm lockfile if starting fresh. Proposed runtime is Node.js 24 LTS after verifying the current hosting and framework matrix. The Next.js installation docs checked on 2026-12-13 list Node.js 20.9 as their floor. Respect an existing supported runtime and package manager if the repository already exists. Verify React peer dependencies with the lockfile and keep documentation and CI aligned. If selecting Tailwind v4, use its stricter browser baseline, including Firefox 128+.

| Decision | Choice and trade-off |
|---|---|
| ADR-001 Runtime | Next.js serves static professional routes and leaves room for later server endpoints. A fully static export is viable for MVP but would complicate the later in-app APIs. |
| ADR-002 Content | Use typed local content and structured case sections to start. Adopt local trusted MDX only when long-form editing benefits outweigh the extra tooling. Never compile visitor input as MDX. |
| ADR-003 Motion | CSS and Intersection Observer first. Motion only for a reviewable need such as a complex transition. No global animation dependency on the first pass. |
| ADR-004 3D and audio | Prototype native Web Audio in a 2D instrument first. Use Three.js/React Three Fiber only for Jam (R3F v9 pairs with React 19, verify installed peers), with on-demand rendering and a DOM fallback. Add Drei utilities or Tone.js only after a measured development or scheduling benefit. |
| ADR-005 Data | Static content, email and experiments need no database. Consider Supabase for guestbook moderation and expiring aggregate presence, using server endpoints and private tables. Compare operating cost and latency against simpler managed storage before provisioning. |

Suggested paths: `src/app` for routes, `src/components/ui` for primitives, `src/features/<feature>` for interaction code, `src/content` for reviewed content, `src/styles` for tokens, `src/lib/server` for server-only providers, `public/media` for publishable files, `docs` and `prompts` for handoff and `tests` for regression checks. Use spelling and casing from existing repo conventions if applicable.

Server components render reading paths and metadata. Small client components own navigation enhancement, disclosures, audio controls or playable canvases. Share only the minimal global preferences and audio focus state. Keep ephemeral state local, and persist approved preferences with safe defaults if storage is blocked. Use responsive optimized image sizes, explicit image dimensions, Geist font subsets and local assets when possible. Lazy load optional feature bundles, iframe, audio and GPU assets on the relevant route and explicit activity. Add per-feature fallback UI for blocked requests and rendering failure.

Generate WebP deliveries from approved master assets where suitable. Preserve the full frame, transparency and readable UI details. Keep optimized WebPs and SVGs when they already meet the visual requirements. Give image slots dimensions before loading, derive explicit responsive sizes from the layout, and preload only the primary case-study hero. Avoid lazy `sizes="auto"` until Chromium releases detached routes reliably in the navigation stress test. Share approved artwork across placements and use content-hashed imports or versioned filenames for cache invalidation.

Use **16:9** for Featured Projects covers and case study heroes at every viewport. Preserve the approved composition, including its background. Keep the natural proportions of supporting screenshots and product artwork, or use intentional editorial crops where they improve readability or omit inaccurate source labels.

Setup uses ESLint CLI, TypeScript and a single Playwright smoke check when practical. Keep a lockfile and pin Node in local and CI settings. Add tests to the smallest relevant layer when a requirement calls for them. CI installs from the lockfile and runs lint, typecheck, tests and production build. Preview builds use approved content and isolated credentials only. Connect Vercel after owner approval, verify preview visibility, smoke test, then promote production with owner approval. Roll back by redeploying the previous known-good version. Verify migration compatibility separately from application rollback.

## Backend proposal

| Model | Fields and flow |
|---|---|
| Presence | Server-generated random short-lived identifier in a signed first-party token, optional normalized country code, last heartbeat and expiry. Proposed 30s heartbeat while visible and 90s expiry, with jitter. Count participating sessions and exclude expired records. Delete expired records routinely. Publish aggregated country groups above a provisional minimum of 3, otherwise hide breakdown. Unknown country is allowed. Treat multi-tab duplicates transparently and label what is counted. |
| Guestbook | ID, optional display name, message, pending/approved/rejected status, submission and decision timestamp. Proposed limits 40 and 280 characters. Store plain text, reject unneeded fields, render escaped, validate server-side and cap body size. Only moderators can approve/unpublish. Publish minimal approved fields via a server read endpoint. |

Use `POST /api/presence` for heartbeat and `GET /api/presence` for freshness-labelled aggregates. Use `POST /api/guestbook` to submit and `GET /api/guestbook` for approved entries. Rate limit server-side with short-lived abuse keys and no durable raw IP record. Use provider country information only from trusted infrastructure if available and after privacy review. Cap retries, debounce writes and use same-site token or origin validation on mutations. Evaluate bot controls if abuse is observed. Use separate moderator authentication and admin authorization, least privilege policies and server-only secrets. Enable and test RLS where applicable. Restrict raw sessions and pending entries from public role access. Verify row filtering, expired entries and denied writes using public and moderator roles.

Retention proposal: expire presence after 90s and physically purge within 24h, delete rejected/pending guestbook entries after 30 days unless moderation needs a shorter period, and retain approved posts until removed. Confirm provider logs/retention, deletion mechanism, country handling, consent and disclosure before activation. Keep presence absent when stale, unconfigured or degraded. Guestbook uses truthful pending and unavailable states, and idempotency or duplicate protection for retries. Avoid caching private or pending data. Cache approved content only with a clear invalidation path on moderation.

The initial .env.example requires no values. Later register server-only variable names such as `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` if needed by the selected design, and a presence signing secret. Document scope, rotation and preview versus production values before wiring them. Ignore real env files. Never expose service-role credentials in client output.

## Performance targets

These are proposed engineering budgets. Validate against the locked build with cold-cache mobile lab runs and real device checks. Use field p75 when enough traffic exists.

| Surface | Proposed budget |
|---|---|
| Home first load | ≤180 KiB compressed first-party JS, ≤650 KiB initial transferred assets overall, ≤30 initial requests; no 3D/audio/Spotify requests |
| Home media / fonts | ≤400 KiB initial images combined, ≤100 KiB fonts where feasible; lazy load lower sections |
| Mascot | ≤150 KiB initial sprite transfer; ≤300 KiB full set. Stop frame work when hidden or idle. |
| Jam | ≤2 MiB initial GLB/textures and ≤1 MiB initial sample bank, fetched after activation. Aim ≤32 MiB decoded audio. Additional samples on demand. |
| Rendering | Aim ≤16.7ms per active animation frame at 60 Hz, degrade effects/pixel ratio when needed. No continuous decorative animation loops offscreen. |
| Vitals | LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at field p75, separately by device class when enough data exists. |

Official sources checked 2026-12-13: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Core Web Vitals](https://web.dev/articles/vitals), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Vercel domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain), [Vercel Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [Tailwind compatibility](https://tailwindcss.com/docs/compatibility).

## Release controls

Keep production browser source maps disabled. Verify that deployed public assets exclude private source, environment files and review-only archives. Browser-delivered JavaScript is inspectable, so confidential logic and credentials belong on the server.

For P0, use build-time inclusion or a small typed release configuration for navigation and optional blocks where useful. Prefer leaving deferred public routes unregistered. If prototype files exist, exclude them from production or return a 404 from a server-side gate and exclude them from metadata, sitemap, prefetch and navigation. Keep restricted content outside any deployment. Do not install Three.js, Tone.js, game libraries or the backend SDK until the relevant post-launch milestone. Keep CSS/typed content and small client boundaries for P0. Run production build, accessibility and basic SEO checks, test direct access to deferred paths, then verify the publicly deployed professional routes and rollback point after release approval. The Jam proof should address audio gesture rules and device load. The backend proof should address moderation, stale aggregates and data minimization before enabling those routes.

## Global interactions and release gates

The owner approved Lenis for subtle desktop wheel and trackpad easing. Mount one root instance and keep touch scrolling, reduced-motion wheel input, keyboard scrolling, fragment focus and browser history restoration native. Keep the existing sticky-header offsets on fragment targets.

Default states are static. Music playback is off, and interface sounds use the preference below. Use the design-system motion tokens. Verify each feature with keyboard, touch, reduced motion, 320px viewport and missing dependencies. Keep overlays within safe-area insets and out of the reading and focus paths. On small displays show fewer optional controls and allow dismissal.

| ID / feature | Trigger, states and reset | Accessibility, mobile and acceptance |
|---|---|---|
| INT-101 Navigation | Single nav starts left in hero. Interpolate both axes from actual scroll progress as the hero passes. Hold the centred position after the hero exits. Backscroll continuously reverses the movement. Preserve DOM node and focus. | Mobile uses compact sticky nav or accessible disclosure when links wrap. Reduced motion keeps a stable left-aligned position. Skip link and anchors land below sticky content. |
| INT-102 Shortcuts | Directory opened from named button. Optional single keys H/W/R after consent for Home/Work/Résumé, with visible keycaps on wide screens. Allow disable and remap if useful. | Globally ignore modifier chords, composition, repeats, inputs/contenteditable, active dialogs and games. Jam owns keys only while its playing surface is focused. Escape closes the active layer. Ordinary links work throughout. |
| INT-103 Ruler | Keep desktop rulers vertically centred at their existing left inset. Use square 2px ticks for major sections and preserve the red active indicator. The homepage tracks the current section and case studies track the current major chapter. | A fine pointer inside the ruler scales tick length toward the content only. From the nearest tick, target lengths of 54, 42, 31 and 23px with smooth interpolation back to rest. Return over 150ms on exit. Keep keyboard and Lenis jump behaviour, the mobile chapters menu, and static ticks for touch and reduced motion. |
| INT-104 Blur | Use three masked backdrop-filter bands at each viewport edge. Desktop uses 80px top / 12px max blur and 64px bottom / 10px max. Mobile uses 48px / 7px and 44px / 6px, plus safe-area insets. Fade the top in as scrolling starts and the bottom out approaching the footer. | Decorative overlays sit beneath navigation and ruler, ignore pointer events, and clear for keyboard focus in content. Disable the effect with reduced motion or when backdrop filtering or masks are unavailable. |
| INT-105 Portrait eyes | Fine-pointer movement relative to portrait, bounded displacement. Reset on leave/blur. | Static on touch and reduced motion. No global pointer tracking or loading blocker. Coalesce updates per frame while near portrait. |
| INT-106 Photos | Optional bounded drag offsets while gallery active. Reset control restores positions. | Tap/click opens a photo detail if implemented. Give buttons for move/reset where position matters. Preserve scrolling, captions and DOM order. Use static stack under reduced motion. |
| INT-107 Route transitions | A completed project card can share its artwork with the destination hero in a forward navigation. The root shell and route content remain available independently of motion and loading. | Use native links and history. Keep destination scroll at the top and restore listing scroll on Back. Skip movement for reduced motion or unsupported browsers. Give native links immediate press feedback and let Next prefetch eligible case routes. The shared transition must start without waiting for separate image decoding. |
| INT-108 Optional sounds | On for new visitors. The Sound effects switch under Misc. remembers explicit opt-outs and controls both interface sound buffers. | Feedback runs once per deliberate activation of a functional control or the start of a paper pull. Static surfaces, selection, hover, scroll and continued dragging stay silent. Audio failure leaves controls functional. |
| INT-109 Physical objects | Native disclosures and buttons first. Vinyl reveal, education tickets and testimonial receipts use CSS transform or shadow when enabled. | Same information available from static states and keyboard. No hover-only content. |
| INT-110 Radio / Jam | The root shell mounts one miniature radio across routes. Music starts paused and requires deliberate playback. | The 160 × 40px strip sits 18px above the viewport bottom plus its safe-area inset. Use the same magnetic feedback as the navbar and keep the radio below modal viewers. Load only the selected excerpt when playback begins. |
| INT-111 Mascot | Optional bottom-left entry, collapse/hide off the main focus order. Route and activity reactions are bounded. | Pauses under modal, offscreen or hidden tab. Static version for reduced motion. See the future releases below. |
| INT-112 Presence | Show only successful fresh aggregate. Loading and stale states hide the count or provide a quiet unavailable status. | Label counted sessions and optional country grouping. No animated avatars or fake activity. Avoid live-region chatter. |
| INT-113 Guestbook | Idle → validating → submitting → pending review feedback, or error with recoverable draft. Public list is approved receipts. | Label input, retain content on transient errors, return focus to actionable errors, never imply immediate publication. |

## Shared behavior

### Homepage identity

- Keep the approved transparent portrait at its original size and position. Move only its inner visual layer, up to 6px per axis and 3% scale, using the existing damped spring. On mouse hover, add a subtle silhouette outline and cast shadow. A padded Canvas 2D overlay samples square fragments from the original portrait. A local pointer field repels the fragments while independent drift keeps them moving during a stationary hover. On exit, damped springs restore the portrait and return to the resting aura. The same canvas paints up to 58 portrait-coloured pixels drifting right from behind the silhouette at up to 60 draws per second at rest. Weight origins toward the hair and shoulder edges, with staggered, gently curved lifetimes and gradual fading. Pause offscreen and in hidden tabs. Use a static aura in reduced motion.
- Keep the accessible H1 as “Naman Mehta”. On mouse entry, calculate the visual age from the elapsed fraction of the current birthday-to-birthday interval, with anniversaries at midnight IST. Display four decimal places and `y/o` using the existing name typography. Overlap and stagger the character transitions, preserve the name's layout footprint, and restore the name on exit. Recalculate on entry without a timer. The magnetic hover and age effects are decorative, silent, and inactive on touch and under reduced motion.

### Behind the Design

Use the shared `hold & drag to peel` tooltip on fine pointers over the handle or within 24px of the resting fold. Proximity does not expand the drag target. Suppress the hint through the entrance, drag, keyboard reveal and spring recovery, and restore it for a nearby pointer once the fold rests.

The homepage has a small paper curl anchored to the viewport’s top-left corner. A stationary, inert SVG wireframe follows the live banner, nav controls, portrait slot, text lines, grid and ruler. Draw a quick pencil figure in the portrait slot and letter only “Naman Mehta” by hand. Use loose strokes for other text and empty boxes for navigation items and keycaps. Keep the native scrollbar browser-controlled.

Build the diagonal crease as the perpendicular bisector of the original and reflected corners. The projected tip follows the grab, with foreshortening as the paper lifts. Anchor the curved free edges and the exposed sketch to the same two crease intersections. Use a neutral white paper face, a narrow crease gradient and a separately projected soft cast shadow. Apply independent limits to the top and left intersections through progressive resistance along the pull direction. The top can reach 80% of the viewport. The left intersection budgets for the diagonal across the portrait and stops before Featured Projects. Continue from the released velocity with a damped spring and allow the returning sheet to be grabbed again. Cancel if the visitor scrolls, resizes or leaves the route. Keep temporary reveal available by keyboard and tap and immediate under reduced motion. The inspection query is available in development builds.

Style the native desktop viewport scrollbar as a flush, square 3px thumb on a transparent track where the engine supports custom geometry. Use #999999 at rest and #666666 on hover. Hide supported arrow buttons and leave mobile and forced-colour scrolling under browser control. Engines with standard scrollbar properties alone use their native thin size. Keep the existing layout rail and let the browser handle scroll and drag input.

Use scoped listeners with cleanup, pointer capture only for a drag, and animation frames only during active work. On modal open, focus the dialog and suspend underlying shortcuts, pointer effects and mascot games. Restore focus to the trigger on close. Keep one owner for overlays, one for keyboard focus, and one for audio. On mobile avoid stacking fixed UI along a single edge. Active form, dialog and system viewport outrank navigation enhancements and every experimental control. Handle orientation change, font reflow, software keyboard and hidden tabs. Persist explicit audio and interaction preferences locally where useful, without resuming sound on load.

## Future releases · research is timeboxed after P0

- P1 optional polish: grid rules, pixel portrait and eyes, expandable experience, tickets, navigation transitions, shortcuts, ruler, hover and blur, genuine receipts and a small interest section. Retain static equivalents and verify they do not delay P0.
- P2: curated vinyl and Music, licensed opt-in radio, personal photo archive and optional dragging, optional interface sounds and expanded Playground. Use supported Spotify links/embeds and separate licensed radio playback. Asset rights, iframe privacy and audio ownership are release gates.
- P3: Little Capitano with a 2002–03 Juventus-inspired No. 10 kit, advanced sprite reactions, football games and local scores. Jam Room uses a licensed black-and-gold Jackson RR24 based on owner photos, licensed samples first, later original recordings, Smart Jam, Free Play, Standard/Drop D, effects, six presets, backing tracks where cleared and accessible 2D fallback. Verify string picking, gesture audio, delay, device budgets and radio handoff in a small proof. Genuine expiring presence and country aggregates, moderated receipt guestbook, and advanced recordings remain future work. Test minimization, session expiry and approval-only publishing. See architecture above for ownership and fail states.

## Approved decisions and changes

Owner approval recorded 2026-12-13. IDs retain the source decision record's numbering.

| ID | Approved decision |
|---|---|
| DEC-01 | Naman Mehta |
| DEC-02 | Product Designer & Design Engineer |
| DEC-03 | White Swiss editorial design. Vibrant red supersedes the earlier muted gold website accent. |
| DEC-04 | Geist and Geist Mono |
| DEC-05 | Little Capitano, an unofficial pixel-art tribute inspired by Alessandro Del Piero |
| DEC-06 | Classic 2002–03 Juventus-inspired black-and-white striped No. 10 kit, captain's armband and football |
| DEC-07 | Code-first with Codex. Figma can support exploration and assets. |
| DEC-08 | Preferred domain `namanmehta.me`. Availability, ownership and purchase are unverified. |
| DEC-09 | Black-and-gold Jackson RR24, early Alexi Laiho-inspired. Use owner photographs to validate a suitable licensed model. |
| DEC-10 | Licensed guitar samples initially. Owner recordings later, subject to rights for any accompanying material. |
| DEC-11 | Review HomePro, Leep Ring and 24/7 Cleaning Group publication permissions independently, including asset-level status. |
| DEC-12 | Manually curate music selections. |
| DEC-13 | Supported Spotify embeds or links. Custom radio plays original or appropriately licensed recordings. Pause radio for guitar playback and require a deliberate resume. |
| DEC-14 | Removed personal Spotify connection and OAuth, personal current/recent listening and history, visitor song requests or suggestions, community recommendations, voting, music moderation and associated backend infrastructure. |

Genuine visitor presence and a moderated receipt guestbook remain planned independently. The white editorial palette leaves the guitar's black-and-gold styling and permitted original artwork intact.

## Pending validation

Exact red shades and layouts need browser and contrast review. Photos, playable sample rights, model rights, mascot likeness and kit treatment, per-case clearance, testimonial rights, current professional materials and domain availability are pending. Embed behavior and provider privacy, deployment and moderation settings require validation before release.

## Change log

- 2026-12-13 · Owner approved the decisions above, superseding the site gold accent and withdrawing Spotify account and community music features. Confirmed RR24 visual reference and phased audio sourcing.
- 2026-12-13 · Starter kit reconciles the decisions with the phase plan. Exact implementation values are proposals.

- 2026-12-13 · DEC-15. Owner approved progressive releases. P0 public professional launch comes first. P1 lightweight visual polish may ship if it fits the P0 schedule. P2 personal experiences and P3 advanced experiences follow the public P0 checkpoint. Each phase receives independent review. The feature assignments and distinct release checks are above.

- 2026-12-13 · DEC-16. 24/7 Cleaning Group replaces the standalone fleet washing case as the third P0 feature. M07 is now 24/7 Cleaning Group and its proposed route is `/work/cleaning-group`. Fleet washing is one service in the ecosystem. Ownership and outcome evidence will be verified site by site.

- 2026-12-13 · M04 handoff approved the supplied distorted portrait as the default at every viewport and motion preference. At this checkpoint, Work and Contact use homepage anchors. Project rows use the supplied summaries while publishable covers and case links are pending.

## Delivery roadmap

1. Review the five master files and choose the repo. Start gathering approved public résumé, contact and case source materials in parallel.
2. Build and verify the foundation. Review typography, grid, semantic shell and mobile reflow in the browser.
3. Build the professional homepage and review recruiter navigation on phone and desktop. Use the shared copy and approved covers as available.
4. Integrate each approved case file, résumé and contact. Request any case permissions that are still pending and keep those routes out of the public build until scope is approved.
5. Run P0 production acceptance, obtain release approval, deploy and smoke-test the public URL. Record the deployed commit and rollback point.
6. Review P1 polish separately if it has not shipped. Sequence P2/P3 by asset availability, impact and technical risk. Review each increment and rerun the professional regression suite.

## Reference analysis · reviewed 2026-12-13

Evidence: Matthew Trent's public page text and the 14 supplied desktop captures at approximately 1918×895. The captures show separate visual states. Mobile, exact CSS, timing, actual accessibility, audio behavior and live count accuracy were not measured. Typography observations refer to visible hierarchy and treatment. The font identity of the reference is unverified.

| Screenshot IDs | Visible observation | Original requirement for namanmehta.me |
|---|---|---|
| 235249, 235549 | Narrow central reading rail, faint architectural guides, large outer gutters. Portrait above an identity line, restrained sans-serif hierarchy and compact proof points. The red banner and visitor display compete for attention. | Use a wider editorial grid for project previews and a narrower prose measure. Put name, role, one positioning sentence and Work/Résumé actions before optional media in reading order. Use red on actions and states without a default announcement strip. |
| 001127, 001228, 001304 | Experience and project lists align labels on the left and dates/outcomes toward the right. Thin divisions maintain rhythm. The captured sequence includes writing before a project feature. | Give three featured studies priority above detailed experience. Each row uses a purpose, role or decision instead of decorative labels. Set consistent alignment for project text, screenshot and caption. |
| 001315, 001331, 001357 | Ticket-like education cards, row-aligned skills and attributed text testimonials introduce material and density changes. | Use plain education and skills in P0. Later introduce original tickets based on the available credentials and receipt treatments only for genuine cleared quotes. |
| 001413, 001521, 001538 | Shelf with record sleeves and record reveal, music suggestion panel, and overlapping personal photo gallery. | Use personal collections as standalone post-launch experiences, with accessible list and image alternatives. Keep music curated and links or supported embeds optional. |
| 001608, 001627, 001645 | Physical receipt motif, submission surface and separate direct contact options. The centered keycap nav, segmented rail, viewport blur and small persistent controls recur through the screenshots. | Launch direct contact first. Later keep one nav DOM structure and make edge effects, ruler and floating widgets subordinate to readable content. Guestbook uses moderation and digital receipts only. |

[Matthew Trent public portfolio](https://matthewtrent.me/)

## Original homepage layout handoff

The M04 reference-led revision above governs the homepage where these starter values differ.

- At 1024px and wider, align the 12-column grid with 48px minimum desktop gutters and a 1200px cap. Hero uses roughly 7 columns for copy and 4 for a portrait or a quiet empty area. An empty area collapses gracefully without the asset. Keep the portrait in a restrained square crop and use a purpose-made responsive export. Start at 320–440 CSS px wide. Do not derive the pixel variant from the reference artwork.
- Use a 64–96px desktop rhythm between principal sections, 40–64px on mobile. Keep spacing between heading and its first item tighter than the section gap. Within selected work use three ordered editorial rows, each with a project label, concise summary and approved cover if available. Favor image/text across the grid over repeated boxed cards. On tablet reduce to 8 columns and stack when text or images get cramped. Below 640px follow the 4-column grid, 20px gutters and single-column content order.
- Place no more than three sourced highlights near the introduction. Show role/work and résumé actions without scrolling at 390×844 and bring the selected-work heading into the first viewport under typical text size. Check that the heading stays in the first reading sequence at zoom even if it moves below the fold. At 1440×900 show at least the heading and first project's title. First content after selected work is experience, then education, skills and contact. Keep details disclosures optional and usable through native semantics. Footer links to privacy.
- Acceptance at 320, 390, 768, 1024 and 1440px: no clipped content or horizontal page scroll, visible focus and 44px target goal, usable skip link, semantic landmark order and honest links to published cases only. Verify keyboard-only and touch, 200% zoom, reflow at 320 CSS px and reduced motion. The professional path uses no third-party media requests. Use production-build cold-cache mobile measurements for transfer budgets and lab proxies, with field p75 only after data exists. Verify contrast against actual paired surfaces before approving the final red.

## Future release ranking

Impact is relative to the intended audience. Difficulty includes QA and operations. P1 may ship with P0 only if it fits the launch schedule.

| Order | Feature | Impact | Difficulty | Dependencies |
|---|---|---|---|---|
| 1 | Signature interaction polish | High on perceived craft | Low–medium | Stable P0 navigation and layout, keyboard/touch and reduced-motion QA |
| 2 | Personal archive and lightweight Playground | Medium for personality | Low–medium | Cleared photo exports and completed experiments |
| 3 | Vinyl and curated music | Medium for exploration | Medium | Track list, cleared cover art or text sleeves, supported links/embeds |
| 4 | Custom radio | Medium for return visits | Medium | Licensed recordings and explicit audio ownership |
| 5 | Little Capitano | High for distinctiveness | Medium initially, high for games | Original cleared sprites, touch controls and game QA |
| 6 | Playable RR24 Jam Room | High for creative engineering | High | Owner photos, cleared model and sample bank, instrument and device proof |
| 7 | Real visitors and moderated receipt guestbook | Low–medium for recruiters | High | Provider/privacy review, stale states, moderation and owner operations |

## Additional professional acceptance

Use `/privacy` as a real P0 page. Describe only actual hosting, collection and outbound destinations. Review the production setup before publishing copy. Use first-party assets and a direct email link with owner approval. Keep released SEO metadata and canonicals aligned with the actual production hostname.

Shared deliverables follow the professional sequence: M02 planning, M03 foundation, M04 homepage, reusable template with M05 HomePro, M06 Leep Ring and M07 Cleaning Group, then M08 résumé/contact, M09 QA and M10 deployment. Research for the three case files can run alongside M03–M04. Review each implementation step before expanding scope.

[Vercel deployment environments](https://vercel.com/docs/deployments/environments)

## Interface tooltips and feedback

- Use the shared primary foreground token `#080808` for headings, body copy, primary labels and monochrome controls. Retain muted metadata, accent red, brand colours and intentional text colours on contrasting surfaces.
- Use the root tooltip surface for meaningful hover and focus guidance. Opt in with `data-tooltip` and give each target an accessible name or description. Use unboxed 12px Geist at weight 450 in the primary foreground color. Position pointer tooltips 20px to the right and 4px above the pointer, measured from the tooltip’s bottom edge. Flip 20px to the left or 20px below when space runs out and keep an 8px viewport inset. Keep keyboard and reduced-motion tooltips stationary and suppress cursor tracking on touch.
- Use the exact tooltip `hear me play` while the radio is idle. The red indicator follows native media playback. The Play/Pause control can also cancel pending playback while loading.
- The Sound effects switch in Misc. defaults to On for new visitors and persists intentional changes in localStorage. The shared listener covers semantic controls. Custom keyboard and gesture handlers call the same sound engine and mark directly handled controls with `data-sound-managed` where needed to prevent duplicate playback. Static content, hover and scrolling are silent.
- Use one shared Web Audio context. Resume it on user activation when required. Decode the latest owner-approved `/audio/mechanical-click.wav` once per document and reuse its buffer at the original pitch and 100% gain. Skip only its leading digital silence when playing. Radio Play/Pause uses the same owner-approved `/audio/radio-switch-double-click.wav` for both states. Prefetch the file when effects are enabled and decode once in the shared audio context. Play the complete recording at its original speed and gain, with no offset. Previous and Next use the approved WAV.

## Native pointers and case study artwork viewer

- Use native cursor keywords for browsing, activation, text editing, zooming into exhibits, and grabbing the paper corner. During a captured pull, keep the existing fold layer as the cursor hit target until release or cancellation.
- Case study artwork, including heroes and shared exhibits, opens in one in-page native dialog without changing the URL. The viewer uses a light surface, image title and Close control. Show the loaded responsive resource immediately. Upgrade to the original WebP after it decodes when it offers more pixels.
- Keep the background inert and suspend Lenis while the viewer is open. Scroll long artwork inside the dialog. Allow closing with Escape, Close or empty space, and restore the original scroll position and trigger focus. Use a 220ms fade and scale, with an immediate reduced-motion fallback. This behavior is shared by current and future case studies.

## Navbar extensions

The shared toolbar shows Home (h), Work (w), Résumé (r), a vertical separator, Socials (s), and Misc. (m). The keyboard shortcut guide remains available on ?, and c opens Contact. Preserve the magnetic control visuals, active treatment, and scroll-linked centring.

- Socials uses the existing Contact section, an Email row that copies the sourced address with clipboard confirmation, LinkedIn, Instagram and Behance. The Contact row can become a contact-form destination when a working form is available.
- Misc. contains one Sound effects switch. The popovers support hover and click, keyboard, touch, Escape and outside dismissal. Only one extension is active at a time.
- The Résumé item opens the owner’s supplied PDF by click, tap or r. Its optimized first page rises from the viewport bottom on fine-pointer hover, outside the navbar’s transformed container. Reduced motion positions the sheet immediately. The footer download serves the same owner-approved PDF.


## Current implementation checkpoint

- Homepage metadata targets `https://namanmehta.me/`. Sitemap includes the homepage while case studies remain in private review. Case routes retain noindex until public clearance. Crawler directives do not replace private access controls.
- Responsive cover deliveries use the same approved uncropped artwork on the Cleaning Group card and case hero. The original export remains the viewer source.


- The implemented portfolio routes are `/`, `/work/homepro`, `/work/leep-ring` and `/work/cleaning-group`. The Cleaning Group case study is ready for private review and awaits owner approval.
- The HomePro research section places the supplied transparent assistant WebM after the findings and before the workflow subsection. Start muted inline looping only in view, pause offscreen or in a hidden tab, and provide a keyboard-operable pause/play control. Use the transparent still for reduced motion or when playback or alpha decoding fails.
- The résumé PDF, résumé preview and approved interface WAVs are first-party assets in the repository. The root radio plays the supplied four-track playlist in private review, pending clearance for public distribution.


## Radio music playback

- One root-mounted native audio element begins paused on Sober with no music source assigned. Previous, Next and native track completion wrap the approved playlist. Pausing keeps the current position, and selecting a track while paused does not start or fetch it. Internal route changes retain the audio element and playback.
- Use one shared Web Audio context, with a dedicated music gain independent of interface sounds. Music gain is 0.30. Fade in for 300ms on Play and Resume, out for 250ms on Pause, and use consecutive 400ms out/in fades on track changes. Schedule the end fade against the audio clock, then advance on the native ended event. Speed and pitch stay at source values. Supersede manual transitions on new input and keep at most one music source.
- Playback errors restore paused controls and announce an accessible status. Initial page entry does not fetch the music excerpts. Preserve the existing interface-effects preference and the separate mechanical switch sound. The supplied excerpts require distribution clearance before public release.

## SIGNAL / 001 contact footer

- Keep the homepage rail and Contact anchor. Align the two-tone heading left and the availability mark right, with a responsive stack on narrow screens. Place LinkedIn, Behance, Download résumé and Instagram on the left and Back to top on the right in an uppercase Geist Mono navigation row. Place copyright and the designer credit at opposite edges of a second row. Keep a divider above navigation and space below the credits for the fixed radio. Add privacy access when the site has an approved privacy page.
- Draw a single lightweight Canvas 2D waveform with a narrow core and sparse edge pixels with stable square-pixel samples and combined travelling phases. Flow only while visible with a static reduced-motion state. Use the existing post-fade music analyser at 65% visual sensitivity. Fine-pointer influence is 70px with a 15px cap. Wave clicks, enclosure transitions and confirmed sends launch bounded local pulses while HTML controls remain stationary. Keep the 30fps target and 2× device-pixel-ratio cap.
- Transform the collapsed Say hello button into a centred email/message form in 450ms. Preserve draft input in session storage. Use invisible accessible field names, keyboard dismissal and focus return, a 10px enclosure cap, and square CTAs. No external email app is invoked.
- `POST /api/contact` validates the origin, input, body size and honeypot before delivery. Set server-only `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (a verified sender); optionally set `CONTACT_ORIGIN` to the exact HTTPS origin when the proxy rewrites Host. The verified contact address receives the message and the visitor address is used for Reply-To. Show “Signal received.” only after a provider response includes a confirmation ID. The in-memory limiter allows four attempts per client and twenty total per minute per process; use a shared limiter before operating at multiple instances if a deployment-wide cap is required.

Verified preview behavior includes an active radio during route changes and contact draft retention when delivery is unavailable. The credential-free preview reports delivery unavailable and retains the draft.

Case study image viewers keep Close × as the sole toolbar button. They show the cached preview immediately, load the original image when available, and retain scrolling, Escape dismissal and scroll restoration.

# Project status · 2026-12-17

**M04 is approved. M05 HomePro is complete for the v0.5.0 checkpoint. M06 Leep Ring and M07 24/7 Cleaning Group are ready for private review. Public deployment remains pending.** The selected repository is `namanmhta/naman-portfolio`.

## Homepage and case study refinements

- HOME-005. HomePro uses its short card title. A shared sticky 2026 rail covers all three projects and releases before Experience. Homepage timelines show month ranges. Case study dates and SEO are unchanged.
- INT-103 and CASE-002. The homepage ruler shows six section destinations, and case rulers omit secondary Product and AI entries. The red active marker, proximity hover and smooth jumps are retained. Programmatically focused sections suppress the outline while interactive controls retain visible focus. The shared image viewer keeps only Close × and still loads the original image.
- RES-001. The owner-supplied PDF is published byte-for-byte at a fresh path. Its first-page preview uses fresh artwork, and the navbar, R shortcut and footer download use the current document. The previous PDF path returned 404 on the production build.
- Lint, typecheck, production build and the M09 smoke script passed. Production Chromium checks at 1440, 390 and 320px covered the sticky year bounds, navbar clearance, horizontal overflow, navigation, PDF download and all three lightboxes. Desktop checks also covered ruler proximity and label placement, arrow-key navigation, W, R, résumé hover and Escape dismissal.

## Leep Ring homepage year label · superseded by shared year rail

- HOME-005. Leep Ring now shows 2026 in the shared project year rail. Production Chromium at 390px and 1440px confirmed matching placement, typography, spacing, borders and diagonal hatching across all three cards. Lint, typecheck and production build passed.

## Pre-launch Git checkpoint

- Final isolated production build, lint, typecheck and Chromium M09 smoke passed. Production browser source maps are disabled, and the build emitted no public .map files. The checkpoint includes all three case studies, the audit fixes and the final portrait refinements.
- M09 remains in review. Clearances, contact delivery, independent accessibility and browser verification, and the measured return-navigation latency remain release gates. M10 remains pending.
- GitHub reports a public repository with work as its default branch. Deployment and webhook settings could not be verified because the connected integration lacks access.

## Homepage aura flow refinement · awaiting review

- HOME-003. Increased the resting aura pool from 40 to 58, with more origins along the right-side hair and shoulder, independent lifetimes, curved rightward travel and gradual opacity envelopes. Retained the same canvas, hover scattering and visibility controls.
- Lint, typecheck and production build passed. Chromium measured 30 → 60 draws per second on desktop. Renderer task time in the instrumented desktop samples was 54.8 → 59.2ms per second. Particle resets occurred below 4% opacity in the browser check.

## Homepage portrait aura and browser tab · awaiting review

- HOME-003. Added rightward portrait-coloured drift to the existing particle canvas, capped at 40 aura pixels. Static aura in reduced motion, with offscreen and hidden-tab rendering suspended. The homepage browser title is Naman Mehta and the favicon uses the portrait’s original transparency.
- Lint, typecheck and production build passed. Chromium verified 320, 390, 768 and 1440px, hover recovery, static reduced motion, tab visibility handling, and a single transparent ICO with 16, 32, 48 and 64px frames. The icon was inspected against light and dark tab-colour swatches.
- In an eight-round-trip Chromium comparison, median Home return was 69.5 → 78ms and case opening was 82.5 → 84ms. The 12-second visible-idle renderer task budget rose from 3.5 to 39.4ms per second. Idle heap and listener counts stayed essentially flat, and route-round-trip growth tracked the prior build. This short test did not measure long-session retention.

## M09 · pre-launch quality audit · launch gates open

- Resumed from the saved release candidate and recovered both full 0-, 3-, 5- and 10-minute navigation runs. Finalised the before/after metrics from the recorded Chromium and Lighthouse results. Marked browser source maps explicitly off in production. A fresh isolated lint, typecheck, build and browser smoke passed. Verified the public artifact inventory, Chromium forced-colour focus and touch-emulated résumé opening.

- Branch `work` at `81bf162` had newer local portfolio work. The audit used a complete isolated working-tree baseline and did not commit, push or deploy.
- Fixed keyboard focus during contact submission and the early case-image click after a hero transition. Added named landmarks, an accessible 404, a portrait favicon, homepage canonical/sharing metadata and a homepage-only sitemap. Responsive delivery now uses the same original Cleaning Group cover. Lint, typecheck and production build passed, with a focused browser smoke test at `scripts/m09-smoke.py`.
- Chromium swept all four pages across nine widths. Before/after Lighthouse, interaction and idle-navigation measurements are in [M09-AUDIT.md](docs/M09-AUDIT.md). The owner retained the approved Fleet and CRM specimen colours after two AA contrast failures.
- Public case and audio clearances, verified contact delivery, privacy and HTML résumé release scope, navigation latency, independent device/browser checks and external-link verification remain open. M09 is in review and M10 is pending.

## M07 · Fleet artwork and Design system header · awaiting review

- Added the supplied Fleet hero and full-page artwork, rebuilt the header around the five keyboard-accessible brand tabs, and gave the shallower full-width loader more space above it.
- Lint, typecheck and production build passed. Chromium verified five widths from 320 to 1440px, Fleet on-demand viewing and zoom, brand selection and playback. Owner visual approval remains open.

## M07 · second visual refinement · awaiting review

- Applied full-width editorial alignment, the 60/40 quotation comparison, Leep Ring’s outcomes treatment, updated Fleet and Pressure brand artwork, accent-first swatches and the relocated 16:9 loader.
- Lint, typecheck and production build passed. Chromium verified all five target widths and the existing viewer, brand tabs, clipboard, and loader. HomePro and Leep Ring passed image-viewer smoke checks.
- The updated Fleet hero and full website screenshot are pending. The old Fleet preview and viewer entry are omitted. No push or public deployment.

## M07 · final editorial and design system refinement · awaiting review

- Refined the overview, website ecosystem, 16:9 hero previews and quotation comparison. Added five Colour Ribbon tabs, original logos, interactive button specimens and the original visibility-controlled loader. Added persistent expandable-image controls to the shared viewer triggers.
- Lint, typecheck and isolated production build passed. Chromium verified all five target widths, exact palettes and clipboard, typography, reduced motion, loader playback, deferred image requests and keyboard viewer focus return. HomePro and Leep Ring viewer smoke checks and three active-radio navigation round trips passed. Initial desktop and mobile checks made no loader WebM or full-page image request.
- Fleet is limited to the supplied 250px source. Owner approval, Safari and physical-device review remain open. No push or public deployment.

## M07 · initial private review checkpoint

- Implemented the eight-chapter case study and updated its homepage card. Both use the approved original 16:9 cover. The case distinguishes the four-step Pressure Washing example from the simplified form and labels the CRM data and proposed AI features.
- Lint, typecheck and production build passed. Chromium verified 320–1440px, desktop and mobile layouts, keyboard routing, reduced motion, responsive ruler, viewer focus return and deferred full-image loading. HomePro and Leep Ring viewer smoke checks and radio continuity across three round trips passed.
- Owner visual approval, Safari or physical-device QA, and public deployment remain open. The optional logo motion and CRM follow-up exhibit are outside this review.

## Interactive footer checkpoint

- This checkpoint includes the SIGNAL / 001 contact footer and waveform, the Behance dropdown link, the paper-peel hint, the living portrait, and persistent radio playback. It is a source checkpoint for review.
- Checkpoint validation passed lint, typecheck and production build. Chromium rechecked both form states at 320–1440px, waveform input and 30 fps drawing, four radio-active route round trips, the playlist and fade ramps, Socials and the case lightbox.
- Live contact delivery remains pending a server-side Resend key and verified sender. The repository has no privacy page. Physical-device and Safari verification, track distribution clearance, and public deployment remain open.

## SIGNAL / 001 waveform and footer rows

- HOME-015. Reduced the base waveform band by 40%, separated red selection from the density mask and gave the square pixels more negative space. Separated the scoped uppercase navigation and credits rows. The interaction, radio graph and contact form retain the previous implementation.
- Chromium checked the footer across mobile and desktop widths, both form states, keyboard focus, waveform shockwaves and actual radio response. Lint, typecheck and production build passed.

## SIGNAL / 001 final refinements · awaiting review

- HOME-015 and INT-110. The supplied reference guided the left-aligned heading, dense travelling pixel signal and inline centered form. Existing typography, rails, theme tokens and the independent radio graph remain in place. The form enclosure transitions over 450ms and keeps draft contents in the current tab session.
- Chromium at 320px, 390px, 768px, 1024px and 1440px verified centering, focus, Escape, draft retention and no horizontal overflow. The waveform ran at 30–31 fps, with zero idle rendering offscreen or in reduced motion. A radio-active stress pass with 32 shockwaves and four route round trips retained one canvas loop and uninterrupted audio. Local navigation timings were 79–592ms versus 69–607ms in the previous footer build. Lint, typecheck and production build passed.
- The contact endpoint passed origin, request-size, validation, honeypot and rate-limit checks, plus mocked provider success and failure. The browser preserved drafts on failure and only showed confirmation on a successful response. Live delivery requires a Resend key and verified sender. Public multi-instance operation needs a shared rate-limit store if a global cap is required. No existing privacy page was found.

## SIGNAL / 001 contact footer · awaiting review

- HOME-015 and INT-110. Replaced the homepage footer with a deterministic halftone waveform, fine-pointer displacement, a silent post-gain analyser on the existing radio, and a native contact dialog. Used the written layout brief because no Concept A image was included. No privacy route exists to link.
- Lint, typecheck and production build passed. Chromium checked 320px, 390px, 768px, 1024px and 1440px without horizontal overflow or radio overlap. The three email links, clipboard action, Escape and focus restoration, and Back to top passed. The active analyser produced nonzero bins and 30 canvas frames in one second. The waveform recovered exactly to its resting pixels and stopped drawing or sampling when idle, offscreen, hidden, or in reduced motion.
- The four radio tracks and 250/300/400ms gain ramps passed retesting. Four route round trips retained a single 30 Hz sampling loop. During a real-time production run, navigation after 3, 5 and 10 minutes showed the destination in 114ms, 108ms and 132ms while retaining the same audio element and advancing playback. Mobile and reduced-motion checks used Chromium emulation.

## Behance in Socials

- NAV-001. Added the same Behance profile already linked in the homepage footer to Socials. Chromium verified desktop hover, mobile-emulated tap and link focus. Lint, typecheck and production build passed.

## Paper-peel tooltip · awaiting review

- The shared tooltip now responds within 24px of the folded edge and over the original handle. Chromium verified proximity outside the draggable area, immediate suppression during dragging, stationary reappearance after spring recovery, viewport edge flipping and the reduced-motion fallback. Lint, typecheck and production build passed.

## Radio music playback · awaiting review

- INT-110. Root-mounted native audio now plays the four supplied, unmodified MP3s. The shared Web Audio context uses a dedicated 30% music gain, with 300ms Play/Resume, 250ms Pause, and sequential 400ms track fades. The existing mechanical switch and Misc. preference remain independent.
- Lint, typecheck and isolated production build passed. Instrumented desktop and mobile Chromium verified actual music output, no initial MP3 download, playlist order and wrap, pause/resume, rapid inputs, re-entry after an audio error, and one media element across route changes. Captured gain ramps matched 250, 300 and 400ms. Pointer and keyboard activation used one switch recording per Play/Pause activation. Distribution rights and physical Safari/iOS verification remain open.
- In a real-time Chromium production run, the same media element continued through destinations shown in 110ms, 137ms and 45ms after 3, 5 and 10 minutes of playback. Ten automatic starts were observed by the final checkpoint.

## Living portrait particles · awaiting review

- HOME-003. The existing portrait canvas now uses stable sampled fragments, a 54px pointer field, independent drift and damped returns. The padded drawing area lets particles cross the silhouette without changing the portrait's layout, resting asset, or magnetic movement.
- Lint, typecheck and production build passed. Chromium verified slow and rapid pointer movement, continuous motion during a five-second stationary hover, re-entry during recovery, detached pixels within the padded canvas, exact resting-image restoration, and no idle redraws. Touch and reduced-motion checks passed in emulation. The browser recording is available for review.

## Portfolio branch checkpoint

- The implemented routes are the homepage, HomePro and Leep Ring. This checkpoint includes the paper peel, interactive portrait and name, editorial spacing and heading hierarchy, navigation extensions and résumé preview, project navigation and lightbox, HomePro assistant exhibit, and approved interface audio.
- At this checkpoint the radio had interface effects and development-only Play/Pause state changes. The current music implementation is recorded above. The Cleaning Group case-study route is pending. Public deployment and final cross-browser and physical-device review remain open.

## Radio switch audio · awaiting review

- The supplied 10,924-byte WAV replaces the procedural Play/Pause effect. Both activations use one full 340ms buffer at unity gain and normal speed. The radio asset is loaded and decoded once while effects are enabled, and playback stays gated on activation.
- Chromium verified both transients on pointer Play and keyboard Pause, with one source per activation and one shared context. Scheduling took 1.9ms and 0.3ms in the instrumented run. The Misc. switch muted both activations, a reload retained the off preference, and Next still used the general click. At that checkpoint, Play/Pause state changes were development-only.

## HomePro assistant motion exhibit · awaiting review

- CASE-002. Added the original 238,604-byte transparent WebM after the research findings and before the workflow subsection. The HomePro exhibit uses the shared lavender surface and a transparent still extracted from the source for reduced motion and playback failures.
- Lint, typecheck and isolated production build passed. Chromium at 390px and 1440px verified the square layout, alpha decoding, lazy video requests, keyboard playback control, offscreen and hidden-tab pause, reduced motion and request-failure fallback.

## Homepage identity · awaiting review

- HOME-003. Reused the original transparent glitch portrait and the existing damped spring. The Canvas 2D disturbance tracks the pointer, restores the previous patch from a cached clean render, and stops drawing when settled. The name transition derives a four-decimal age on mouse entry using midnight IST birthday anniversaries. Its accessible name stays “Naman Mehta”.
- Lint, typecheck, production build and birthday boundary checks passed. Chromium verified touch and reduced-motion fallbacks, size and placement at 390px, 768px, 1024px and 1440px, local pixel recovery, rapid hover, one portrait request, and zero layout shifts during interaction. The paper sketch reveal, Work shortcut and case image lightbox passed smoke checks. The short browser recording is ready for private review. Physical touch devices and other browser engines remain unverified.
- In Chromium on the first identity build, the case heading appeared 131ms, 158ms and 131ms after keyboard activation following real idle periods of 3, 5 and 10 minutes. The final build refined only the portrait's pixel restoration and outline rendering. The final production server returned HTTP 200 for all three pages and their linked CSS and JavaScript.

## Section spacing and editorial headings · awaiting review

- HOME-005, HOME-006, HOME-008, HOME-009, HOME-015 and CASE-002. Chromium measured the Featured Projects reference at 24px for 390px, 768px and 1024px, and 32px for 1440px. The homepage and both implemented case studies use that spacing for headings above their content. The production comparison confirmed the same heading copy, font sizes, line heights, tracking, project dividers and chapter intro-to-content gaps. The wide overviews keep their side-by-side layout.
- Lint, typecheck and isolated production build passed. Chromium verified the three routes at all four widths, including heading wrapping and accessible names, with no horizontal overflow or page errors. The desktop ruler, mobile chapter menu, keyboard shortcuts and lightbox passed smoke checks. Browser coverage was Chromium with mobile emulation. The Cleaning Group case study has no implemented route.

## Behind the Design · awaiting review

- The revised inert SVG marks are positioned from live homepage bounds. The wireframe uses a quick pencil figure, hand-lettered name, measured empty nav boxes and rough strokes in place of other text. DOM measurements occur when preparing the reveal, and animation updates only the fold, light and clip paths.
- The correction replaces the bowed path and separately capped endpoints with a straight reflection axis, curved free edges and separate crease, surface and cast shading. On the 1440px desktop check, the top intersection reached 1152px and the left intersection stopped at 695px, two pixels above Featured Projects. The recorded pull settled in roughly 0.86s. Mouse captures verified repeated re-grabs during recovery and fast reversals. An assertion grid of 3,600 poses verified edge limits, shared crease segments, and inverse resistance at the stop. Local spring checks verified velocity continuity at release.
- Lint, TypeScript and production build passed. Chromium checked 390, 768, 1024, 1280, 1440 and 1920px, reduced motion, keyboard and touch reveal, Escape, scrolling, the Home shortcut and case-page scope. Production omits the inspection mode. Safari, Firefox, physical touch devices and low-end frame timings remain unverified.

## Scrollbar and ruler refinement · awaiting review

- INT-103. The native desktop scrollbar uses a transparent track, a 3px square thumb and darker hover feedback where supported. The homepage and chapter rulers share 2px ticks, 4px gaps and horizontal proximity motion. Home progress, chapter navigation, keyboard input, reduced motion and the mobile chapter menu retain their existing behaviour.
- Lint, TypeScript and the production build passed. Chromium checked both thumb colours at the extreme right edge, native thumb dragging, fast pointer movement, the 150ms return to rest, homepage progress and arrow-key jumps, chapter links, reduced motion and the mobile disclosure. The Firefox thin fallback and physical touch hardware remain unverified.

## Featured Projects and hero transitions · awaiting review

- Local checkpoint `176d269` records the complete working tree before this refinement. The changes after it are for private review.
- HOME-001 and HOME-005. Removed the homepage introduction’s nested measure. Project captions, experience descriptions and shared chapter introductions already use their assigned columns. The long-form case reading measures, artwork proportions and rail are preserved. HomePro and Leep Ring reuse a single stretched case link and shared metadata row. External links and tooltips remain independently operable.
- CASE-002 and NAV-001. The App Router uses React’s native view transition on the selected artwork, with a 440 ms movement and a 150 ms heading reveal. The root snapshot has no animation. A visible case card prefetches its route and, in a supported motion mode, warms its responsive hero. A pending image, a viewport change awaiting the new size, Data Saver, a slow connection or reduced motion leaves normal link navigation available. History keeps native scroll restoration.
- **Artwork clarification**. The supplied dark Leep Ring artwork is shared by the homepage cover and case study hero. The provisional tools are Figma, ChatGPT, Claude and Jitter, with Aug — Sept 2026 displayed in the metadata row. Jitter displays as text while the official mark is unavailable.
- Lint, TypeScript and the production build passed on Next.js 16.5.1 and React 19.3.1. Production Chromium verified the stretched card surface, tooltips, keyboard activation, mobile tap, modifier and middle-click navigation, browser history and rapid navigation while motion was active. The HomePro app link opened its expected URL in a separate tab with the network response intercepted for the test. The screen-reader accessibility tree showed a single named Leep case link. Safari, Firefox, physical devices and a separate screen-reader application were outside this verification.
- At 320, 390, 768, 1024 and 1440px the artwork remained 16:9 and the pages had no horizontal overflow. In the reported smoke pass the destination heading appeared 69–93 ms after input. Both named artwork animations ran for 440 ms, with no animated root snapshot, new document request or persistent shell remount. The fallback passed when motion was reduced, the browser API was unavailable or a hero response was held for 1.8 seconds. Resizing from 768px to 1440px with the larger hero delayed also used the immediate route. Data Saver and 2G checks had zero speculative case or hero requests before activation.
- In a separate local Chromium benchmark after 700 ms on the source page, the Leep-to-Home median was 50 ms at the checkpoint and 52 ms in the refinement. The Home-to-Leep median was 66 ms at the checkpoint and 76 ms in the refinement. Each median uses three samples measured from input to the destination heading entering the DOM. These samples do not include internet latency.
- The completed production idle run returned to Home in 151 ms after three minutes on Leep Ring by navbar click, 108 ms after five minutes on HomePro by H, and 92 ms after ten minutes on Leep Ring by H. Each run kept the same navbar, issued one initial document request and restored the prior 1250px scroll position on Back. The 3–5 minute delay did not recur.
- After resuming, lint, TypeScript, the production build and the five-width Chromium suite passed again. The case headings appeared in 54–77 ms in this repeat. A 480px wheel gesture on Leep Ring produced 20 distinct intermediate Lenis scroll positions. H returned to Home, and Back restored the case scroll. In reduced motion, the case title was announced, Tab continued to the first chapter after keyboard navigation, and the skip link focused main content on a direct visit. The private preview on port 3000 served the verified build, and the transition recording and screenshots are available for review.

## M06 Leep Ring private review

- CASE-002, HOME-005 and NAV-001. Added the static Leep Ring case at `/work/leep-ring`, linked its supplied white cover from Featured Projects, and kept Work selected on case routes. Both project covers and case heroes use 16:9. The case reuses the HomePro editorial rail, chapter index, shared exhibit interactions and root navigation. The existing homepage refinements remain in the working tree.
- The [case handoff](case-studies/LEEP_RING.md) records what went live, what each supplied frame shows, the actual crops and bytes, and the limitations of the store feedback. The review originals, private prototype and source files stay outside the site and repository. Cloud egress blocked verification of the optional product website, so the case has no external product link.
- `npm run lint`, `npm run typecheck` and `npm run build` passed with Node 24.22.3 and npm 11.19.1. Next.js 16.5.1 prerendered the homepage, HomePro and Leep Ring. Production Chromium checked 320, 390, 768, 1024, 1440 and 1920px. It found no horizontal overflow or exhibit load failures. The case used one image preload and 16 lazy images. The measured layout-shift score was 0–0.012 during the smoke passes. At 390px/DPR 2 the full-case scroll transferred approximately 482 kB of optimized images. At 1440px/DPR 1 it transferred approximately 246 kB.
- In isolated local loads, the hero was requested once and was the largest contentful paint at 292 ms at 390px and 276 ms at 1440px. The responsive hero responses were 11.9 kB and 17.6 kB respectively. These are local production-server samples, with no simulated WAN latency.
- Keyboard focus, skip link, direct chapter hashes, desktop chapter ruler, mobile chapter taps and reduced-motion feedback passed. The navigation retained its hover response, moved halfway to centre halfway through the hero and returned to its starting position on reverse scroll. The on-page text and accent ratios against the case background are 5.54:1 or greater. The separate chapter tick tone meets 3:1 against that background.
- In one production run, Leep → Home with H took 74 ms from input to visible heading. The return by navbar click after 305 seconds idle took 70 ms. Home → Leep by case link took 121 ms. The nav stayed mounted, history restored within one pixel, and the run started one document request. This run did not reproduce the previously reported delay.
- Three additional visible Chromium pages remained on Leep for 180 seconds on the final build. From input to visible destination heading, H took 102 ms, Work click took 108 ms and C took 139 ms. All three reached the expected URL without a new document request or navigation remount. Responsive and touch coverage used Chromium emulation. Safari, Firefox, physical mobile hardware and authenticated Cloud-edge access were not verified.
- **P3 / M09**. Chromium requests `/favicon.ico` and receives 404 on all three routes because `src/app/` has no site icon. The missing icon has no effect on navigation or case media. Set approved favicon artwork as App Router icon metadata during launch QA.
- Owner visual approval and separate public-release clearance remain pending. Verify the optional product destination, precise app-version and feature chronology, and publication scope before M10. Those checks do not block private visual review.

## v0.5.0 HomePro checkpoint

### Homepage refinement awaiting review

- Education ticket follow-up adds the owner-supplied Chandigarh University dates and achievements for private review. Verify achievement attribution before publication. The ticket artwork uses inset microprint, masked semicircular perforations, and aligned decorative barcodes. The India flag is adapted from Flag Icons and the Coursera mark is from Simple Icons. Existing hover transforms, timing and stacking remain in place. The official Jitter asset is still pending because the source endpoints were inaccessible from this environment.

- HOME-005, HOME-006 and HOME-007. Implemented the HomePro year rail, approved artwork and headline, inline project actions, tool marks and contribution dates. At that checkpoint Leep Ring and 24/7 Cleaning Group were text-only.
- Added separate Designoweb roles and the three education tickets. The full-time April 2026 start is provisional. Chandigarh University uses the verified degree and batch, with the owner-confirmed 7.37 CGPA. Start date and achievement bullets await source confirmation. Google certificate completion and the verification URL come from the supplied Coursera PDF.
- Added CSS-only ticket and marquee motion, keyboard and touch expansion, and visible-only marquee playback with a pause control and a static reduced-motion view. Tool SVGs are local. Figma artwork is from Devicon, and the OpenAI, Claude and Canva marks are from Simple Icons. Jitter is pending an approved source asset. The supplied Play Store, Designoweb and Coursera URLs are linked, but the cloud proxy prevented end-to-end destination checks.
- Owner review of the homepage refinement is pending. CONTENT.md and MASTER_SPEC.md will carry the approved homepage decisions after review.
- Production Chromium verified widths of 320, 390, 768, 1024 and 1440px without horizontal overflow, including single-row experience expansion, keyboard focus, touch, reduced motion, ticket lift, marquee pause and client-side HomePro navigation. The transition after 180 seconds of homepage inactivity took 177ms in one local run. A separate simulated 301-second cache-age check took 142ms after the background prefetch had refreshed.

- Lint, typecheck and production build passed. Chromium smoke checks covered desktop and mobile navigation, history, scroll, keyboard shortcuts, reduced motion, Data Saver and direct hashes. Verified all 31 tracked WebP files and checked staged paths and text for credential patterns, private source archives and generated output. Final hosted review and public deployment remain pending.

## Design skill installation

- Installed six repository-scoped Ponytail skills from official revision `c01848810e995f356b91dfcf5d1d24fa8c5dda67`. Codex discovery reported all six enabled. AGENTS.md establishes Full mode, connected-code review and milestone debt tracking alongside Apple Design. The [initial audit](docs/PORTFOLIO_AUDIT.md) records scope, evidence, regression risks and remaining work.
- Deferred audit work. **P1 / M05 hosted QA** captures the return-navigation waterfall at expiry in `site-navigation.tsx` before further scheduling changes. **P2 / next M05 navigation change** retains a focused regression check for navbar and chapter focus and history. **P2 / M09** profiles Lenis and native scroll callbacks before any consolidation. **P2 / M10** verifies anonymous access to HomePro and its media against release clearance. **P3 / M05 asset cleanup** verifies external use before retiring the unused logo export. The audit records the affected paths and deferral reasons.

- Installed Emil Kowalski’s Apple Design skill at `.agents/skills/apple-design/` from upstream revision `8660acef2380863cd8a6f40febd208e4f396d0d2`. Its MIT license and rendering-performance reference are stored locally. AGENTS.md records when to consult the skill and keeps MASTER_SPEC.md as the primary design authority. This installation changes repository guidance only.

| State | Evidence |
|---|---|
| Approved | DEC-01 through DEC-16 in the decision log. |
| Implemented | M04 builds on M03 commit `7cac5ea`. The revised homepage uses the measured reference geometry, Naman’s content and the supplied portrait. |
| Tested | M04 revision evidence below. Visual acceptance belongs to the owner. |
| Deployed | Pending M10. |

## M05 HomePro private review

### Idle navigation diagnostics

- NAV-001 and PERF-001. Next.js 16.5.1 discarded the one-shot Home prefetch around its 300-second stale boundary. Production Chromium reproduced the route request after expiry without Lenis and attributed the slow-network delay to the request. In the matched 800ms-latency profile, input-to-router was 2.7ms before and 1.6ms after. Input-to-Home commit was 886.9ms before and 31.9ms after the background refresh completed. The App Router cache duration was unchanged. The check runs separately from activation, respects visibility and connection limits, and is cleaned up when routes change.
- A separate heap snapshot found detached Home and HomePro roots retained by Chromium’s lazy image viewport listeners. Replacing `sizes="auto"` with explicit layout-derived sizes eliminated the detached roots in a 12-round-trip production test. The post-GC node/listener counts stabilized at 835/416 instead of rising to 11,008/1,579. All 29 HomePro images loaded at 390, 768 and 1440px. Measured mobile and desktop transfer matched the baseline in the scroll-through test.
- Real elapsed production samples at 0, 3, 5 and 10 minutes recorded input-to-Home commit of 48.6/131.1/43.5/79.7ms before and 43.8/49.3/41.1/56.4ms after. The 10-minute sample no longer fetched the route on activation. The five-minute sample still crossed the cache-expiry boundary and fetched the route on both builds. The simulated hidden-tab return under 800ms latency measured 866.2ms before and 39.5ms after. An explicitly cold Data Saver run took 1,734.5ms to commit under the same latency. The hosted preview’s authentication path was unverified in the harness. Desktop and mobile route, shortcut, history and hash checks, lint, typecheck and the clean production build passed. Diagnostic marks and Lenis controls were removed from application source.

- PERF-001. Regenerated the shared HomePro hero and homepage cover from the approved transparent PNG at 2560 × 1440. The delivery master fell from 628,862 to 296,436 bytes and uses a content-hashed URL. Existing WebP exhibits use rendered-width selection with fallback sizes and lazy loading. The portrait was excluded. Chromium confirmed all 28 exhibits loaded, and HomePro image transfer after loading every image fell from 712 to 654 kB at 390px and 514 to 333 kB at 1440px. CLS was zero in both runs. Post-change HomePro Lighthouse scores were 98 mobile and 100 desktop. Lint, typecheck and build passed.

- CASE-002 and CONTENT-001. Built `/work/homepro` on the existing Next.js shell with static rendering, a responsive three-interface hero, original iteration pairs, a reconstructed workflow and a delivery reflection. The chapter index, section headings, captions and image inspection are reusable across future case studies.
- Inspected all 29 screenshots and created 28 curated screenshot derivatives plus the rasterized logo. The asset ledger in `case-studies/HOMEPRO.md` records each source, crop and redaction. Raw assets and internal references stay outside the repo. The final rendered report crop and its obsolete optimizer URL were checked separately after tightening the crop.
- A11Y-001 and PERF-001. Production Chromium passed at 320, 390, 768, 1024, 1440 and 1920px with no page-level horizontal overflow. Also verified responsive image loading, chapter navigation and focus, sanitized image inspection, return to Selected Work, 200% text reflow and reading without JavaScript. Lint, typecheck and production build passed. Initial cold-cache transfer measured approximately 349 KiB at 390px and 367 KiB at 1440px, with no third-party requests in the lab check.
- The case study is marked noindex and is available through the authenticated cloud preview. The homepage, unrelated interactions and subsequent case-study routes remain unchanged. The cloud proxy denied the Play Store request, so the app link and verified launch claim are pending. No public deployment was made.

### M05 editorial refinement

- CASE-002. Naman confirmed all displayed screenshot data is dummy and cleared for showcase. Rebuilt displayed screenshots from the ZIP at their original dimensions, without cropping or masking. The current asset ledger supersedes the earlier redaction pass above. Product images now use borderless, softly tinted mounts with refined corners, soft shadows and external captions. Sameer Kapil’s checkout captures informed the exhibit treatment without supplying any page content or assets.
- NAV-001. The shared Lenis-driven navbar now centres over the measured HomePro introductory text while preserving its homepage behavior. Six chapter ticks follow section boundaries on desktop. Tablet and mobile use an in-flow chapter disclosure.
- Unslop guidance by Damir Sokolovsky informed the spacing, hierarchy and exhibit audit. The review route remains private and noindex. The live reference returned a proxy denial, so the visual comparison relied on the supplied captures. Chromium verified 320, 390, 768, 1024, 1440 and 1920px, including original image proportions, keyboard chapter jumps, direct hashes, nav centering, reduced motion, and return to the homepage. The pre-existing missing favicon produces a 404.

### M05 editorial layout review

- CASE-002. Replaced the oversized wordmark and side metadata with a media-first opening and an asymmetric Overview below the opening exhibit. Primary text uses the homepage alignment, and centred media can extend to 1280px. Updated shared heading hierarchy, exhibit radii and hover treatment, and gave the ownership note a subtle lavender highlight. The six-field overview includes the launch status as confirmed by the owner. A verified public app destination remains pending.
- Reviewed the implementation against the six supplied references and captured desktop and mobile Chromium screenshots. At 320, 390, 768, 1024, 1280, 1440 and 1920px, the editorial rail aligned with the initial navigation, media was wider than the reading rail, and the page had no horizontal overflow. Verified 200% text reflow, direct chapter hashes, keyboard chapter focus, centred floating navigation, uncropped source aspect ratios, the 4px pointer uplift and reduced-motion handling. Lint, typecheck and production build passed.
- The available HomePro archive predates the custom hero and revised shadow-free exports. The existing approved opening and product exhibits remain in use, and their inventory is recorded in `case-studies/HOMEPRO.md`. M05 awaits the updated archive and owner visual approval. The review remains private.

### M05 layout and media corrections

- CASE-002. The updated ZIP provided the custom hero and 14 Admin and iteration sources. Two waiting screens matched the earlier sources. The route now opens with the supplied 16:9 composition before the Overview, with no breadcrumb. A single centered rail aligns the research and context rows, copy, insight panel, all media and the footer.
- Shared exhibit grids use row subgrids to align surface heights and caption starts. Screens sit centered at their source proportions. The waiting exhibit uses two surfaces and pairs both revised screens inside the After panel. All exhibit images stay static on hover. A versioned URL ensures revised exports bypass old optimized-image cache entries. The ledger in `case-studies/HOMEPRO.md` identifies the current sources.
- A11Y-001 and NAV-001. Reviewed rendered desktop, tablet and mobile captures. Chromium passed at 320, 390, 639, 640, 768, 1024, 1280, 1440 and 1920px without horizontal overflow. Verified centered images, equal heights and caption starts within each row, complete asset loading, 200% text reflow, direct chapter hashes, mobile chapter disclosure, keyboard chapter focus, centered navigation, the Contact shortcut, and return to Selected Work. Lint, typecheck and production build passed. The authenticated preview retains noindex and awaits owner approval.

### M05 typography, spacing and interaction

- CASE-002. Added the approved project eyebrow and visible Geist H1 before the existing hero. Measured 32, 48 and 64px between the initial navigation and eyebrow, with 32px before the artwork. The Audience labels fit on one line in a 120px column on tablet and desktop, and the labelled stacked layout remains available on phones.
- Product screenshots and artwork use a 16px image radius and product surfaces use 20px. A fine-pointer hover lifts the inner image 4px over 275ms. Both After screenshots were verified independently, with stationary surfaces and captions and a static hero. Touch and reduced-motion modes disable the uplift.
- CASE-002, A11Y-001 and NAV-001. Reviewed desktop, tablet and mobile Chromium captures. Verified the layout at 320, 390, 639, 640, 768, 1024, 1280, 1440 and 1920px, including shared margins, equal-height rows, original image ratios, no horizontal overflow, and 200% text reflow. Direct chapter hashes, keyboard and mobile chapter controls, the floating navbar, the Contact shortcut and the Selected Work footer link passed. Lint, typecheck and production build passed. The revision stays in private review.

## M04 homepage refinements · 2026-12-14

- NAV-001 and PERF-001. HomePro navbar returns previously reloaded the document. App Router links and keyboard navigation now share destination handling. Idle prefetch covers the homepage and HomePro, with data-saver and 2G opt-outs. The root shell remains mounted. Chromium production medians for HomePro → Home were 76ms without speculative prefetch and 44ms settled. Home → HomePro measured 97ms and 65ms respectively. Before the change, early/settled medians were 176/129ms and 102/67ms. Verified direct hashes, Back and Forward with scroll restoration, rapid duplicate activation, mobile reduced motion and the data-saver opt-out. Lint, typecheck and production build passed.

- NAV-001. Primary navigation uses native links for cross-page returns, with the existing Lenis handling for homepage anchors. Chromium verified clicking Home and pressing H, W or C from a scrolled HomePro page, plus the Home link with JavaScript disabled. Lint, typecheck and build passed.

- HOME-005 and CASE-002. The HomePro Selected Work entry now links to `/work/homepro` as a single focusable card and displays the supplied hero artwork uncropped in the existing cover slot. Chromium verified cover loading and round-trip navigation at 320, 390, 768 and 1440px, including keyboard activation and an emulated touch tap. Lint, typecheck and production build passed. The linked case remains in private review.

- INT-101, INT-102 and INT-103. Refined the desktop rail, nav and availability banner. The home heading is weight 400. The compact desktop navigation measured 36px tall, with 12px labels and lowercase 11px keycaps at weight 500.
- Chromium verified widths of 320, 390, 768, 1024, 1280, 1440 and 1920px without horizontal overflow. The rail measured 870px at 1280, 979px at 1440 and 1280px at 1920. The navigation stayed left within the hero, docked after it and returned left on scroll back.
- Verified the ruler midpoint and keyboard jump to the end, banner navigation, H/W/C focus and destination, guide and preference persistence, typing without navigation in an input, and disabled transitions with reduced motion. Lint, typecheck and production build passed. M04 is awaiting visual approval.

- Follow-up verified docking and return after large scroll jumps at 1440×900, 1440×480 and 390×844. The ruler showed the section label on hover and keyboard focus, and tick clicks and End reached the expected scroll positions. The ruler remained hidden on mobile. Lint, typecheck and production build passed.

- Navigation motion follow-up replaced threshold docking with scroll-proportional transforms. In Chromium at 1440×900, the nav held its 36px height and moved from y52 to y10 through y41.5, y31 and y20.5 at quarter intervals. Reverse scroll, fast wheel input, small wheel deltas, resizing and reduced motion passed. Computed labels were Geist 12px/450 and keycaps Geist Mono 12px/500. Lint, typecheck and production build passed.

- Navigation hover follow-up uses one local 225ms highlight for pointer and keyboard interaction. Chromium verified slow and rapid hover, cursor exit, keyboard focus, active destination changes, movement during scroll, resizing, emulated mobile taps and reduced motion. The desktop bar stayed 36px tall. Lint, typecheck and production build passed.

- INT-101 and INT-104 follow-up. The supplied video guided independent magnetic buttons with stable hit areas and touch/reduced-motion fallback. A reusable edge-blur component uses masked backdrop filtering and scroll-aware fades. Chromium verified desktop/mobile geometry, both fades, reverse scroll, pointer and keyboard interaction, reduced motion and sharp navigation. An isolated headless comparison measured median frame intervals of 23.1ms with blur and 16.7ms without. Device and other-engine performance remain unverified. Lint, typecheck and production build passed.

## Lenis verification · 2026-12-14

- NAV-001 and A11Y-001. Lenis 1.3.30 uses one document-level instance and its own animation-frame driver. Chromium verified eased wheel input and small pixel-delta bursts, native keyboard scrolling and emulated touch, live reduced-motion changes, and scrolling in a temporary nested overflow region. The repository had no current nested scroller.
- The skip link, Work and Contact anchors, direct hashes with sticky-header clearance, and native Back and Forward restoration passed. The Home link cleared a hash through the Next.js client router. Navigation from the framework 404 to Home and back passed. There is no second published content route.
- Lint, typecheck and the production build passed. The 1918×894 desktop viewport matched the prior capture pixel for pixel. Physical input devices and other browser engines were outside this run.

## Revised M04 verification

- HOME-001, HOME-003 and HOME-005. Reviewed all seven 1918px references individually. Measured the revised inner rail at 1126px, the portrait box at 244px and the project media column at one sixth in from the left, with 8:5 cover space. Desktop screenshots were checked against the hero, project and experience captures at 1918×894, 1918×892 and 1918×895 respectively. The first project title is visible at 1918×894. Mobile has a single-column flow and no matched source viewport.
- NAV-001 and A11Y-001. Chromium passed at 320, 390, 768, 1024, 1440 and 1918px. Verified skip-link focus, section focus from Work and Contact, Tab order, Alt+Shift shortcut navigation, keyboard and touch disclosure, reduced-motion styling, JavaScript-disabled touch links, 200% root text-size reflow and no horizontal overflow. Link contrast on the off-white surface measured 5.54:1 default, 7.14:1 on hover and 9.36:1 while pressed. Other browser engines and screen readers were outside this check.
- HOME-006, HOME-008, HOME-009 and HOME-015. Experience keeps the employer, role and date visible, with detail in a native disclosure. Education, skills and contact use the same rails and rules. No dedicated supplied captures cover these last three sections. The live reference was blocked by the environment proxy.
- PERF-001. Lint, typecheck and the production build passed. A cold Chromium desktop run recorded 13 first-party requests, about 386 KiB total transfer, 143 KiB compressed JS, 138 KiB fonts and CLS 0. No screenshot or third-party media shipped. The inherited font transfer exceeds the proposed 100 KiB target.
- Three approved covers and case links are pending. Public email and résumé availability and DesignOWeb dates still need confirmation. The production build is running privately in the cloud for review. M05 remains pending owner visual approval.

## Initial M04 verification, superseded

The owner rejected the initial layout. The following evidence describes that pass only.

- HOME-001, HOME-003, HOME-005, HOME-006, HOME-008 and HOME-009. The page presents the sourced introduction, HomePro, Leep Ring and 24/7 Cleaning Group in order, and the experience, education and skills/tools sections. The three project entries are text-led while covers and case pages await clearance. DesignOWeb dates still need confirmation before public release.
- NAV-001, CONTACT-001 and A11Y-001. Chromium smoke checks passed at 320×640, 390×844, 768×1024, 1024×768 and 1440×900. Verified grid columns, gaps and gutters, visible keyboard focus and order, skip focus landing on main, and focus landing on the Work and Contact sections from the header. Verified touch navigation with JavaScript disabled, reduced motion, 200% root text-size reflow and no horizontal overflow. Primary-action text contrast measured 5.88:1 default, 7.58:1 on hover and 9.94:1 when pressed. Browser zoom, screen-reader checks and other engines were outside this run.
- At 1440×900, HomePro is visible in the first viewport. At 390×844, the name, positioning, primary action and Selected work heading are visible before scrolling.
- PERF-001. The supplied transparent portrait was resized to 768×768 and exported as a 94 KiB WebP with alpha preserved. The frame was identical before and after delayed decode at all five widths, and measured initial CLS was 0. The cold 390×844 Chromium run made 15 first-party requests and transferred about 388 KiB, including 142 KiB of compressed JavaScript payload and 138 KiB of font payload. The inherited fonts exceed the proposed 100 KiB target. No reference screenshots or experimental bundles shipped, and there were no third-party page-load requests.
- `npm run lint`, `npm run typecheck` and `npm run build` passed. The production server returned 200 for `/` and 404 for deferred case, résumé, privacy and Jam routes. Internal links were exercised in Chromium. The rendered LinkedIn and Behance URLs matched the owner-supplied destinations. The cloud proxy denied requests to both external hosts, so profile availability remains unverified.
- The portrait is static across devices and motion preferences. Hover motion and experience disclosure were deferred. The public email, résumé and privacy links await their release milestones or approval. Desktop and mobile screenshots were captured for the review handoff.

## M03 verification

- `npm ci` passed from the committed npm lockfile on Node.js 24.22.3 and npm 11.19.1. Next.js 16.5.1 resolved with React and React DOM 19.3.1. npm marks ESLint 9.39.5 deprecated. The locked Next.js lint plugins still declare ESLint 9 compatibility.
- `npm run lint`, `npm run typecheck` and `npm run build` passed. The production build prerendered `/` and the framework's not-found page. The application served on port 3000.
- NAV-001 and A11Y-001, M03 scope. Headless Chromium 156 passed at 320×640, 390×844, 768×1024 and 1440×900. Verified header, main and footer order, one H1, Home and skip targets, forward and reverse tab order, skip focus landing on main, and visible keyboard focus. The skip link also worked with JavaScript disabled. A direct request to `/work` returned 404.
- The browser confirmed the 4/8/12-column grid, specified gaps and container cap, both local fonts, zero horizontal page overflow and zero third-party requests from the shell. The Home target was at least 44×44 CSS px at every width.
- Computed contrast on white was 5.88:1 for the default link, 7.58:1 on hover, 9.94:1 when pressed and 7.58:1 for the focus ring. Body, heading, positioning and footer text met the 4.5:1 text threshold. Screen-reader, other-engine, physical-device and browser zoom checks were outside this smoke run.
- The foundation was committed as `7cac5ea`.

Priority owner inputs are permission checks for three cases, public résumé/contact approval and project source assets. Later inputs include RR24 photos, curator selections, sound and artwork licences, final color approval, domain availability and backend operating decisions. No setup blocker arises from waiting for experimental assets.

Inputs reviewed for this brief: 14 uploaded reference screenshots, the public reference page text, the submitted PDF and current revised résumé, and a 1280×1280 portrait. The ZIP also includes an editable résumé. LinkedIn and Behance were supplied directly. Live interaction and mobile reference behavior remain untested.

The Phase 0 handoff led to the M03 implementation above. Preserve this log as owner-approved decisions change.

## Release checkpoints

DEC-15 approved. P0 has no verified production release yet. The foundation and professional homepage are verified locally. The homepage is at the M04 review checkpoint before M05. Three cleared studies plus résumé/contact and public QA/deployment remain pending. Record evidence as each checkpoint passes. P1 is optional and schedule-neutral. P2/P3 concepts remain planned and depend on verified P0 production and individual phase approval.

## DEC-16 scope update

At the scope-rename checkpoint, M07 still awaited contribution confirmation, site-specific evidence and publication permissions. The private-review implementation is recorded above.

## Master workspace organization

This conversation owns vision, homepage, shared standards, technical architecture and release tracking. Dedicated conversations own detailed HomePro, Leep Ring and 24/7 Cleaning Group work. Each returns one Markdown file. No case is verified or approved for publication on the basis of this consolidation.

Track milestones independently. Prior roadmap baseline is 1/10 completed by count (M01), with no verified code or completed cases. M02 awaits owner review of the consolidated handoff.

| ID | Milestone | State |
|---|---|---|
| M01 | Creative direction | Approved |
| M02 | Master documentation | Research and five documents delivered, pending owner review |
| M03 | Verified repo foundation | Verified locally, ready for review |
| M04 | Professional homepage | Approved. Later education refinements await review. |
| M05 | HomePro | Updated artwork and layout corrections verified, awaiting private owner review |
| M06 | Leep Ring | Ready for private owner review. Public clearance pending. |
| M07 | 24/7 Cleaning Group | Implemented and verified in Chromium for private review. Owner approval pending. |
| M08 | Résumé, contact and navigation | PDF and navigation verified in Chromium. Contact provider, HTML résumé and privacy scope remain pending. |
| M09 | Launch QA | Audit executed and fixes verified locally. Public readiness gates remain open. |
| M10 | Verified public deployment | Pending |

Record actual preview, commit or test evidence for each completed milestone. P1 can ship only if schedule-neutral. Review P2/P3 independently after production P0.

## Assets and decisions before release

- Foundation: review the M03 shell and tokens using the local evidence above.
- Homepage: review the supplied portrait export, copy and layout. Confirm the LinkedIn and Behance destinations outside the cloud proxy and verify experience dates before release.
- Cases: request Figma links and asset-level permission in their own Work conversations. Obtain cover crops or approve a text-led treatment. Verify exact contributions and outcomes, including attribution to each Cleaning Group site.
- Résumé and privacy: approve an accessible public PDF and public email. Verify provider behavior, release hostname and custom-domain ownership. None of these holds the foundation.

## Shared tooltips and mechanical feedback

- Chromium verified direct tooltip tracking, edge placement and dismissal across the homepage, HomePro and Leep Ring. Keyboard focus, reduced motion and touch retained their existing behavior. Tooltip dismissal on modal opening was verified on the earlier native-dialog probe and in the shared case study viewer.
- The homepage design tools and scroll ruler, case-study chapter rulers, and sound preference share one black tooltip. The primary foreground token is `#080808`. Existing layout, accent, artwork, and navigation styling are preserved.
- The keyboard shortcuts dialog includes an opt-in interface sound preference. The shared engine generates three original provisional 62ms mechanical clicks at 18% gain. It uses no sample downloads or third-party recordings and stores the preference in localStorage.
- Lint, TypeScript and the production build passed. Production Chromium covered the homepage, HomePro and Leep Ring, including animated pointer tracking, viewport containment, focus and Escape dismissal, reduced motion, touch suppression, route navigation, sound counts, one audio context, persisted opt-in and immediate muting. Physical devices, other browser engines and acoustic quality on speakers remain unverified.
- The miniature radio is mounted once in the root shell and retains its state across navigation. Production displays the paused controls. Development can preview the playing indicator without making a music request.

## Case viewer, native cursors and activation feedback · awaiting review

- Removed all four custom SVG cursors and their stylesheet. Chromium observed native scrolling and text selection, native peel grab/grabbing and no cursor asset requests on the homepage or either case study.
- Project links give visible press and pending feedback while Next loads the case. The artwork transition no longer depends on a separate image warmup or decode. Both covers and their destination heroes select the same responsive image resource. In two local production samples per condition, median click-to-heading was 98 → 113 ms cold and 60 → 63 ms warm. Cold route requests started in 3–4 ms. The cold render time did not improve in this sample. Pressed feedback appeared within 49 ms even with a delayed route response, and both named hero transitions ran with image decoding stalled. Rapid client navigation and reduced motion passed. Across 16 route and viewer cycles the radio node stayed mounted. Chromium’s post-GC heap was 5.56 MiB after cycle 4 and 5.99 MiB after cycle 16.
- Production Chromium returned Home after 3, 5 and 10 minutes on case routes in 162, 154 and 195 ms, respectively, without a new document. The tests used H, a navbar click and H, respectively. An extended navigation stall did not recur.
- Chromium checked native lightbox opening, Escape, Close and backdrop dismissal, scroll and focus restoration, keyboard shortcut suspension, browser Back cleanup and repeated viewing on HomePro and Leep Ring at 1440px and 390px. The live URL stayed fixed in the viewer. Long images scroll inside the dialog. Chromium held the original for 800 ms, confirmed the loaded responsive image stayed visible, and then verified the decoded original replaced it.
- The radio matches the approved three-control arrangement at 160 × 40px and remains fixed across routes. Chromium exercised independent magnetic feedback, the idle tooltip, development play/pause simulation and paused production rendering.
- One shared Web Audio context plays three original procedural 62ms buffers at 18% gain, with no downloaded sound assets. Chromium verified one sound per tested activation, ordinary page clicks and touch taps, independent persistence, and silent scrolling, sustained dragging and muted clicks. The captured digital audio had a peak of −14.5 dBFS. Physical speakers and browser engines other than Chromium were outside this verification.
- Lint, TypeScript and the production build passed in a separate project copy. The development preview retains its own output.

## Approved mechanical click

- The exact owner-supplied WAV is served from `public/audio/mechanical-click.wav` (146,894 bytes). It supersedes the procedural clicks. All controls use the first click from the preview at 100% gain and its original pitch.
- Chromium captured actual Web Audio output and verified one request, one decode, one context, one sound per tested activation, persistent opt-in, and silence when disabled. The lightbox Close button computes to a 10px radius. Lint, typecheck and the isolated production build passed.

## Navbar extensions and approved click · awaiting review

- The navbar keeps its existing Home, Work and shortcut-guide behavior and adds the grouped Résumé, Socials and Misc. controls. Socials links to the existing Contact section, LinkedIn and the supplied Instagram account. The email copy button reports success only after the clipboard accepts the address. No functional contact form, résumé file or résumé route exists in this checkout. Résumé is disabled pending the approved asset.
- Misc. contains the Sound effects switch. The new default is On for visitors with no saved preference. Saved opt-outs persist. The exact 106,062-byte owner-supplied WAV replaces the earlier preview, and only the radio’s central control uses a separate 84ms procedural switch. Static content stays silent.
- Chromium verified hover handoff, outside and Escape dismissal, keyboard shortcuts, clipboard success and failure, link targets, single-row navigation at 320px, 390px and 768px, viewport bounds, and reduced motion. Captured Web Audio verified one source per tested activation, one context and WAV decode, distinct radio playback, and silence when disabled. After three minutes idle, HomePro and Leep Ring returned Home in 258ms and 217ms without reloading the document.

## Targeted navbar fixes

- The previous Résumé entry was disabled because the source file was missing, and the preview was not mounted. The newly supplied PDF is available through the toolbar and r. Chromium verified the centred sheet rising, retreating, reversing mid-flight and working with the docked navbar. Touch opens the PDF directly.
- The full Email row is one magnetic copy button. Chromium verified left, centre, right and keyboard activation, the correct clipboard value and one sound on each activation. The visible question-mark button has been removed. The ? key still opens the guide.
- Lint, TypeScript and the isolated production build passed.

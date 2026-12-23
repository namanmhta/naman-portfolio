# M09 portfolio audit

## Release decision

Hold public deployment. The current build is suitable for private review. Case routes are still private-review material and carry `noindex, nofollow`. Those tags do not restrict access to a publicly deployed URL or its media. The release needs a final decision on case and audio permissions, a working contact path, and the owner’s release approval. The intended canonical hostname is `namanmehta.me`. Ownership, DNS, HTTPS, and public deployment have not been verified.

The baseline was the complete working tree on branch `work`, whose latest commit was `81bf162`. Recent portfolio work was uncommitted, including the Cleaning Group files and Leep Ring Reflection update. Builds ran in isolated workspace copies. There was no commit, push, or public deployment.

## Findings

| ID | Priority | Area | Finding and cause | Action and verification | Status |
| --- | --- | --- | --- | --- | --- |
| M09-01 | P0 | Publication | The three studies are served in the private build while their public release status remains open. Crawling directives are not access control. | Checked page metadata, media mapping and the supplied clearance notes. HomePro’s handoff records showcase clearance for the three interfaces and dummy data. Confirm public asset-by-asset scope, particularly Leep Ring and Cleaning Group, before exposing draft routes. | Owner approval |
| M09-02 | P0 | Audio rights | The private-review playlist includes four commercial recordings. The source notes require distribution clearance. | The radio still uses the supplied excerpts, with opted-in playback and no initial music request. Confirm rights or approve a cleared release arrangement. Confirm reuse rights for supplied switch and click recordings. | Rights required |
| M09-03 | P0 | Contact and résumé | The contact service needs a verified sender and Resend configuration. The only résumé delivery is a tagged, one-page PDF, whereas the master spec also calls for HTML. The privacy route is absent. | Checked local endpoint availability and validation, the truthful error state and PDF access. Confirm an approved public contact path, résumé details and the HTML résumé/privacy release scope. Send a real test message only after credentials and permission are available. | Release setup and scope |
| M09-04 | P1 | Contact keyboard | Disabling the focused submit button during the request pushed focus out of the form. Single-letter shortcuts also operated while a form button was focused. | Kept the pending submit focusable with `aria-disabled`, kept the existing in-flight guard, and excluded forms from global shortcuts. Browser regression reproduced focus loss in the baseline and verified focus, draft retention and Escape after a mocked failure in the candidate. | Fixed |
| M09-05 | P1 | Cleaning Group contrast | Fleet Contact Us and CRM Create Task each measure 3.4:1 in axe, below 4.5:1 for their text size. A manual comparison of Fleet’s ivory text against the CSS gradient endpoints measured 2.39:1 to 3.32:1. | Activated each brand tab and ran scoped axe checks. The owner explicitly asked to retain the approved colours. | Accepted design exception, AA target still open |
| M09-06 | P1 | Navigation timing | Return navigation worked in the lab but exceeded the approximately 100ms goal in several cold and parallel soak samples. A single bottleneck was not isolated. | Tested actual elapsed intervals with Home click and H. Recorded destination readiness, paint proxy, heap, listeners and task time. Also ran repeated radio-active routes and instrumented the shared hero transition. No transition removal or speculative router rewrite. | Further isolated profiling |
| M09-07 | P1 | Early lightbox activation | During a shared hero transition the new viewer’s passive effect sometimes had not installed its click handler when the image received input. | Registered the existing delegated handler in the layout effect to attach before paint. Repeated early-activation and standard keyboard tests. See the measurements for first-frame limitations. | Improved |
| M09-08 | P2 | Landmarks | Axe flagged the fixed radio and homepage ruler outside a landmark. The default missing-page content did not have a skip-link target. | Gave the radio a labelled complementary landmark and the ruler a labelled navigation landmark. Added a small 404 with the existing skip target and recovery links. Re-scanned all four routes and checked the HTTP 404. | Fixed |
| M09-09 | P2 | Browser and indexing metadata | The favicon returned 404. The homepage lacked a canonical and sharing metadata, and the repository had no crawler files. | Used the existing portrait for the icon and sharing preview. Added the intended homepage canonical, robots file and homepage-only sitemap. Verified local responses and the unchanged case indexing boundary. | Fixed locally |
| M09-10 | P2 | Cleaning Group mobile media | The 2048px cover was explicitly exempt from responsive optimization. Lighthouse measured repeated mobile LCP above 2.5s and flagged the oversized mobile image. | Reused the existing responsive image path for the same uncropped cover. The original file stays available to the viewer. Checked the requested image width, original availability, visual framing and repeat lab measurements. | Optimized, see data |
| M09-11 | P1 | Remaining QA | The cloud proxy prevented independent visits to the social, store, certificate and intended-domain destinations. Firefox/WebKit downloads failed. Edge and real mobile devices were unavailable. | URLs and destinations were inspected locally, browser validation was done in Chromium, and all four routes were checked at nine widths. Confirm external links, Safari/Firefox/Edge, assistive technology and physical touch before clearing the launch gate. | Environment and device coverage |
| M09-12 | P2 | Shared typography and assets | The two preloaded Geist fonts exceed the proposed font budget. The design-system type specimens and loader poster add transfer on Cleaning Group. Public media includes historical palette and logo sheets and an unused low-resolution Fleet export. | Measured actual transfer. Kept approved type, poster and source artwork. Inventory the historical files with the owner before retiring them. No dependency was added to the application. | Deferred |
| M09-13 | P2 | Production source exposure | The prior build relied on the default source-map setting. A public review also needs to distinguish uploaded static files from client JavaScript. | Set `productionBrowserSourceMaps: false` explicitly. The resumed build contained 22 served JS/CSS assets, with no client source-map files or mapping directives. Checked the public inventory for source/configuration files and scanned client assets for contact credential references and the provider URL. Client JavaScript necessarily remains inspectable. Review the deployed artifact boundary when a host is approved. | Verified locally |

## Design and content review

The portfolio’s hiring path is the work. Its character is editorial, restrained and tactile. The layout follows a printed grid, with thin rules and the existing red accent. The portrait, document peel, radio and project imagery carry the distinctive material. This was a polish pass within the approved direction.

- **Apple Design.** Reviewed interaction feedback, route continuity, visible focus, target spacing, accessible naming, hover dismissal and reduced motion. The contact focus issue and inaccessible 404 recovery were actionable. Existing signature motion was retained. The browser and accessibility findings below are limited to the checks performed.
- **Unslop.** Compared desktop and mobile captures of the homepage and all three case studies. The important hierarchy was already in the narrative, artifact captions and shared grid. Kept project-specific imagery and intentional editorial splits. No subjective redesign was applied.
- **Ponytail.** Reused native landmarks, existing link and viewer components, App Router metadata conventions and responsive image handling. Reviewed effect cleanup and animation scheduling. No new app dependencies or shared provider changes.
- **Ponytail Review.** Checked the changed callers and the input paths in the browser. The keyboard test caught lost focus in the contact form. Timed activation exposed the lightbox install gap. The registered contrast exception and release blockers are not waived by passing default-state scans. Installed skill guidance was available for all four.
- **HomePro.** Customer, provider and admin surfaces are present. The project handoff supports sole design ownership, the two-month design phase and the longer collaboration period. The service blueprint describes design intent and demo screens are not outcome metrics. Confirm launch scope and public dates with the owner.
- **Leep Ring.** Home, Sleep, Activity and the new Vitals overview are represented in before/after evidence and the reflection. Store reviews are qualified and no unverified retention improvement is claimed. Review screenshot clearance/redaction and exact public dates.
- **Cleaning Group.** Parent and three specialist sites, reusable system, fleet artwork, quotation states and CRM/AI proposals are present. Cleaning Services is described as outside design scope, and the four-to-one figure counts steps in the design. No unverified search-impression percentage or conversion claim was found. Check live outcome attribution and public permissions.
- **Home and professional details.** The supplied material supports the portfolio’s 10 projects claim. Confirm experience dates, availability, education details, professional links and public contact email on release. The résumé is tagged, opens as a PDF and is served locally. This was not a PDF assistive-technology evaluation.
- **Security and privacy.** No apparent secret files or common token/private-key signatures were found in tracked or intended source. Production dependency audit returned zero known findings at the time of the check. This is a limited defensive review. The contact handler validates origin, JSON, length and form input. It makes provider calls only with configured credentials. Rate buckets are process-local; verify hosting and privacy arrangements before public traffic. Link targets use safe new-tab attributes where explicit. Contact drafts live in session storage and audio/shortcut preferences use local storage.

## Evidence and repeatability

`scripts/m09-smoke.py` runs against a locally served production build using Python Playwright and Chromium. It checks skip and focus, three case routes, browser history, modal keyboard behavior, the PDF, clipboard, preferences, contact failure and 404/sitemap recovery. The mock contact response is a UI failure exercise, not a provider delivery test.

The evidence folder contains baseline and candidate viewport captures, a scripted browser recording of contact focus recovery and measured JSON. Metrics are local lab observations. They are not real-user or field Core Web Vitals. Lighthouse’s case SEO scores reflect deliberately retained `noindex`. Default-state accessibility scores cannot detect all interactive states or certify WCAG conformance. The 200% check uses a half-width CSS viewport as a reflow proxy, not physical-device or browser UI zoom certification.

### Measurements

#### Lighthouse lab

Production Next.js 16.5.1, Node 24.22.3, Debian Chromium 156. Lighthouse 13 used its default simulated mobile profile and its desktop preset against loopback. Scores are ordered Performance / Accessibility / Best Practices / SEO. LCP is in seconds, and TBT is in milliseconds. There was one run per phase, route and profile in this matrix. Concurrent QA on the same machine affected TBT and makes individual performance scores unsuitable as a speed-regression verdict. The targeted repeats below are the better comparison for Home and Cleaning Group.

| Route | Profile | Scores baseline → candidate | LCP baseline → candidate | TBT baseline → candidate | CLS baseline → candidate |
| --- | --- | --- | --- | --- | --- |
| Home | mobile | 99/100/96/100 → 73/100/100/100 | 1.06 → 1.17 | 107 → 1766 | 0.000 → 0.000 |
| HomePro | mobile | 86/100/96/63 → 76/100/100/66 | 1.60 → 1.61 | 525 → 1198 | 0.000 → 0.000 |
| Leep Ring | mobile | 100/100/96/63 → 76/100/100/66 | 1.29 → 1.30 | 88 → 1214 | 0.000 → 0.000 |
| Cleaning Group | mobile | 78/100/96/63 → 75/100/100/66 | 3.76 → 1.44 | 450 → 1365 | 0.000 → 0.000 |
| Home | desktop | 100/100/96/100 → 99/100/100/100 | 0.59 → 0.60 | 15 → 94 | 0.000 → 0.000 |
| HomePro | desktop | 100/100/96/63 → 100/100/100/66 | 0.46 → 0.45 | 36 → 7 | 0.000 → 0.000 |
| Leep Ring | desktop | 97/100/96/63 → 77/100/100/66 | 0.36 → 0.36 | 144 → 582 | 0.000 → 0.000 |
| Cleaning Group | desktop | 99/100/96/63 → 96/100/100/66 | 0.80 → 0.44 | 103 → 161 | 0.000 → 0.000 |

Sequential mobile repeats. Other timed test tabs were idle on the same VM.

- Home · 73/100/96/100 → 86/100/100/100. LCP 1.08 → 1.85s and TBT 1854 → 481ms.
- Cleaning Group · 65/100/96/63 → 99/100/100/66. LCP 3.99 → 1.36s and TBT 1070 → 103ms.

#### Cold viewport transfer

Resource Timing transfer sizes in KiB, including response headers as reported by Chromium. Each route was opened in a new browser context without simulated throttling. The image column counts requests initiated by image elements and all Next.js image optimizer requests. Directly preloaded originals can appear only in the total. Lazy media fetched during this initial sample varies with viewport and browser scheduling.

| Route | Width | JS | CSS | Images | Fonts | Total |
| --- | --- | --- | --- | --- | --- | --- |
| / | 390px | 186.1 → 186.1 | 16.6 → 16.6 | 250.3 → 24.8 | 138.2 → 138.2 | 707.9 → 494.1 |
| / | 1440px | 186.1 → 186.1 | 16.6 → 16.6 | 63.4 → 63.4 | 138.2 → 138.2 | 691.1 → 702.8 |
| /work/homepro | 390px | 186.1 → 186.1 | 16.6 → 16.6 | 10.9 → 10.9 | 138.2 → 138.2 | 368.3 → 380.2 |
| /work/homepro | 1440px | 186.1 → 186.1 | 16.6 → 16.6 | 42.7 → 42.7 | 138.2 → 138.2 | 570.3 → 582.2 |
| /work/leep-ring | 390px | 185.0 → 185.0 | 16.6 → 16.6 | 13.7 → 13.7 | 138.2 → 138.2 | 370.0 → 381.9 |
| /work/leep-ring | 1440px | 185.0 → 185.0 | 16.6 → 16.6 | 50.5 → 50.5 | 138.2 → 138.2 | 577.0 → 588.9 |
| /work/cleaning-group | 390px | 187.5 → 187.5 | 16.6 → 16.6 | 0.0 → 5.7 | 182.5 → 182.5 | 685.2 → 471.6 |
| /work/cleaning-group | 1440px | 187.5 → 187.5 | 16.6 → 16.6 | 0.0 → 22.3 | 182.5 → 182.5 | 855.4 → 658.4 |

#### Navigation and interaction timing

Real elapsed soak lanes ran from direct case URLs. Each timeout used a fresh page; at each checkpoint there was one pointer click on Home and one H shortcut. Browser tabs and QA shared a VM. The times include Playwright dispatch/waits and measure when the destination heading was usable. The candidate soak uses the preceding audit build with the same navigation code; the later contact, viewer hook and responsive-cover changes were tested separately against the final build.

| Case | Idle | Key baseline → audit | Click baseline → audit |
| --- | --- | --- | --- |
| HomePro | 0 min | 194 → 604 ms | 265 → 988 ms |
| Leep Ring | 3 min | 260 → 281 ms | 383 → 494 ms |
| Cleaning Group | 5 min | 846 → 419 ms | 1295 → 1039 ms |
| HomePro | 10 min | 817 → 911 ms | 1352 → 1092 ms |

The test also recorded input-to-next-paint proxies in the audit lanes. These use two animation frames after the heading entered the DOM. Baseline paint instrumentation did not match the heading, so paint figures are audit-only.
- 0 min · key 405 ms, click 528 ms.
- 3 min · key 197 ms, click 264 ms.
- 5 min · key 341 ms, click 675 ms.
- 10 min · key 815 ms, click 326 ms.
- 10-minute baseline samples · key heap 4.62 → 3.70 MiB, listeners 536 → 501, renderer task time 0.88s. click heap 4.59 → 3.70 MiB, listeners 536 → 501, renderer task time 0.65s. No accumulating heap or listeners in these samples. This is not a heap-retention analysis.
- 10-minute final samples · key heap 4.44 → 3.68 MiB, listeners 536 → 501, renderer task time 1.17s. click heap 4.45 → 3.68 MiB, listeners 536 → 501, renderer task time 1.56s. No accumulating heap or listeners in these samples. This is not a heap-retention analysis.

Isolated warm direct-HomePro samples, with a 1.2s settle. Network requests that appeared after input were local and short. The timing still varied around route commit and rendering. This does not isolate one bottleneck.
- baseline key · dispatch 8ms, destination commit 96ms, next-paint proxy 154ms. Warm test is not INP.
- baseline link · dispatch 8ms, destination commit 129ms, next-paint proxy 205ms. Warm test is not INP.
- candidate key · dispatch 11ms, destination commit 125ms, next-paint proxy 178ms. Warm test is not INP.
- candidate link · dispatch 12ms, destination commit 126ms, next-paint proxy 195ms. Warm test is not INP.

Three radio-active case/lightbox round trips preserved the same audio element. Case and return checks recorded 243, 206, 344, 144, 251, 195 ms. The supplied 340ms switch WAV matched the repository byte for byte. Synthetic instrumentation found the same two waveform stages on Play and Pause, each triggered once, with start callbacks 3.3 and 7.4 ms after input.

The shared hero animation remains configured for 440ms. Instrumented project opens emitted the `project-open` transition on all three routes. In the earlier build, nine immediate keyboard activations of the image during transition missed. The release candidate opened on all nine in the repeated probe. A separate intermediate nine-run matrix had two early misses on Cleaning Group, so very early delivery remains a worthwhile production smoke check.

The portfolio uses no field Vitals data. No representative lab INP percentile was derived. TBT, input dispatch delay and the two-frame paint proxy are reported separately.

#### Asset and validation inventory

- The source Cleaning Group cover is 236,500 bytes at 2048 × 1152. The viewer still requests it. The Lighthouse mobile cover response body fell from 236,500 bytes to 11,974 bytes (640px responsive asset), with the original unchanged on disk. Full Fleet artwork is about 1.8 MiB and loads in the viewer on demand.
- The mechanical click WAV is 106,062 bytes. The switch WAV is 10,924 bytes. Both match supplied files; the four radio MP3s total about 5.6 MiB on disk and are loaded only for playback. HomePro motion is about 236 KiB and the Cleaning Group loader clip about 188 KiB on disk.
- In the candidate all 36 initial-load route and width checks passed without horizontal overflow or unexpected console/page errors. Desktop sweeps decoded lazy case screenshots. The eight default-state axe scans found no violations after the landmark fixes. Expanded contact scans passed. Interactive brand-state checks retained the two colour exceptions.
- VoiceOver, NVDA, Firefox, Edge, Safari, physical iOS/Android and provider delivery remain unverified. Chromium forced-colour emulation passed skip-link focus and image-viewer focus return. Playwright Firefox and WebKit downloads failed from this environment.
- Browser checks exercised the left-to-centred navbar on desktop and mobile, the current mark and section focus, native scrollbar CSS and ruler operation, and scroll restoration. Restored scroll matched 705 px on mobile and 923 px on desktop in the probe. Heading gaps on the four main homepage sections matched Featured Projects at 24 px mobile and 32 px desktop.
- Portrait/peel regressions covered movement, scattering and reconstruction, zero idle portrait redraws, drag tooltip suppression and recovery, touch and reduced motion. Waveform checks covered stopped offscreen work and radio response. The audio switch and other signature interactions were retained.
- Browser recordings, desktop/mobile captures and the raw laboratory measurements are in the linked audit evidence. The environment blocked external delivery and browsing checks, so URL appearance was verified without claiming third-party destinations are live.

## Resumed checkpoint and changed files

The saved measured candidate was the last verified checkpoint. Both 10-minute lanes completed while the report was interrupted. On resume, their raw measurements were recovered and published, the previous mobile résumé test selector was narrowed to the primary navbar, and the source-map setting was made explicit. The resumed production build emitted all 22 JS/CSS assets byte-for-byte identical to the measured candidate. Lint, typecheck, build, the focused browser smoke suite, forced-colour keyboard checks and mobile-emulated PDF opening all passed on the resumed build. A fresh production dependency audit reported zero known findings.

- Navigation and focus · `src/app/site-navigation.tsx`, `src/app/signal-footer.tsx`, `src/app/signal-footer.module.css`, `src/app/scroll-ruler.tsx`, `src/app/radio.tsx`, `src/app/work/_components/image-lightbox.tsx`.
- Media and launch metadata · `src/app/page.tsx`, `src/app/work/cleaning-group/page.tsx`, `src/app/favicon.ico`, `src/app/not-found.tsx`, `src/app/robots.txt`, `src/app/sitemap.xml`, `next.config.ts`. The original-cover bypass in the card and project hero was removed during this audit, restoring the same responsive path those components already use.
- Evidence and handoff · `scripts/m09-smoke.py`, `docs/M09-AUDIT.md`, `PROJECT_STATUS.md`, `MASTER_SPEC.md`. Earlier working-tree edits, untracked study files and supplied assets were preserved. No dependency change, signature interaction removal or release architecture change was made.

## Optional follow-up

After release gates pass, consider subsetting the fonts while keeping the approved type, pruning historical exports with owner approval, and gathering privacy-conscious production field vitals. Avoid any change to the approved shared transition to improve synthetic scores.

# 24/7 Cleaning Group — case study & implementation brief

**Status:** Implemented for private review at `/work/cleaning-group`. Owner visual approval is pending (M07).
**Source:** Naman's project interviews and provided Figma exports. Designs cleared for public showcase by Naman; CRM data is dummy. Original proposed interfaces are shown, not exact production screenshots.

## Homepage / project header

- Project title: 24/7 Cleaning Group
- Eyebrow: B2B • Web design • AI-assisted CRM
- Year: 2026
- Timeline: July – August 2026
- Role: Sole Product Designer
- Tools: Figma, Jitter, ChatGPT, Claude
- Card copy: Four websites and an AI-assisted CRM for a UK commercial cleaning group — from first enquiry to lead management.
- CTA: View case study (entire card clickable; no live website CTA).
- Use `assets/cover.webp` unchanged on both homepage and case study; 16:9 at every breakpoint, contain the entire image without cropping. No duplicate image, extra title overlay, alternate mobile crop or redesign.
- Hero alt: 24/7 Cleaning Group website and CRM interfaces presented in device mockups.

## Public case study copy and media order

The section copy below is ready to use. Keep every heading and concise paragraph readable without opening the image viewer. Captions communicate why each UI matters, rather than repeating its appearance.

### 1. Overview [overview]

**Eyebrow:** THE PROJECT  
**Headline:** From one website to a connected business experience.

24/7 Cleaning Group provides commercial cleaning services to large organisations across the UK. What began as a Fleet Washing website grew into a broader engagement: four customer-facing websites and an AI-assisted CRM designed to bring enquiries and sales operations together.

I was the sole designer, working with the project manager and developers from initial requirements through handoff, responsive implementation guidance and evolving CRM requirements.

**Quick facts**
- 4 websites designed
- 1 AI-assisted CRM designed (backend development ongoing at the time of the case study)
- ~1.5 months of design (July–August 2026)

**Team:** Websites — designer, developer and PM. CRM — designer, frontend developer, backend developer and PM.

**Media:** Approved hero above overview, using the same cover as the homepage. Display quick facts as three simple editorial columns, not large decorative cards.

### 2. Business context & research [context]

**Eyebrow:** UNDERSTANDING THE BUSINESS  
**Headline:** Make a commercial cleaning provider easier to trust and contact.

Facility managers, fleet operators, municipalities, government bodies and stadium operators need to understand whether a provider can handle their operational requirements before requesting a quote. The client wanted a serious, industrial identity that appealed to large organisations, with enquiries as the main business objective.

With a tight timeline, I focused on competitive analysis, discussions with the client and PM, and the client's sitemap and section ideas. I prioritised service clarity, trust signals, results and visible routes to request a quotation.

**Three priorities**
- Establish credibility through operational imagery, client logos and existing certifications.
- Make relevant services and industries easy to discover.
- Reduce the effort of submitting a quotation.

**Media:** `group-hero.webp` in a 16:9 frame. Caption: The parent website introduces the group and a clear path to request a quote. Zoom target: `group-full.webp`. Use `group-services.webp` only as a supplementary detail (e.g. inside a viewer or expandable detail), not another enormous inline screenshot.

### 3. Website ecosystem [ecosystem]

**Eyebrow:** SERVICE DISCOVERY  
**Headline:** One parent brand. Three specialist websites.

The Cleaning Group website gives customers a place to discover the group's services, request a quote directly or visit the relevant specialist website. Fleet Washing, Truck Washing and Pressure Washing share familiar patterns while each serves a different set of operational needs.

The existing Cleaning Services business was part of the group but its website was outside my design scope.

**Media / diagram:** HTML/CSS text hierarchy, not a raster diagram. Parent: 24/7 Cleaning Group → Fleet Washing, Truck Washing, Pressure Washing, and Cleaning Services (existing, visually muted and explicitly labelled not designed by me). Include a separate CRM node labelled intended central lead management; don't imply verified live integration.

Show the parent site prominently first; then three service previews:
- Truck Washing: `truck-hero.webp` → `truck-full.webp` on zoom. Caption: Operational photography and service navigation make truck washing capabilities visible.
- Pressure Washing: `pressure-hero.webp` → `pressure-full.webp` on zoom. Caption: Dark visual identity and yellow accents distinguish the specialist industrial service.
- Fleet Washing: `fleet-overview.webp` only as a narrow overview (at most 250 CSS px wide, no upscale; original source 250 × 2048). Caption: Dark orange-accented original design, showing the complete page structure. Do not use this as a primary hero or full-width image. If a higher-resolution export becomes available later, replace it after review.

### 4. Quotation experience [quotation]

**Eyebrow:** REDUCING FRICTION  
**Headline:** Four steps became one.

The initial brief favoured a detailed, multi-step quotation journey so the business could capture more information upfront. I raised concerns about the amount of effort required from prospective customers. After launch, the SEO teammate reported that quotation requests were lower than expected.

I consolidated the journey into a single form, removing the need to navigate through separate stages. Customers could select a service, provide site and timing information and enter their contact details in one place.

**Before:** Service → Site details → Contact details → Review and submit.  
**After:** One consolidated quotation form.

**Outcome:** The SEO teammate subsequently reported more quotation requests. Exact conversion figures and the comparison period were not available.

**Media:** Use the actual Pressure Washing form exports, not a recreated Fleet Washing screen. The four exported states demonstrate the design pattern; do not claim they were the exact deployed Fleet Washing states.
- Before, four numbered screenshots: `quote-before-01.webp`, `quote-before-02.webp`, `quote-before-03.webp`, `quote-before-04.webp`.
- After, `quote-after.webp`.
- Place before and after at comparable widths in two aligned desktop columns, stacked on mobile. The before column may use a 2×2 contact grid or a manual step selector; do not require interaction to understand the comparison. Add visible labels for each step. Every screenshot opens a same-page viewer.
- 4 → 1 is evidence of fewer form stages, not an observed conversion metric. No invented completion rates.

### 5. Multi-brand design system [system]

**Eyebrow:** SCALING THE DESIGN  
**Headline:** Shared patterns, distinct identities.

Rather than redesigning every page from scratch, I reused typography styles, colour variables, components, variants, cards, quotation structures and flexible auto layouts across the websites. Brand-specific accent colours, service content and button treatments gave each site its own identity while preserving familiar interaction patterns.

The first website became a foundation for faster delivery. Some subsequent websites took approximately four to seven days to design, based on my recollection, rather than a measured time-saving percentage.

**Media:** Use a compact editorial split.
- Actual shared typography: `typography.webp`.
- Original palette reference sheets: `palette-group.webp`, `palette-truck.webp`, `palette-fleet.webp`. Use HTML labels; show Pressure Washing's yellow from its actual hero instead of inventing an exact token value.
- Three provided logo sheets: `logo-group.webp`, `logo-truck.webp`, `logo-fleet.webp`. Pressure Washing logo is visible on its website export; no separate supplied logo sheet. Do not infer exact colours or typography family if not labelled in the assets.
- `loader.webm`: the provided blue/red 24/7 animated logo; original structure adapted to each brand during the project. Only this one animation is included. Put it alongside brand evidence, not as a loading gate or interstitial for the portfolio. Use muted, playsInline, loop only when visible and motion allowed, a static poster `loader-poster.webp`, and a play/pause control or play-on-click with reduced-motion support.

### 6. CRM [crm]

**Eyebrow:** FROM ENQUIRIES TO ACTION  
**Headline:** Giving internal teams one place to manage leads.

As the project expanded, the client requested a new CRM to consolidate lead follow-ups, bookings, proposals and operational information that had previously been handled through a separate platform. I designed the experience from scratch, focusing on usability and information hierarchy rather than reusing the websites' visual components.

**Dashboard — see what needs attention.** The dashboard brings together lead trends, pipeline stages, outcomes, sources, tasks and enquiry activity so teams can understand their workload and identify follow-up opportunities.

**Lead pipeline — know where each conversation stands.** The Kanban view groups leads by status, making sales progression easier to scan and follow up.

**Media:** `crm-dashboard-focus.webp` hero-like 16:9 preview linked to `crm-dashboard.webp`. Then `crm-leads.webp` at its full aspect ratio contained within a 16:9 display frame. Caption each as described above. Optionally show `crm-followup.webp` when the visitor expands an operational workflow detail. All figures shown in the CRM are illustrative dummy data, not outcomes.

### 7. AI-assisted workflows [ai]

**Eyebrow:** HUMAN-CENTRED AI  
**Headline:** Let AI handle the repetitive work, not the final decision.

The client wanted AI integration. I suggested response analysis, reply assistance, reminders and prioritisation to help the internal team act on leads more efficiently.

The AI-assisted design surfaces customer intent, context and recommended next actions. Users can review and refine suggested replies rather than handing control of customer communication entirely to the system.

I scoped the experience around what developers could realistically implement within the timeline, rather than introducing more AI features without considering engineering effort.

**Media:** `crm-lead-detail.webp` (AI intelligence beside lead context), `crm-communication-focus.webp` (conversation workflow), `crm-ai-reply-focus.webp` (response analysis and reply creation), `crm-tasks.webp` (AI reminders). Link communication crops to `crm-communication.webp` for complete context. Use two editorial rows, one strong key screen and one smaller supporting detail per row. Labels outside images. Do not add fictional AI interactions or claim the model was trained or verified.

### 8. Outcomes & reflection [impact]

**Eyebrow:** IMPACT & LEARNINGS  
**Headline:** An initial website led to a broader client engagement.

- **1 → 5 deliverables:** After the first website, the client returned for three additional websites and a CRM, according to feedback relayed by the PM.
- **4 → 1 steps:** The supplied Pressure Washing design demonstrates consolidation of the quotation journey.
- **Faster delivery:** With shared design foundations, some later websites were completed in around four to seven days.
- **More enquiries:** Quotation requests reportedly increased after simplification; no exact metric is available.

**Reflection:** Tight delivery timelines meant that some intended website interactions, textures and hero treatments were simplified during development. I helped developers adapt the desktop-first designs to responsive layouts and supported additional CRM requirements during development. With more time, I would refine the websites toward a more minimal industrial identity and explore deeper AI assistance to reduce repetitive CRM tasks and make decisions easier.

**Status note:** Websites were developed and deployed; production designs differ from the original design work shown here. The CRM was in backend development at the time of this case study. Its AI and dashboard features are design proposals, not verified launched functionality.

---

## Internal implementation and claim guardrails (not public copy)

- Scope: parent Cleaning Group, Fleet, Truck, Pressure, CRM. No claim of designing the pre-existing Cleaning Services site.
- No 245% search impression statistic: comparison period/baseline unverified. No conversion % or causal claim. No fabricated user interviews, personas, usability studies, test results or CRM business impact.
- Research was focused, competitive and stakeholder-led; AI tools were not used for research. Desktop-first UI with mobile implementation guidance; no claim of complete mobile design files.
- Cover/hero is exactly 16:9 everywhere, same original asset. UI media use responsive 16:9 display frames with contain/letterboxing, preserving original screen aspect and readable captions; narrow palette/fleet detail can be contained within a frame, never stretched. Full tall screens are viewer-only and loaded on request. No generated UI, stock images or fake screenshots.
- Parent brand remains the narrative anchor. Shared white Swiss editorial portfolio template, Geist / Geist Mono, existing red portfolio accent, neutral UI media backgrounds. Do not apply the dark industrial brand to the entire portfolio.
- Keep existing routes / shared navigation / footer / homepage / other case studies unchanged except required Cleaning Group card, route and shared reusable template use. Maintain current link transitions and scroll behaviour; no new animation dependencies.
- Tabs/section navigation: Overview, Context, Websites, Quotation, Design system, CRM, AI, Impact. Use current ruler style and anchor behaviour; keyboard focus and accessible semantics, avoid sticky overlap.
- Image viewer: reuse existing same-page accessible dialog if available, immediate thumbnail/preview on open, larger optional asset lazy-loaded, Escape/close button/backdrop, focus trap and restoration, scroll lock with cleanup, no external tab. Zoom and scroll tall designs in viewer. Never eager load full-page images. Use responsive sizes, explicit width/height from manifest, lazy loading below fold; prioritize cover only. Respect reduced motion and no audio autoplay.
- Do not use raw 163 MB ZIP or source originals in public directory; only package assets. Asset names in manifest are authoritative.
- Check repeated card navigation, mobile, keyboard, focus, image readability, media clipping, reduced motion, and page performance; do not claim implementation verified unless tested. Update PROJECT_STATUS.md with M07 implementation/QA state only after verification.

## Initial private review checkpoint

- The homepage card and case hero use the same original, uncropped 16:9 `cover.webp` from `public/media/cleaning-group`. The 29 selected assets are unchanged. The optional logo animation and CRM follow-up screen were left out.
- The existing chapter ruler and same-page image viewer support the eight chapters. Full-height website exports load after the viewer opens and can be scrolled at actual size. The Fleet overview displays at its native size or smaller.
- Lint, typecheck and an isolated production build passed. Chromium checked 320, 390, 768, 1024 and 1440px, including desktop and mobile visual review, keyboard navigation, reduced motion, viewer focus restoration, deferred full-size image requests and horizontal overflow. HomePro and Leep Ring lightbox smoke checks passed, and radio playback persisted through three route round trips.
- Owner visual approval and Safari or physical-device review remain pending. The route is marked noindex for private review. No public deployment occurred.

## First refinement checkpoint

- Reuses HomePro’s overview grid and metadata styles. The compact ecosystem diagram gives the parent website and direct quote entry priority, identifies Cleaning Services as outside the design scope, and labels the central CRM flow as intended.
- Website hero previews use comparable 16:9 containers. The Fleet preview crops the first 250 × 141 pixels of the supplied homepage without upscaling. The full 250 × 2,048 export and the other full-length websites load on demand in the shared viewer. The approved 16:9 project cover is unchanged.
- The quotation comparison numbers the original Pressure Washing screens 01–04 and the revised form 01. Following the redesign, the team reported an increase in quotation requests. Exact conversion metrics are unavailable.
- Five Colour Ribbon tabs show the supplied SVG logos, matching HTML button specimens, approved copyable HEX values and locally hosted Figtree and Special Gothic Expanded One. CRM shows Figtree only. The original transparent brand loader is a separate, visibility-controlled exhibit with the supplied poster fallback.
- Verified in desktop and mobile-emulated Chromium at 320, 390, 768, 1024 and 1440px. Checks covered keyboard tabs, the clipboard, font and SVG loading, loader playback and reduced motion, deferred full-size imagery, viewer zoom and focus return, and radio continuity on three navigation round trips. Lint, typecheck and isolated production build passed. Fleet is limited by the native 250px asset. Safari, physical-device checks and owner approval remain pending.

## Second visual refinement · awaiting owner review

- Prose, notes and lists align to the Cleaning Group content rail. The quotation comparison uses a 60/40 grid on tablet and desktop, with matching first steps and a single-step panel that ends at the second row of Before screenshots. It stacks on mobile. The existing viewer opens the original screenshots.
- Impact & Learnings follows the Leep Ring outcomes and feedback treatments. The figures describe project deliverables, steps in the supplied Pressure Washing design, and months of website design. Faster delivery is based on my recollection, and the enquiry outcome remains qualitative.
- The updated Fleet and Pressure logo SVGs sit directly on the portfolio background. The Fleet buttons follow the replacement reference. Desktop swatches use a 40/20/20/20 accent-first ribbon. The original loader is shown once in a 16:9 exhibit between Context and Service Discovery.
- The replacement Fleet hero and full-page website export are missing from the available files. The old 250px-wide preview and full-page export are no longer shown. Fleet remains in the ecosystem diagram.
- Lint, typecheck and production build passed. Chromium checked 320, 390, 768, 1024 and 1440px, including alignment, loaded screenshots, keyboard image viewing and focus return, all brand tabs and clipboard actions, and visibility-based and reduced-motion loader playback.

## Fleet artwork and brand selector final pass

- The supplied Fleet hero and complete design are published as uncropped WebP assets. The 1920 × 1492 hero sits within the shared 16:9 frame. The 1800 × 14352 full page loads inside the existing viewer on activation, with actual-size zoom.
- The Design system heading shares a divided header row with the five brand tabs on desktop. Tabs wrap below the heading at narrow widths and keep keyboard selection. The current brand has a black fill and white label.
- The full-width loader uses a shallower 7:3 frame with 40–64px of space above it. Chromium verified all five widths, Fleet lazy loading and viewer focus restoration, tab selection, clipboard copying and loader playback. Lint, typecheck and production build passed.

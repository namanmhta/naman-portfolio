# Initial Ponytail audit

The portfolio serves a static Next.js homepage and a HomePro case study. The expected workload is a visitor browsing the portfolio with occasional route transitions, including long reading sessions on mobile. This audit followed the two live routes and their shared shell, routing and keyboard controls, animation subscriptions, chapter controls, image pipeline, local Geist fonts, CSS Modules and tokens, React boundaries, metadata, dependencies, asset inventory and build configuration.

The root layout and case content are server-rendered. Small client components own Lenis, nav, rulers and edge blur. The default framework error paths apply, and there is no app-owned loader or backend submission path. Scroll subscriptions have cleanup paths. The image workflow keeps product screenshots lazy, chooses explicit responsive variants and preloads the case hero. The deployed package list has four direct product dependencies plus Lenis. The local build chunk directory occupied about 704 KiB on disk before this documentation pass. That figure includes shared chunks and is not per-route network transfer.

## P0

No critical issue reproduced in the local paths reviewed. This was not a penetration test or deployment clearance review.

## P1

1. **The cache expiry boundary can still make a return trip cold** (`src/app/site-navigation.tsx:128–158`). The foreground check asks Next to refresh the peer route while keeping the existing 300-second cache policy. A click at the exact boundary still triggered a request in both five-minute samples. Keep the existing mitigation. Before changing it, capture an authenticated hosted waterfall around expiry and on resume. Only tune the background scheduling if the waterfall shows a recurring user-visible gap. This avoids additional requests or history regressions without evidence. Verify under a throttled network, with Data Saver, Back and Forward, and repeated click and keyboard returns. Deferred to M05 hosted QA because the hosted slowdown has not been independently reproduced.

## P2

2. **Route and shortcut regression checks live outside the repo** (`package.json` scripts, `src/app/site-navigation.tsx:162–211`, `src/app/work/_components/chapter-index.tsx:41–50`). Local scripts previously verified history, focus and idle returns. A clean checkout provides lint, types and build, with no command that runs those interaction assertions. When changing either flow, preserve one narrow browser smoke test with the existing browser tooling if available. This makes focus and hash regressions repeatable. Keep CI and browser installation separate unless there is a concrete need. Verify the smoke test catches incorrect focus or an unexpected document reload. Deferred to the next M05 navigation change.
3. **Smooth scrolling invokes two update paths** (`src/app/site-navigation.tsx:94–113`, `src/app/viewport-edge-blur.tsx:40–53`). Lenis emits while native scroll events are also subscribed. Nav cancels pending animation frames and the blur guards CSS writes, but both paths can still execute reads or calculations. Profile sustained wheel and native keyboard scroll before consolidating. If the cost is material, use one scheduled update for each frame and retain the native route for scrolling without Lenis. The benefit would be fewer main-thread updates. Risks include an extra frame of motion lag or lost keyboard and touch updates. Compare traces and visual alignment under wheel, keyboard, touch, route changes and reduced motion. Deferred to M09 profiling.
4. **Preview indexing metadata is not an access boundary** (`src/app/work/homepro/page.tsx:9–15`, `public/media/homepro/`). The current review is gated by the Cloud preview and the route adds noindex. A public deployment of this tree would still serve the linked route and public exhibit URLs. Keep preview access restricted and verify anonymous route and asset access against the intended release scope before publishing. This prevents accidental release. Taking the exhibits out of scope prematurely would break private review, so defer the release decision to M10 and verify both anonymous and authorized access.

## P3

5. **Unreferenced logo delivery file and manifest entry** (`public/media/homepro/logo.webp`, `src/app/work/homepro/media.ts:31`). The current renderer uses the supplied hero and no standalone logo. The logo remains in the manifest and public folder. Drop the unused export and entry after confirming no external review links use it. This saves a small asset and the misleading entry. Verify the production page and the case asset ledger. Deferred to M05 asset cleanup.

## Navigation evidence

The preceding investigation reproduced the five-minute Next.js 16.5.1 cache miss and isolated the slow-network wait with T0–T6 marks. At 800 ms simulated latency, router dispatch took 2.7 ms before and 1.6 ms after. Home commit took 886.9 ms before and 31.9 ms after the background refresh completed. Turning Lenis off in the diagnostic build still produced the miss. Real elapsed 0/3/5/10-minute commit times were 48.6/131.1/43.5/79.7 ms before and 43.8/49.3/41.1/56.4 ms after. The five-minute sample remained cold in both builds. Development runs were slower, and the authenticated hosted incident remains unverified. A separate heap snapshot isolated detached Chromium DOM retained by lazy automatic image sizes. Explicit sizes eliminated those detached roots in the 12-round-trip check.

The existing verified fixes stand. This workflow pass does not rerun the full idle experiment or change the runtime. Use the measured baseline when changing navigation. Field performance, other browser engines, physical-device motion and external links were outside the initial audit.

**Verdict:** Continue M05. Prioritize authenticated return-navigation QA and carry forward the release access check.

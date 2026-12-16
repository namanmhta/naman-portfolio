# Naman Mehta portfolio · Master workspace

| File | Role |
|---|---|
| AGENTS.md | Codex operating instructions |
| MASTER_SPEC.md | Approved design and technical authority, sitemap, acceptance, shared case template and future scope |
| CONTENT.md | Homepage, general copy and short summaries |
| PROJECT_STATUS.md | Milestone tracker, decisions requiring evidence and release state |
| README.md | Workspace and repository handoff |

## Workspaces and file flow

Use this Work conversation for the complete site and homepage. In each dedicated case conversation, attach the latest MASTER_SPEC.md and the relevant permitted source material and Figma links. Ask for the shared template and one consolidated file named HOMEPRO.md, LEEP_RING.md or CLEANING_GROUP.md. Confirm ownership before drafting and verify permissions before publication. Review the output centrally for compliance and put approved files under case-studies/ in the repo. Use the Git commit to sync the five current master files and approved case files across chats and Codex.


## Setup and run

M04 provides the professional homepage at `/` and the shared editorial styles. The target domain is `namanmehta.me`. Run the commands below from the repository root using Node.js 24.22.3 (see `.nvmrc`) and npm 11.19.1. Setup requires no provider credentials.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` from the machine running Next.js. In Codex Cloud, that address is local to the cloud machine.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

`npm run typecheck` generates Next.js route types before running TypeScript. Stop the dev server before starting the production build on the same port.

## Shared styles

- `src/styles/tokens.css` defines the palette, typography, spacing, grid and focus tokens.
- `src/styles/editorial.module.css` provides container, grid, rule and typography classes.
- `src/styles/globals.css` applies the base typography, link states and keyboard focus treatment.
- `src/app/` contains the semantic shell, the professional homepage and its keyboard navigation. Geist and Geist Mono are served locally from the locked `geist` package.

## Portfolio images

Keep approved source artwork outside the repository. Generate a WebP delivery asset from the source using Sharp, already resolved by the Next.js lockfile.

```sh
node scripts/optimize-image.mjs /path/to/approved-source.png src/assets/project-cover.webp 2560 90
```

The optional numbers are the maximum width in pixels and WebP quality. The script preserves aspect ratio and transparency and avoids enlargement. Check text and charts at display size and zoom, and reuse an existing optimized WebP when it already meets the visual and size requirements. Leave SVG vectors as SVG.

Use a static import for a shared hero or cover so Next.js fingerprints the source. Use `next/image`, intrinsic dimensions or a reserved aspect ratio, and explicit layout-aware `sizes` for lazy screenshots and covers. The explicit sizes avoid the detached-page retention reproduced in Chromium with lazy `sizes="auto"`. Preload the primary case-study hero only. For public exhibit files, use a new filename when replacing an export so browsers and the image optimizer fetch the revision.

## Deploy after P0 approval

Use an approved GitHub connection and Vercel project. Run production build and check a protected preview where needed. Verify links, mobile layout, accessibility, privacy, résumé download and SEO. After release approval, promote the verified build and immediately smoke-test the public URL. Record commit, URL and rollback target. Add the preferred domain only after ownership is verified and DNS records are available. A verified provider URL can serve the approved first release.

[Vercel environments](https://vercel.com/docs/deployments/environments)

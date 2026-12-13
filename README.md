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

M03 provides the portfolio shell at `/` and the shared editorial styles. The target domain is `namanmehta.me`. Run the commands below from the repository root using Node.js 24.22.3 (see `.nvmrc`) and npm 11.19.1. Setup requires no provider credentials.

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
- `src/app/` contains the semantic shell and the single identity page. Geist and Geist Mono are served locally from the locked `geist` package.

## Deploy after P0 approval

Use an approved GitHub connection and Vercel project. Run production build and check a protected preview where needed. Verify links, mobile layout, accessibility, privacy, résumé download and SEO. After release approval, promote the verified build and immediately smoke-test the public URL. Record commit, URL and rollback target. Add the preferred domain only after ownership is verified and DNS records are available. A verified provider URL can serve the approved first release.

[Vercel environments](https://vercel.com/docs/deployments/environments)

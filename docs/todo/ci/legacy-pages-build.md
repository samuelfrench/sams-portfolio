---
title: "Route legacy Pages builds through an explicit workflow"
status: waiting-sam
area: ci
due: null
updated: 2026-12-01
owner: sam
brief: "The legacy GitHub Pages build still runs on every main push. Switching its source requires the repository’s publishing setting."
refs:
  - ".github/workflows/fly-deploy.yml"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 8-12, on 2026-12-01. -->
## Deploy trigger

- [x] 2026-11-04: `.github/workflows/fly-deploy.yml` push trigger now has `paths-ignore` (`**/*.md`, `docs/**`, `TODO*`), so docs-only pushes no longer run the Fly deploy. When a commit adds another non-shipping path, extend that list in the same commit. Filter commit `cbc0101` ran deploy `41957223025`: success; `https://sams-portfolio.fly.dev` returned HTTP 200 afterwards. Docs-only commits after `cbc0101` must show no deploy run; if one appears, the filter is broken.
- [ ] GitHub Pages (legacy branch build from `main` `/`, served at `https://samuelfrench.github.io/sams-portfolio/`) still runs the GitHub-managed `pages-build-deployment` on every push to `main`, including docs-only pushes; `paths-ignore` cannot filter it (observed: run `32962339402` for docs commit `406ea28`). Canonical site is `sams-portfolio.fly.dev`. Fix: switch Pages to a workflow build with the same `paths-ignore`, or disable Pages if the github.io copy has no traffic (check GA4/GSC first). Not done 2026-11-04.

December 1: the Pages API still returns build type `legacy`, branch `main`, path `/`, and status `built`. The November 5 docs-only push `2f46599` did start Pages and skipped Fly. GA4 property `551683979` returned an empty host session breakdown for November 1–28. The current authenticated Search Console profiles expose neither portfolio hostname, so legacy URL impressions are unverified. The source adds a canonical URI pointing at Fly. Keep serving legacy Pages until the repository settings are changed. The preferred owner action is to select GitHub Actions as the Pages source and use a workflow that publishes only the app artifacts, with code/assets changes as its trigger.

Both Fly v28 and the existing Pages copy served the new canonical pointing at Fly. Both code-triggered builds passed. The closeout branch holds verified TODO edits while the legacy trigger is active. A workflow ready to install after the settings change is in `~/Documents/todo-cleanup-20261130/sams-portfolio/pages.yml`. After installation, verify the workflow with a single app-artifact build, then use a docs-only push to prove it skips both deploys.

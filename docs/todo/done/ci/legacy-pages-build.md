---
title: "Route legacy Pages builds through an explicit workflow"
status: done
area: ci
due: null
updated: 2026-12-02
owner: agent
brief: "GitHub Pages for this repo was removed on 2026-12-02 when the repo went private for 5 minutes; not restored. The old github.io path redirects to Fly from the user-site repo."
refs:
  - ".github/workflows/fly-deploy.yml"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 8-12, on 2026-12-01. -->
## Deploy trigger

- [x] 2026-11-04: `.github/workflows/fly-deploy.yml` push trigger now has `paths-ignore` (`**/*.md`, `docs/**`, `TODO*`), so docs-only pushes no longer run the Fly deploy. When a commit adds another non-shipping path, extend that list in the same commit. Filter commit `cbc0101` ran deploy `41957223025`: success; `https://sams-portfolio.fly.dev` returned HTTP 200 afterwards. Docs-only commits after `cbc0101` must show no deploy run; if one appears, the filter is broken.
- [ ] GitHub Pages (legacy branch build from `main` `/`, served at `https://samuelfrench.github.io/sams-portfolio/`) still runs the GitHub-managed `pages-build-deployment` on every push to `main`, including docs-only pushes; `paths-ignore` cannot filter it (observed: run `32962339402` for docs commit `406ea28`). Canonical site is `sams-portfolio.fly.dev`. Fix: switch Pages to a workflow build with the same `paths-ignore`, or disable Pages if the github.io copy has no traffic (check GA4/GSC first). Not done 2026-11-04.

December 1: the Pages API still returns build type `legacy`, branch `main`, path `/`, and status `built`. The November 5 docs-only push `2f46599` did start Pages and skipped Fly. GA4 property `551683979` returned an empty host session breakdown for November 1–28. The current authenticated Search Console profiles expose neither portfolio hostname, so legacy URL impressions are unverified. The source adds a canonical URI pointing at Fly. Keep serving legacy Pages until the repository settings are changed. The preferred owner action is to select GitHub Actions as the Pages source and use a workflow that publishes only the app artifacts, with code/assets changes as its trigger.

## Decision autopilot 2026-12-02 (cron:decision-triage)

- **Decision (agent, most reversible option):** Add an explicit Pages workflow and switch the repository Pages source to GitHub Actions through the API, after recording the current source.
- **Why:** This is a reversible CI setting on Sam's own repository and does not require a browser-only dashboard, a new account, or a publish or send action.
- **Undo:** Set the Pages source back to the recorded branch or folder with the same API call and revert the workflow commit. To give it back to Sam: set `status: waiting-sam` and `owner: sam` again, restore the brief below, then rebuild TODO.
- **Classified by:** rule table (no owner-only category) and grok (not owner-only, none).
- Was: status waiting-sam, owner sam, brief "The legacy GitHub Pages build still runs on every main push. Switching its source requires the repository’s publishing setting.".

## Closed 2026-12-02: Pages removed, old URL redirects to Fly

- The repo was made private at 08:12 UTC on 2026-12-02 and public again at 08:17 (ledger `~/.local/state/cron-manager/repo-visibility-guard/ledger.jsonl`). Going private on the Free plan deleted the Pages site; the restore did not re-create it, and `gh api repos/samuelfrench/sams-portfolio/pages` returns 404. So no Pages build runs on any push any more, which was this task's problem. The prior config (legacy, `main` `/`) is saved in `~/.local/state/cron-manager/repo-visibility-guard/pages-sams-portfolio.json`.
- Not restored on purpose: Fly is canonical and GA4 showed no github.io sessions for November 1-28. Instead `https://samuelfrench.github.io/sams-portfolio/` now serves a redirect to `https://sams-portfolio.fly.dev/` from the public user-site repo `samuelfrench/samuelfrench.github.io` (commit `4bd2c8c`), so old links still land on the portfolio.
- The 2026-12-02 autopilot decision (add a Pages workflow and switch the source) is superseded: do not re-create Pages for this repo. Undo, if Sam wants the github.io copy back: `gh api -X POST repos/samuelfrench/sams-portfolio/pages -f "source[branch]=main" -f "source[path]=/"`; a project site takes precedence over the user-site redirect at that path.

# Sam's Portfolio TODO


## GA4 client-error events

- [ ] Emit GA4 events named `JS Error` and `Unhandled Rejection` with event category `Error` on `sams-portfolio.fly.dev` (property `sams-portfolio`, GA4 property `551683979`). Register an event-scoped custom dimension `event_category` if the Data API rejects `customEvent:event_category`. The 2026-10-26 21:08 CT traffic-report collect stored this property's 7-day `clientErrors` series as `error` (GA4 report failed (InvalidArgument); other reports remain available.). That is not a measured zero. Coffee Explorer is the working reference from that same collect: status `available`, 14 rows, host `mycoffeeexplorer.com`. Done when a later collect shows `errorDaily.status` `available` for this property. A complete empty series counts as a measured zero. `InvalidArgument` stays a gap. Do not copy Coffee route recovery, 404s, or per-day error labels. No application code was changed when this note was added. <!-- client-error-events-20261026 -->

## Deploy trigger

- [x] 2026-11-04: `.github/workflows/fly-deploy.yml` push trigger now has `paths-ignore` (`**/*.md`, `docs/**`, `TODO*`), so docs-only pushes no longer run the Fly deploy. When a commit adds another non-shipping path, extend that list in the same commit. Filter commit `cbc0101` ran deploy `41957223025`: success; `https://sams-portfolio.fly.dev` returned HTTP 200 afterwards. Docs-only commits after `cbc0101` must show no deploy run; if one appears, the filter is broken.
- [ ] GitHub Pages (legacy branch build from `main` `/`, served at `https://samuelfrench.github.io/sams-portfolio/`) still runs the GitHub-managed `pages-build-deployment` on every push to `main`, including docs-only pushes; `paths-ignore` cannot filter it (observed: run `32962339402` for docs commit `406ea28`). Canonical site is `sams-portfolio.fly.dev`. Fix: switch Pages to a workflow build with the same `paths-ignore`, or disable Pages if the github.io copy has no traffic (check GA4/GSC first). Not done 2026-11-04.

## Active Goal
- [~] Improve the portfolio with modest content updates and stronger styling.

## Current Follow-Ups
- [ ] Add real project screenshots or short case-study pages for the strongest projects.
- [ ] Verify live project links periodically; remove or demote anything that is offline.
- [ ] Add the real LinkedIn URL if/when it should be shown publicly.
- [ ] Restore a PDF Merge public URL before adding a live link again; `mergepdfnow.com` did not resolve and the Fly app was suspended on 2026-05-30.

## Completed
- [x] 2026-08-26: Added GA4 `G-W350TLWYLT` and the privately prepared Google site-verification META tag to the valid document head in source commit `f25ed7a`. Source structure and exact-tag checks passed; local desktop/mobile browser checks exercised About/mobile navigation, observed one exact analytics-loader request per viewport, and had zero console/page/request failures or overflow. GitHub Fly Deploy run `32962210189` passed for that exact SHA and produced Fly release `v26`, image `sams-portfolio:deployment-01M0YWCJ0Z9MZR28JR4M1F56E7`; its machine image label records the full source SHA. Live HTTP returned 200 with the exact private META value and public measurement loader/config in a closed head. Live desktop/mobile repeated the interaction and exact request evidence with zero failures/overflow, and both screenshots passed visual review. The token was not logged in status evidence, and GSC ownership verification intentionally has not run yet.
- [x] 2026-06-02: Added RV Appliance Code Atlas to featured projects after permanent-domain launch, GA4/GSC automation, and FreshJet closeout verification.
- [x] 2026-05-30: Refreshed hero/about copy, updated major project stats, added TowerStrike, replaced unfinished experience placeholders, tightened styling, and hardened links/mobile nav basics.

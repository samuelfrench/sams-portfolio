---
title: "Periodically verify project destination links"
status: done
area: infra
due: null
updated: 2026-12-28
owner: agent
brief: "The weekly check is paused. The portfolio has 29 cards and 24 project links."
refs:
  - "index.html"
  - "scripts/check-project-links.py"
test: "node scripts/todo/build.mjs --check"
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 18-18, on 2026-12-01. -->
- [ ] Verify live project links periodically; remove or demote anything that is offline.

December 1 direct check: all 28 existing project card links returned HTTP 200, including imgstopdf.com. The audited URLs are in the dated private `sams-portfolio/links-before.json`. The proposed weekly local cron runs the standard-library checker against links published on Fly and alerts on HTTP failures and host changes.

December 2 repo-privacy follow-up: Sam made 32 repos private on 2026-12-02 (allowlist `~/.config/repo-visibility/public-allowlist.json`), so five card links returned anonymous HTTP 404: GitHub for Verbal Direction, Zoom Auto, Claude Indicator, Business Plan Refiner and RV Appliance Code Atlas. All five were removed from `index.html`; RV Appliance Code Atlas keeps its Live Site link, and the four cards left without links drop the empty `project-links` block, matching TowerStrike and PDF Merge. The remaining GitHub links (freddys-game, sams-cactus-garden, profile) are allowlisted public repos and returned 200. Never fix a link to a private repo by making the repo public; remove or replace the link. A monitor should also flag any `github.com/samuelfrench/<repo>` link whose repo is not on the allowlist.

## December 14 audit diagnosis — accepted retirement

The natural `cron:sams-portfolio-links` run finished at `2026-12-14T12:20:04.410356+00:00` with exit 1. Its native log, `/home/sam/.local/state/sams-portfolio-links/cron.log`, reports 23 destinations: 22 returned HTTP 200 on the original host; only `https://imgstopdf.com` failed with `URLError`. A bounded diagnostic using the installed `/usr/bin/python3` and the checker's User-Agent reproduced `gaierror(-2, 'Name or service not known')` and `URLError: [Errno -2] Name or service not known`. This was a targeted read, not a replay of the scheduled audit.

The failure follows Sam's explicit November 5 decision to let `imgstopdf.com` and `mergepdfnow.com` lapse on December 11 and clean up afterwards. Authority is recorded in `/home/sam/claude-workspace/portfolio-watch/docs/todo/done/billing/domain-autorenew-off.md`; retirement work remains owned by `/home/sam/claude-workspace/portfolio-watch/docs/todo/infra/retire-pdf-tool-sites-after-lapse.md`. This repository already records that decision in `docs/todo/done/content/pdf-merge-public-link.md`. The Image to PDF card still links to the expired domain at `index.html:774`; the checker correctly reports that published destination as unavailable.

Disposition: `owner-hold`, following the repair worker's explicit rule for failures directly caused by a person's decision. Preserve nonrenewal; do not renew the domain, restore DNS, reactivate the retired site, substitute its Fly alias, suppress the failing check, or change the audit's schedule. This status records an existing decision, not a new request for credentials or payment. Removing the obsolete portfolio link is ordinary presentation cleanup and does not require renewal; it was left unchanged in this diagnosis-only disposition.

Installed route checked: user crontab line 267 runs at `20 6 * * 1`, from `/home/sam/claude-workspace/sams-portfolio`, through `explorer-pipeline/automation/cron_entry.py` with state directory `/home/sam/.local/state/sams-portfolio-links`, then `timeout --signal=TERM --kill-after=15s 140s /usr/bin/python3 scripts/check-project-links.py`. Installed source and this worktree match at diagnosis revision `47ce7524e7d1dae22168a7bdde8131410ba3ee12`. No STOP or breaker file was present in the lane state directory. No provider settings, resource limits, schedules, services or remote account state changed. No job replay or deployment was performed; a successful subsequent natural run is unverified.

Resume from this task if the hold or task changes: reconcile the Image to PDF card with the accepted retirement, run the instrumentation and generated-TODO checks, and use the existing Fly deployment path if `index.html` changes. Keep domain restoration and destructive resource cleanup outside this task. Retained diagnosis: `/home/sam/.local/state/headroom-repair/runs/20261214T123240.838733Z`. The Headroom repair runner should stop repeat diagnosis of this incident while this waiting-sam record is unchanged.

## Decision autopilot 2026-12-15 (cron:decision-triage)

- **Decision (agent, most reversible option):** Run the periodic destination-link audit and report imgstopdf.com's lapse while preserving Sam's nonrenewal decision without renewing the domain or changing account settings.
- **Why:** Read-only link verification and reporting are agent work, and preserving the existing nonrenewal decision requires no new owner action.
- **Undo:** Disable or revert the link-monitor change and remove its scheduled check; the audit itself changes no external state. To give it back to Sam: set `status: waiting-sam` and `owner: sam` again, restore the brief below, then rebuild TODO.
- **Classified by:** rule table (no owner-only category) and deepseek (not owner-only, none).
- Was: status waiting-sam, owner sam, brief "The audit reports imgstopdf.com's accepted domain lapse; preserve Sam's November 5 nonrenewal decision.".

## December 21

The audit found one broken destination among 23 links. The Image to PDF domain is retired, so the project card has been removed. The weekly check still visits every listed project. Run `python3 scripts/check-project-links.py` after deployment and verify all 22 remaining links.

### December 21 result
Fly deployed 8675032. The served HTML matched the release. At 390 and 1440 pixels the page showed all 22 links with no overflow or console errors. The installed weekly audit ran after deployment and recorded 22 working destinations and exit 0. At the next scheduled check, investigate any failed destination before changing a link.

## December 25

Eleven sites were added, so the published page now has 33 project links. The checker reads them from the page and needs no separate list. Five runs were made that day. Four passed 33 of 33, and one reported a single failed link that was not identified. The checker makes one attempt per link with a 16 second limit, so rerun it once before treating a lone failure as an outage.

## December 25 (domain move)

The checker on the refresh branch reads the page from `https://samfrenchventures.com/`. The refreshed page adds a PDF Merge link and drops the AI Job Scheduler link.

## December 25 (six sites closing)

Sam is closing ModelSieve, Chicken Explorer, AI Christmas Gift Finder, DevToolbox, Mushroom Explorer and RV Appliance Code Atlas. Their six cards and screenshots were removed before the sites go offline. The page now has 31 cards and 27 project links. DevTools AI is a different app and stays.

## December 26 (AI Job Scheduler closed)

Sam approved closing AI Job Scheduler (decision item 46), and its app is deleted. Its card and screenshot were removed, as was done for the six sites. The card had no link, so the page still has 27 project links and now has 30 cards.

## December 27

The weekly check has been paused since December 25. The December 28 reminder was stale. The script is still available if the schedule resumes.

Beer Explorer and PDF Merge are offline. Both cards keep their descriptions and screenshots. Removing the two Live Site links leaves 30 cards and 25 project links.

## December 28

Removed a retired tool’s card, link and screenshot. All 29 remaining cards match the previous page, with 24 project links.

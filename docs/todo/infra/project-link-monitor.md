---
title: "Periodically verify project destination links"
status: next
area: infra
due: null
updated: 2026-12-02
owner: agent
brief: "Audit existing outbound project links and record availability changes."
refs:
  - "index.html"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 18-18, on 2026-12-01. -->
- [ ] Verify live project links periodically; remove or demote anything that is offline.

December 1 direct check: all 28 existing project card links returned HTTP 200, including imgstopdf.com. The audited URLs are in the dated private `sams-portfolio/links-before.json`. The proposed weekly local cron runs the standard-library checker against links published on Fly and alerts on HTTP failures and host changes.

December 2 repo-privacy follow-up: Sam made 32 repos private on 2026-12-02 (allowlist `~/.config/repo-visibility/public-allowlist.json`), so five card links returned anonymous HTTP 404: GitHub for Verbal Direction, Zoom Auto, Claude Indicator, Business Plan Refiner and RV Appliance Code Atlas. All five were removed from `index.html`; RV Appliance Code Atlas keeps its Live Site link, and the four cards left without links drop the empty `project-links` block, matching TowerStrike and PDF Merge. The remaining GitHub links (freddys-game, sams-cactus-garden, profile) are allowlisted public repos and returned 200. Never fix a link to a private repo by making the repo public; remove or replace the link. A monitor should also flag any `github.com/samuelfrench/<repo>` link whose repo is not on the allowlist.

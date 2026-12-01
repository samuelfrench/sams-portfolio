---
title: "Periodically verify project destination links"
status: scheduled
area: infra
due: 2026-12-07
updated: 2026-12-01
owner: agent
brief: "Check the first natural weekly run on December 7 at 06:20 CT."
refs:
  - "index.html"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 18-18, on 2026-12-01. -->
- [ ] Verify live project links periodically; remove or demote anything that is offline.

December 1 direct check: all 28 existing project card links returned HTTP 200, including imgstopdf.com. The audited URLs are in the dated private `sams-portfolio/links-before.json`. The registered weekly local cron runs the standard-library checker against links published on Fly and alerts on HTTP failures and host changes.

Installed `cron:sams-portfolio-links` for Mondays at 06:20 CT and verified the enabled row under the correct project in Cron Manager. Manual audited run passed all 28 links. The natural December 7 run is still pending. The shared cron wrapper holds a lock and watches `~/.local/state/sams-portfolio-links/STOP`. Logs append privately to `cron.log`; exits are recorded through `cronrun-record`. Runtime is bounded to 140 seconds with a 15-second kill grace. A failed request or host change exits 1 and is available to the existing incident watcher. No live editing occurs in the job.

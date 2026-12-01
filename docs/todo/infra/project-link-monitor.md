---
title: "Periodically verify project destination links"
status: next
area: infra
due: null
updated: 2026-12-01
owner: agent
brief: "Audit existing outbound project links and record availability changes."
refs:
  - "index.html"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 18-18, on 2026-12-01. -->
- [ ] Verify live project links periodically; remove or demote anything that is offline.

December 1 direct check: all 28 existing project card links returned HTTP 200, including imgstopdf.com. The audited URLs are in the dated private `sams-portfolio/links-before.json`. The proposed weekly local cron runs the standard-library checker against links published on Fly and alerts on HTTP failures and host changes.

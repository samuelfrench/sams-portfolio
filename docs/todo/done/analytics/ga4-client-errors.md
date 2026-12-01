---
title: "Report browser errors to GA4"
status: done
area: analytics
due: null
updated: 2026-12-01
owner: agent
brief: "Fly v28 serves both listeners and the exact-host historical collector is available."
refs:
  - "index.html"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 4-7, on 2026-12-01. -->
## GA4 client-error events

- [x] Emit GA4 events named `JS Error` and `Unhandled Rejection` with event category `Error` on `sams-portfolio.fly.dev` (property `sams-portfolio`, GA4 property `551683979`). Register an event-scoped custom dimension `event_category` if the Data API rejects `customEvent:event_category`. The 2026-10-26 21:08 CT traffic-report collect stored this property's 7-day `clientErrors` series as `error` (GA4 report failed (InvalidArgument); other reports remain available.). That is not a measured zero. Coffee Explorer is the working reference from that same collect: status `available`, 14 rows, host `mycoffeeexplorer.com`. Done when a later collect shows `errorDaily.status` `available` for this property. A complete empty series counts as a measured zero. `InvalidArgument` stays a gap. Do not copy Coffee route recovery, 404s, or per-day error labels. No application code was changed when this note was added. <!-- client-error-events-20261026 -->

The two listeners attach on the canonical Fly hostname and omit private exception contents. The authentic GA4 exact-host November 23–29 report was available with zero rows before these listeners. The provider query uses the standard event name and hostname, so a custom dimension is unnecessary. Release and browser proof are pending.

Fly v28 at `380b442` serves the exact app HTML. Chromium at 390px and 1280px queued both named events and omitted exception contents. All third-party requests were intercepted. The provider result predates Fly v28 and establishes the read path. Actual post-release collection remains unmeasured.

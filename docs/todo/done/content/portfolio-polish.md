---
title: "Refresh the portfolio’s featured project presentation"
status: done
area: content
due: null
updated: 2026-12-01
owner: agent
brief: "The featured cards now show real work and preserve shareable section URLs."
refs:
  - "index.html"
  - "styles.css"
test: null
---


<!-- Migrated verbatim from TODO.md @ 2f46599, lines 13-15, on 2026-12-01. -->
## Active Goal
- [x] Improve the portfolio with modest content updates and stronger styling.

The existing project grid now includes two real screenshots, with captions and attribution. Coffee and RV descriptions replace old launch counts with facts readers can verify on the linked products. Verify the combined app release on desktop and mobile before closing.

Native section links now preserve the target hash and the existing CSS-controlled scroll behavior. This also uses the site’s existing reduced-motion CSS.

Fly v28 at `380b442` served five exact static assets. Chromium at 390px and 1280px followed Projects to `#projects`, loaded both screenshot assets and reported zero page errors or horizontal overflow.

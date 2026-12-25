---
title: "Refresh the portfolio’s featured project presentation"
status: done
area: content
due: null
updated: 2026-12-25
owner: agent
brief: "Cards, pictures, copy and layout were refreshed and checked at five widths."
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

## December 25

The earlier grid and styling work was live on December 25 (5e033c7). The `portfolio-refresh-20261225` branch adds the rewritten copy, a How I use AI section, pictures on every card except TowerStrike, a larger Coffee Explorer card and a hero collage. It was checked in the Docker image in headless Chromium at 1440, 1024, 768, 390 and 360 pixels: no failed requests from the site, no sideways scrolling, every picture loaded and every navigation link worked. Deploying the branch and checking the live page is tracked in `docs/todo/infra/portfolio-refresh-deploy.md`.

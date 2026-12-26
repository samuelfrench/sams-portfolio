---
title: "List every business site in the portfolio"
status: done
area: content
due: null
updated: 2026-12-25
owner: agent
brief: "Eleven missing sites were added and all 37 cards were grouped. Live since December 25."
refs:
  - "index.html"
  - "styles.css"
  - "script.js"
test: "node --test scripts/check-instrumentation.test.mjs"
---

Sam asked on December 25 for the portfolio to list all of his businesses.

- Added cards for BBQ Explorer, Tea Explorer, Beer Explorer, Hot Sauce Explorer, Chopstick Compass, Toy & Trend Explorer, Chicken Explorer, Seed/Garden Explorer, How Much Is This Worth?, ModelSieve and Hand & Kin. The page now has 37 cards and 33 project links.
- Each description was written from the live site on December 25. Counts in the text were on the live site that day and will age. Recheck them against the sites when editing a card.
- The 11 screenshots are 900 by 510 WebP captures of the public home pages, taken without the seasonal overlay.
- Cards are grouped as Guides and directories, Tools and products, AI automation, and Games and experiments. The three summary boxes became four links that jump to the groups.
- Hand & Kin has not opened. Keep that wording until the site itself says otherwise.
- New cards have no source link, because their repos are private.
- Raw Honey Guide and AI Cigar Explorer had old counts. The Cigar card also listed recipes and mobile work that the live site does not have. Both now match the live sites.
- The card fade-in delay used to grow with every card. It now depends only on the column, so the last cards do not wait several seconds.

Later on December 25 six of these sites closed and their cards were removed. See `docs/todo/infra/project-link-monitor.md`.

The weekly link check reads the links from the published page, so it covers the new sites without a separate list.

## Result

Fly deployed 5e033c7, and the served HTML, CSS and script match the commit. In headless Chromium at 1440, 1024 and 390 pixels the live page showed all 37 cards and 13 images, with no horizontal overflow and working group links. The only console error came from the test itself, which blocks Google Analytics.

The link check passed 33 of 33 before the release. The first run after it reported one failed link without the test recording which one. Three more runs passed 33 of 33.

Left as they were: the Coffee, Honey and RV cards still describe those sites partly in terms of search traffic or revenue, and the Cigar card icon is a chocolate bar.

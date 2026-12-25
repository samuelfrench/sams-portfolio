---
title: "Deploy the portfolio refresh and check it live"
status: done
area: infra
due: null
updated: 2026-12-25
owner: agent
brief: "Ship the portfolio-refresh-20261225 branch, then check the redirects, the page and Analytics."
refs:
  - "index.html"
  - "nginx.conf"
  - "Dockerfile"
test: "node --test scripts/*.test.mjs"
---

The branch passed its tests, a local Docker build with curl checks on `Host` headers, and headless Chromium at five widths. Pushing `main` deploys through Fly.

After the deploy:

- `https://samfrenchventures.com/` returns 200 and the new page.
- `https://www.samfrenchventures.com/a?b=1` and `https://sams-portfolio.fly.dev/a?b=1` return 301 to `https://samfrenchventures.com/a?b=1`.
- `/robots.txt`, `/sitemap.xml` and a missing path (404) behave as they did locally.
- Check the page at desktop and phone widths, with the Analytics and ad hosts blocked.
- Run `python3 scripts/check-project-links.py`. It now reads the links from samfrenchventures.com.

**Result (2026-12-25, d78e575):** live. The apex returns 200; `www`, `sams-portfolio.fly.dev` and plain http redirect to it with the path kept; robots.txt, sitemap.xml and the 404 page behave. No page errors, broken images or sideways scroll at 1440 and 390 px. Google Analytics accepted a hit (204). All 33 project links return 200. The Analytics stream still names the old fly.dev address, which does not affect counting.

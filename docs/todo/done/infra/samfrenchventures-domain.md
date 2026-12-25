---
title: "samfrenchventures-domain: register and set up samfrenchventures.com"
status: done
area: infra
due: null
updated: 2026-12-25
owner: agent
brief: "Domain registered and serving the portfolio, with Fly certificates and no-mail records."
refs:
  - "nginx.conf"
  - "index.html"
test: "node --test scripts/*.test.mjs"
---

Sam asked on December 25 for samfrenchventures.com.

- Registered through Route 53 on 2026-12-25.
- Fly certificates cover the apex and `www`.
- No mail on this domain: null MX, SPF `-all` and DMARC reject.

The redirect from `www` and `sams-portfolio.fly.dev`, the canonical tags, robots.txt and sitemap.xml are on the `portfolio-refresh-20261225` branch. They take effect when that branch is deployed.

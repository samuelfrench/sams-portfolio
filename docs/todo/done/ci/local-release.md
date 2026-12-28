---
title: "Keep the site checks when Fly deployments stop"
status: done
area: ci
due: null
updated: 2026-12-27
owner: agent
brief: "Run the same site tests for either deployment target. Default to Fly until cutover."
refs:
  - ".github/workflows/fly-deploy.yml"
test: "node --test scripts/check-instrumentation.test.mjs"
---

Keep deployment credentials out of the local path. A local release needs separate verification on the serving host.

The workflow checks the site before it reads the target. An unset variable selects Fly. With `SITE_DEPLOY_TARGET=local`, the workflow skips both Fly steps. Unknown targets fail the job. The target and the live site remain unchanged.

The 3D Ninja Castle and Petting Zoo cards now use their samfrenchventures.com addresses. Both homepages and all eight files matched the existing releases over HTTPS. Desktop and touch checks passed before updating the links. Keep the old Fly addresses available for bookmarks.

The Live Site links for Sam’s Cactus Garden, Cosmic Hole and Civil War: Line of Battle use their respective subdomains on samfrenchventures.com. Check all three destinations over HTTPS on desktop and mobile before releasing the portfolio. Keep the existing Fly addresses available for bookmarks.

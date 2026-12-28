# Sam's Portfolio

Edit one task source under `docs/todo/` and regenerate `TODO.md` with `node scripts/todo/build.mjs`. Keep `docs/todo/index.json` in the same commit. The GitHub Pages history is in `docs/todo/done/ci/legacy-pages-build.md`.

For application changes, check the repository variable `SITE_DEPLOY_TARGET`. Fly deploys by default. With `local`, GitHub only tests the site. Release the tested commit from the serving host and verify the public files and www redirect before reporting it live.

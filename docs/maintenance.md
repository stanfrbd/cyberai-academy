# Maintenance and release

## Local checks

Use Node 24, the committed lockfile and npm ci. npm run dev rebuilds on edits. npm run preview serves the generated dist directory at http://127.0.0.1:4321/cyberai-academy/. The server binds to loopback. Use a static HTTP server, since the browser loads local JSON and JavaScript modules.

| Command | Purpose |
| --- | --- |
| npm run validate | Parse both locales, check IDs, join sources, enforce the budget and generate editor schemas |
| npm run translations | Run the same checks including parity |
| npm run duration | Print per-module budgets, text counts and a sensitivity calculation |
| npm run lint | Check source and test formatting with Prettier |
| npm run typecheck | TypeScript strict checks |
| npm test | Pure logic and Markdown security tests |
| npm run build | Render all localized pages with the configured prefix |
| npm run export | Build including the machine-readable dist/curriculum.json |
| npm run links | Check internal links, fragments and referenced static assets after building |
| npm run check | Run all local verification above in sequence without network calls |
| npm run e2e | Run the Chromium journeys and axe checks against a built default subpath |
| npm run external | Print source status and redirects, with transient retries |

Use `npx prettier --write src scripts tests` for formatting and rerun checks. In public/labs use `python3 -B -m unittest -v test_reference` and `python3 -B reference.py | diff expected.txt -` on a POSIX host. The fixture reader intentionally rejects unknown fields, missing evidence and cross-track lookups. Keep generated files and sensitive records out of public/.

## Release to GitHub Pages

1. An owner with Pages administration rights opens [Settings → Pages](https://github.com/stanfrbd/cyberai-academy/settings/pages). Under Build and deployment choose GitHub Actions as the source. Keep repository visibility unchanged.
2. Review sources, translated learning material, rights, validation results and pending PRs. Obtain human editorial sign-off before publishing substantial generated material. Merge reviewed changes to main via the usual protections.
3. In Actions → Academy check verify and deploy. Pull requests cannot deploy. If Pages was enabled after the merge, use Run workflow on main. The artifact is dist/. Only the deploy job has Pages write and OIDC permissions.
4. Follow the URL from the successful deployment. Confirm the repository root selects a language and load /en/, /fr/ and /fr/learn/m05/m05-l02/ under the repository prefix. Inspect fonts, the search for MCP, an assessment submission, progress on reload and the language toggle. Record the tested commit, URL and date in docs/project/VALIDATION.md.
5. For regressions, revert the responsible change with a reviewed pull request. Confirm prior progress still loads before releasing. Avoid rewriting Git history.

The monthly and manual External source review workflow records a job summary. Triage failed links and changed destinations, allowing for bot restrictions and outages. Never replace citations automatically. Dependabot checks npm and Actions monthly. Review release notes, integrity, scripts and licenses, keep actions pinned to audited release commits, and rerun both test suites after updates.

## Alternative static hosting

For a domain root, use `BASE_PATH=/ SITE_URL=https://academy.example npm run build` then `BASE_PATH=/ npm run links`. For another subdirectory, use the same path prefix for both commands, for example /training. SITE_URL is the origin only. Set both variables on the build step if using a custom domain on Pages. Serve the contents of dist/ at that prefix with directory index support, HTTPS and the headers described in architecture.md. Publish local assets and notices together. Users moving to a new origin should export progress first and import it there.

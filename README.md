# CyberAI Academy

**Applied AI for Defensive Cybersecurity**

Learn at your pace. Build real skills. Defend smarter.

[English](content/en/modules) · [Français](content/fr/modules) · [Contribute](CONTRIBUTING.md) · [Delivery report](docs/project/VALIDATION.md)

![Academy home in English](docs/screenshots/home.png)

Practice with synthetic alerts, review a proposed tool call or challenge an incident summary. Each core module ends in a transfer workshop and a short assessment. Start at any lesson or build a personal plan. Everything required runs in the browser, without an account, model subscription, telemetry or backend.

The core estimate is **24 h 56 min** across 11 modules. The separate 2 h 30 min capstone offers hunting, investigation and intelligence tracks. Optional local exercises and a cumulative quiz are additional. Progress is self-reported, shared across languages in this browser and exportable as JSON.

## Run locally

Use Node.js 24 and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open [English](http://127.0.0.1:4321/cyberai-academy/en/) or [Français](http://127.0.0.1:4321/cyberai-academy/fr/). The server rebuilds after edits. Refresh to see changes. To serve an existing build use `npm run preview`.

## Verify

```sh
npm run check
npx playwright install chromium
npm run e2e
(cd public/labs && python3 -B -m unittest -v test_reference)
```

Local tests prefer installed /usr/bin/chromium. Linux CI installs Chromium and system dependencies. Use `CAPTURE=1 npm run e2e` to refresh review images. Run `npm run external` separately to check public URLs when network access permits.

## Publish and reuse

`npm run build` generates dist/ for the /cyberai-academy/ prefix. Run `npm run pages` to refresh the checked-in site. CI verifies it against a fresh build. GitHub Pages publishes `main` from `/docs` after merge. See [maintenance](docs/maintenance.md) for activation, verification and alternative hosts. The generated curriculum.json contains both languages, Markdown bodies, quiz data and references. No database or proprietary service is required.

- [Architecture, scoring and state](docs/architecture.md)
- [Content guide](docs/content-authoring.md) and [translation workflow](docs/translation-guide.md)
- [Source policy](docs/source-policy.md) and [research notes](docs/project/RESEARCH.md)
- [Security](SECURITY.md) and [conduct](CODE_OF_CONDUCT.md)

Original software and original learning materials are [MIT licensed](LICENSE). Sources remain under their publishers’ terms. The static build includes notices.txt for bundled third-party assets and libraries.

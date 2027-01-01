# Intelligent Visualization

<!-- project-family:start -->
> **Project family:** [Web & Creative Apps](https://github.com/alvarovillalbaa#web-and-creative-apps) · **Area:** Visual documents
<!-- project-family:end -->

**One dataset, three ways to explain it.** Turn the same figures into a report, a slide or a practice question.

[Interactive example](docs/launch/index.html) · [Watch 30 seconds](docs/launch/demo.mp4) · [Five workflows](docs/launch/use-cases.md) · [Implementation notes](docs/browser-edition.md) · [Contribute](CONTRIBUTING.md) · [License](LICENSE)

[![Intelligent Visualization offline example showing quarterly revenue](docs/launch/preview.png)](docs/launch/demo.mp4)

### Try the example

Download [index.html](docs/launch/index.html) with **Download raw file** and open it locally. Select **Quarterly revenue**, then set **Format** to **Slide**. A slide leads with the change between the first and last quarter. Save the example as JSON to inspect the inputs and result. The film shows this standalone example. No login, installation or API key is required.

This browser exercise uses a short illustration. The full editor can send requests to server-side providers.

### Get started

From a clean source checkout with Node.js and npm, install the locked dependencies and start the browser edition at http://localhost:3000. Provider-backed generation has separate requirements.

```sh
npm ci && npm run dev
```

## Project reference

Intelligent Visualization is a Next.js + TypeScript application for creating interactive visual documents.

The platform supports exactly three primary visualization types:

- Courses
- Slide decks
- Reports

## Run the browser edition

Use `npm ci` and `npm run dev`, then open `http://localhost:3000`. There is no signup, database setup or demo login. The [browser edition decision](docs/browser-edition.md) covers data retention, compatibility and release checks.

The editor keeps one working batch in this browser's localStorage when available. Starting a new batch replaces the previous results. Start over clears the working draft. Download standalone HTML before clearing site data or working on another device. Applied edits are saved locally. If browser storage is blocked or full, keep the tab open and export your work.

File extraction, URL analysis, AI generation and HTML compilation still use request-scoped server processing. Configured AI and URL providers may receive the corresponding inputs. Keep provider keys server-side. The app does not give a guarantee of offline processing.

## What you can edit

- [Courses](docs/course-authoring.md) support content, practice and previews. [Download a Course](docs/course-export.md) as standalone HTML.
- Slides support text edits, isolated preview and HTML download. Generated slides retain their original ordering and theme. Checkpoints, hosted links, remote reviews, team management, analytics and lead collection belonged to the old workspace.
- [Reports](docs/report-authoring.md) support typed blocks, responsive layouts, [CSV import](docs/report-csv-import.md) and [HTML export](docs/report-export.md).

## Development

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Earlier local-provider tools, provider contracts and CI remain available for historical data and compatibility testing. They are separate from the editor's runtime. The dated checks below refer to the earlier implementation.

The [Report CSV checks](docs/results/2026/11-04/report-csv-import-checks.md)
passed all 176 focused cases on 4 November 2026. The separate
[normal quality CI](docs/results/2026/11-04/report-csv-import-normal-ci.md)
passed 474 tests, three local-provider checks, typecheck, export verification
and the production build; lint retains 16 warnings. This verifies the authored
local-provider flow and Chromium profiles, with hosted acceptance still open.

The separate [Course download/file checks](docs/results/2026/11-05/course-export-browser-checks.md)
accept four desktop/mobile-emulated identities across three executions: actual
local compilation, browser download, reopened learner interactions and 503 retry.
Generation uses authored responses. Three first-run passes were retained; the
desktop completion passed after correcting a documented Next development-font
boundary. Both failures remain preserved; no single four-pass run is claimed.

## License

MIT. See [LICENSE](LICENSE).

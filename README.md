# Playwright Automation

## Run tests locally

```powershell
npm test
npm run allure
npm run webTest
npm run fixturesTest
npm run fireFoxNewConfig
npm run APITest
```

## Run tests with GitHub Actions

- `.github/workflows/playwright-github.yml` runs the full test suite on GitHub-hosted
  runners without Azure Playwright.
- `.github/workflows/playwright.yml` runs with Azure Playwright and is available
  through manual workflow dispatch. It requires `AZURE_CREDENTIALS` and
  `PLAYWRIGHT_SERVICE_URL` repository secrets/variables.

## Run tests with Docker

Build the container image once:

```powershell
docker compose build
```

The Docker entrypoint accepts a script name and forwards remaining arguments to
the Playwright or npm command.

| Project script | Docker command | What it runs |
|---|---|---|
| `npm test` | `docker compose run --rm playwright-tests test` | `npm test -- <arguments>` |
| `npm run webTest` | `docker compose run --rm playwright-tests web` | `npm run webTest -- <arguments>` |
| `npm run fixturesTest` | `docker compose run --rm playwright-tests fixtures` | `npm run fixturesTest -- <arguments>` |
| `npm run APITest` | `docker compose run --rm playwright-tests api` | `npm run APITest -- <arguments>` |
| `npm run allure` | `docker compose run --rm playwright-tests allure` | `npm run allure -- <arguments>` |
| `npm run fireFoxNewConfig` | `docker compose run --rm playwright-tests firefox` | `npm run fireFoxNewConfig -- <arguments>` |
| All tests | `docker compose run --rm playwright-tests` | `npx playwright test` |

Run all tests explicitly:

```powershell
docker compose run --rm playwright-tests all
```

Examples using Playwright arguments:

```powershell
# Run one test file
docker compose run --rm playwright-tests test tests/llc.spec.js

# Run Web tests with two workers
docker compose run --rm playwright-tests web --workers 2

# Run API tests with Playwright list mode
docker compose run --rm playwright-tests api --list

# Run only Chromium
docker compose run --rm playwright-tests all --project=chromium

# Run using the Firefox configuration
docker compose run --rm playwright-tests firefox
```

Arguments are passed after the Docker suite name. For example:

```text
docker compose run --rm playwright-tests <suite> [playwright arguments...]
```

Supported suite names are:

- `all`
- `test`
- `web`
- `fixtures`
- `api`
- `allure`
- `firefox`

Reports and artifacts are written to these project folders:

- `playwright-report/`
- `reports/`
- `allure-results/`
- `allure-report/`
- `custom-report/`
- `test-results/`
- `blob-report/`

The first run may take longer while Docker downloads the Playwright base image.
The container includes Chromium, Firefox, and WebKit.

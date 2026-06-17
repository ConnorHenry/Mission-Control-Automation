# Mission Control Automation

TypeScript Playwright automation framework skeleton.

## Prerequisites

- Node.js 22 LTS or newer
- npm, pnpm, or yarn
- Browser binaries installed through Playwright

## Setup

```powershell
npm ci
npx playwright install
```

Set the application URL when running against a real target:

```powershell
$env:BASE_URL = "https://screencloudsqa.lovable.app/"
npm test
```

## Scripts

- `npm test` runs the full Playwright suite.
- `npm run test:smoke` runs tests tagged with `@smoke`.
- `npm run test:headed` runs tests with visible browsers.
- `npm run test:debug` opens the Playwright debugger.
- `npm run test:ui` opens Playwright UI mode.
- `npm run report` opens the latest HTML report.
- `npm run typecheck` runs TypeScript validation without emitting files.

## Structure

```text
src/
  fixtures/        Shared Playwright fixtures and custom test exports
  pages/           Page objects and page-level actions
  test-data/       Static test data used by specs
  utils/           Small framework utilities
tests/
  smoke/           Smoke test specs
.github/
  workflows/       CI workflow for Playwright tests
```

## Conventions

- Keep specs focused on behavior and assertions.
- Put reusable UI interactions in page objects.
- Prefer accessible locators such as `getByRole`, `getByLabel`, and `getByTestId`.
- Keep environment access centralized in `src/utils/env.ts`.
- Avoid hard-coded waits; use Playwright assertions and locator auto-waiting.
- Keep tests deterministic and independent so they can run in parallel.

# Test Execution Screenshots and Evidence

This directory stores visual evidence and failure captures generated during manual and automated test execution cycles.

## Test Execution Evidence
- **[`playwright-html-report-60-passed.png`](playwright-html-report-60-passed.png):** Official execution dashboard screenshot from Playwright HTML Report demonstrating **60/60 tests passed (100% success rate)** with 0 failed, 0 flaky, and 0 skipped across Chromium, Firefox, WebKit, and REST API suites in 5.0 minutes.

## Automated Captures
- When Playwright tests encounter a failure or retry, screenshots and DOM traces are automatically saved here with descriptive filenames (e.g. `test-failure-<test-name>.png`).
- Configured in `automation/playwright.config.ts` with `screenshot: 'only-on-failure'` and `trace: 'retain-on-failure'`.

## Manual Test Evidence References
- **BUG-AE-001:** Ad iframe obstruction screenshot recorded during cart addition.
- **BUG-AE-002:** Cart quantity input accepting negative value `-3` recorded.
- **BUG-AE-003:** Whitespace un-trimmed query returning 0 results recorded.
- **BUG-AE-004:** Plaintext invoice format confirmation recorded.

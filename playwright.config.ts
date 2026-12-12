import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);

/**
 * E2E runs against a production build (`npm run build` first).
 * Uses the locally installed Google Chrome (channel "chrome") so no browser download is needed;
 * set PW_CHANNEL="" to use Playwright's bundled Chromium in CI (`npx playwright install chromium`).
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // 3D pages render WebGL in software when headless; more workers than this only causes timeouts
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  // headless Chrome renders WebGL in software, so client navigations to and from the 3D
  // homepage are slow when many tests run in parallel
  expect: { timeout: 12_000 },
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL ?? "chrome" } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: process.env.PW_CHANNEL ?? "chrome" } },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/health`,
    // the suite reviews the design with clearly labelled placeholder content
    env: { SHOW_PLACEHOLDER_CONTENT: "true" },
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});

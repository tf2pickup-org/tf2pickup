import { defineConfig, devices } from '@playwright/test'
import dotenv from 'dotenv'
import { minutesToMilliseconds, secondsToMilliseconds } from 'date-fns'

dotenv.config()

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  failOnFlakyTests: !!process.env.CI,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? [['blob'], ['github']] : 'html',
  timeout: secondsToMilliseconds(45),
  reportSlowTests: {
    max: 5,
    threshold: minutesToMilliseconds(1),
  },
  use: {
    baseURL: process.env.CI ? process.env['WEBSITE_URL'] : 'http://localhost:3000',
    trace: 'retain-on-failure',
  },

  projects: [
    // Setup project
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: { ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
    },
    {
      name: 'chromium',
      testIgnore: /(upgrade|merge)\//,
      use: { ...devices['Desktop Chrome'], ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
      dependencies: ['setup'],
    },
    // Upgrade test: upgrade-before runs against the previous release, then the version under test
    // starts on the same database and upgrade-after checks what survived. upgrade-after must not
    // depend on setup, which resets players.
    {
      name: 'upgrade-before',
      testMatch: /upgrade\/before\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
      dependencies: ['setup'],
    },
    {
      name: 'upgrade-after',
      testMatch: /upgrade\/after\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
    },
    // Merge test: merge-primary and merge-incoming each seed an instance, the merge script folds
    // the incoming database into the primary one, and merge-verify checks the result on the
    // primary. merge-verify must not depend on setup, which resets players.
    {
      name: 'merge-primary',
      testMatch: /merge\/primary\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
      dependencies: ['setup'],
    },
    {
      name: 'merge-incoming',
      testMatch: /merge\/incoming\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
      dependencies: ['setup'],
    },
    {
      name: 'merge-verify',
      testMatch: /merge\/verify\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}) },
    },
    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     ...(process.env.CI ? { ignoreHTTPSErrors: true } : {}),
    //   },
    //   dependencies: ['setup'],
    // },
  ],
})

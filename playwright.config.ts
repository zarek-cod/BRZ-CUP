import { localHost, previewPort, readLocalApiPort } from '@brz-cup/config/local'
import { healthPath } from '@brz-cup/contracts'
import { defineConfig } from '@playwright/test'
import process from 'node:process'

const baseURL = `http://${localHost}:${previewPort}`
const apiPort = readLocalApiPort(process.env.BRZ_API_PORT)
const channel = process.env.BRZ_TEST_BROWSER

export default defineConfig({
  testDir: './tests/e2e',
  workers: process.env.CI ? 1 : 2,
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL, trace: 'retain-on-failure', ...(channel && { channel }) },
  webServer: [
    {
      command: 'pnpm --filter @brz-cup/api preview',
      url: `http://${localHost}:${apiPort}${healthPath}`,
    },
    {
      command: 'pnpm --filter @brz-cup/web preview',
      url: baseURL,
    },
  ],
})

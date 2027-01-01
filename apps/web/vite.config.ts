import {
  localHost,
  previewPort,
  readLocalApiPort,
  webPort,
} from '@brz-cup/config/local'
import { apiPrefix } from '@brz-cup/contracts'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { BRZ_API_PORT } = loadEnv(mode, process.cwd(), 'BRZ_')
  const apiPort = readLocalApiPort(BRZ_API_PORT)
  const proxy = { [apiPrefix]: `http://${localHost}:${apiPort}` }

  return {
    plugins: [react(), tailwindcss()],
    server: { host: localHost, port: webPort, strictPort: true, proxy },
    preview: { host: localHost, port: previewPort, strictPort: true, proxy },
  }
})

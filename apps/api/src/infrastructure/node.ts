import { localHost, readLocalApiPort } from '@brz-cup/config/local'
import { serve } from '@hono/node-server'
import process from 'node:process'
import { readApiEnvironment } from '../config/env.ts'
import api from '../index.ts'
import { log } from './logger.ts'

const configuration = readApiEnvironment({
  APP_ENV: process.env.APP_ENV ?? 'development',
})
if (!configuration.success) {
  throw new Error('APP_ENV debe ser development, test o production.')
}

serve(
  {
    hostname: localHost,
    port: readLocalApiPort(process.env.BRZ_API_PORT),
    fetch: (request) => api.fetch(request, configuration.data),
  },
  ({ port }) => log({ event: 'api.started', port }),
)

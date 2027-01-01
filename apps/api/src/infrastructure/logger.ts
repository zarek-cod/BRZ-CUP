type LogEvent =
  | { event: 'api.request'; status: number; durationMs: number }
  | { event: 'api.error'; code: 'CONFIGURATION_ERROR' | 'INTERNAL_ERROR' }
  | { event: 'api.started'; port: number }

export function log(event: LogEvent) {
  const entry = JSON.stringify(event)
  if (event.event === 'api.error') {
    console.error(entry)
  } else {
    console.info(entry)
  }
}

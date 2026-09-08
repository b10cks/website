import { getRequestContext } from './request-context'

type LogLevel = 'debug' | 'info' | 'warn' | 'error'

const LOG_LEVELS: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 }

const configuredLevel = (): LogLevel => {
  const env = process.env.LOG_LEVEL?.toLowerCase()
  return (env && env in LOG_LEVELS ? env : 'info') as LogLevel
}

const shouldLog = (level: LogLevel) => LOG_LEVELS[level] >= LOG_LEVELS[configuredLevel()]

const write = (level: LogLevel, message: string, context?: Record<string, unknown>) => {
  if (!shouldLog(level)) return

  const entry: Record<string, unknown> = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...getRequestContext(),
    ...context,
  }

  process.stdout.write(JSON.stringify(entry) + '\n')
}

export const isDebugEnabled = () => shouldLog('debug')

export const logger = {
  debug: (message: string, context?: Record<string, unknown>) => write('debug', message, context),
  info: (message: string, context?: Record<string, unknown>) => write('info', message, context),
  warn: (message: string, context?: Record<string, unknown>) => write('warn', message, context),
  error: (message: string, context?: Record<string, unknown>) => write('error', message, context),
}

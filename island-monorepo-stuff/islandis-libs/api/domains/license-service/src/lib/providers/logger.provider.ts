import { logger, LOGGER_PROVIDER } from '@/islandis/logging'

export const LoggerProvider = {
  provide: LOGGER_PROVIDER,
  useValue: logger,
}

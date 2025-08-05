import { AuthAdminEnvironment } from '@/islandis/api/schema'

export type DynamicEnvironmentResult<T> = {
  [K in keyof T]: T[K]
} & {
  environment: AuthAdminEnvironment
}

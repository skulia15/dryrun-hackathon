import { AuthAdminEnvironment } from '@/islandis/api/schema'

export type PublishData = {
  toEnvironment: AuthAdminEnvironment
  fromEnvironment: AuthAdminEnvironment
}

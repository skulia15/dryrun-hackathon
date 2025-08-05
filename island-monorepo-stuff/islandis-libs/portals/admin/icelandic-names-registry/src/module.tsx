import { lazy } from 'react'
import { AdminPortalScope } from '@/islandis/auth/scopes'
import { PortalModule } from '@/islandis/portals/core'
import { m } from './lib/messages'
import { IcelandicNamesRegistryPaths } from './lib/paths'

const NamesEditor = lazy(() => import('./screens/NamesEditor/NamesEditor'))

export const icelandicNamesRegistryModule: PortalModule = {
  name: m.rootName,
  enabled: ({ userInfo }) =>
    userInfo.scopes.includes(AdminPortalScope.icelandicNamesRegistry),
  routes: () => [
    {
      name: m.rootName,
      path: IcelandicNamesRegistryPaths.IcelandicNamesRegistryRoot,
      element: <NamesEditor />,
    },
  ],
}

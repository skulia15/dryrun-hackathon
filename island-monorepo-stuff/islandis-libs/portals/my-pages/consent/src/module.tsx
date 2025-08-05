import { lazy } from 'react'

import { ApiScope } from '@/islandis/auth/scopes'
import { PortalModule } from '@/islandis/portals/core'
import { Features } from '@/islandis/react/feature-flags'
import { m } from '@/islandis/portals/my-pages/core'

import { ConsentPaths } from './lib/paths'

const Consent = lazy(() => import('./screens/Consent/Consent'))

export const consentModule: PortalModule = {
  name: m.consent,
  featureFlag: Features.servicePortalConsentModule,
  enabled({ userInfo }) {
    return userInfo.scopes.includes(ApiScope.internal)
  },
  routes({ userInfo }) {
    return [
      {
        name: m.consent,
        path: ConsentPaths.Consent,
        enabled: userInfo.scopes.includes(ApiScope.internal),
        element: <Consent />,
      },
    ]
  },
}

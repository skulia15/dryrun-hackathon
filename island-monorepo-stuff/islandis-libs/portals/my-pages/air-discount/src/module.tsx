import React, { lazy } from 'react'
import { defineMessage } from 'react-intl'
import { ApiScope } from '@/islandis/auth/scopes'
import { m } from '@/islandis/portals/my-pages/core'
import { PortalModule } from '@/islandis/portals/core'
import { AirDiscountPaths } from './lib/paths'

const AirDiscountOverview = lazy(() =>
  import('./screens/AirDiscountOverview/AirDiscountOverview'),
)

export const airDiscountModule: PortalModule = {
  name: defineMessage({
    id: 'sp.air-discount',
    defaultMessage: 'Loftbrú',
  }),
  enabled: ({ isCompany }) => !isCompany,
  routes: ({ userInfo }) => [
    {
      name: m.airDiscount,
      path: AirDiscountPaths.AirDiscountRoot,
      enabled:
        userInfo.scopes.includes(ApiScope.internal) ||
        userInfo.scopes.includes(ApiScope.internalProcuring),
      element: <AirDiscountOverview />,
    },
  ],
}

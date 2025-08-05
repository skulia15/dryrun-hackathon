import React, { Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLocale } from '@/islandis/localization'
import { PortalRoute } from '../types/portalCore'
import { usePortalMeta } from '../components/PortalProvider'
import { plausiblePageviewDetail } from '../utils/plausible'
import { Box } from '@/islandis/island-ui/core'
import { useUserInfo } from '@/islandis/react-spa/bff'

type ModuleRouteProps = {
  route: PortalRoute
}

export const ModuleRoute = React.memo(({ route }: ModuleRouteProps) => {
  const location = useLocation()
  const { basePath, portalTitle } = usePortalMeta()
  const userInfo = useUserInfo()
  const { formatMessage } = useLocale()

  useEffect(() => {
    if (route.element !== undefined) {
      plausiblePageviewDetail({
        basePath,
        path: route.path,
        entity:
          userInfo?.profile?.subjectType === 'legalEntity'
            ? 'company'
            : 'person',
      })

      if (route.name && route.path !== '/') {
        document.title = `${formatMessage(route.name)} - ${portalTitle}`
      } else {
        document.title = portalTitle
      }
    }
  }, [basePath, location, route.path, route.element])

  const module = route.element

  if (module) {
    return (
      <Suspense fallback={null}>
        <Box paddingY={1}>{module}</Box>
      </Suspense>
    )
  }

  return null
})

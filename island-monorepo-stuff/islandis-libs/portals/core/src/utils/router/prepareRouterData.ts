import { ApolloClient, NormalizedCacheObject } from '@apollo/client'
import { FormatMessage } from '@/islandis/localization'
import { arrangeRoutes, filterEnabledModules } from '../modules'
import { FeatureFlagClient } from '@/islandis/feature-flags'
import { BffUser } from '@/islandis/shared/types'
import { PortalModule, PortalRoute } from '../../types/portalCore'

export type PrepareRouterDataProps = {
  userInfo: BffUser
  featureFlagClient: FeatureFlagClient
  modules: PortalModule[]
  client: ApolloClient<NormalizedCacheObject>
  formatMessage: FormatMessage
}

export type PrepareRouterDataReturnType = {
  modules: PortalModule[]
  routes: PortalRoute[]
  userInfo: BffUser
  formatMessage: FormatMessage
}

/**
 * This function is used to prepare/preload necessary data before we initialize our main router.
 */
export const prepareRouterData = async ({
  modules: initialModules,
  client,
  formatMessage,
  ...rest
}: PrepareRouterDataProps): Promise<PrepareRouterDataReturnType> => {
  const modules = await filterEnabledModules({
    modules: initialModules,
    ...rest,
  })

  const routes = await arrangeRoutes({
    modules: Object.values(modules),
    client,
    formatMessage,
    ...rest,
  })

  return {
    modules,
    routes,
    userInfo: rest.userInfo,
    formatMessage,
  }
}

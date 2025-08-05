import { ConfigType, XRoadConfig } from '@/islandis/nest/config'
import { isRunningOnEnvironment } from '@/islandis/shared/utils'
import { VmstClientConfig } from './vmst.config'
import { Configuration } from '../../gen/fetch'
import { createWrappedFetchWithLogging } from './utils'
import { createXRoadAPIPath } from '@/islandis/shared/utils/server'

const isRunningOnProduction = isRunningOnEnvironment('production')

export const ApiConfiguration = {
  provide: 'VmstClientApiConfiguration',
  useFactory: (
    xRoadConfig: ConfigType<typeof XRoadConfig>,
    config: ConfigType<typeof VmstClientConfig>,
  ) =>
    new Configuration({
      fetchApi: isRunningOnProduction ? fetch : createWrappedFetchWithLogging,
      basePath: createXRoadAPIPath(
        config.xroadBasePathWithEnv,
        config.vmstMemberClass,
        config.vmstMemberCode,
        config.vmstApiPath,
      ),
      headers: {
        'api-key': config.apiKey,
        'X-Road-Client': xRoadConfig.xRoadClient,
      },
    }),
  inject: [XRoadConfig.KEY, VmstClientConfig.KEY],
}

import { Module, DynamicModule } from '@nestjs/common'

import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { XRoadConfig, MMSApi } from '@/islandis/clients/mms'
import { FriggResolver, InnaResolver, MainResolver } from './graphql'
import { EducationService } from './education.service'
import { InnaClientModule } from '@/islandis/clients/inna'
import { NationalRegistryV3ClientModule } from '@/islandis/clients/national-registry-v3'
import { FriggClientModule } from '@/islandis/clients/mms/frigg'
import { AwsModule } from '@/islandis/nest/aws'

export interface Config {
  fileDownloadBucket: string
  xroad: XRoadConfig
}

@Module({})
export class EducationModule {
  static register(config: Config): DynamicModule {
    return {
      module: EducationModule,
      providers: [
        FriggResolver,
        InnaResolver,
        MainResolver,
        EducationService,
        {
          provide: 'CONFIG',
          useValue: config as Config,
        },
        {
          provide: MMSApi,
          useValue: new MMSApi(config.xroad),
        },
      ],
      imports: [
        InnaClientModule,
        FeatureFlagModule,
        NationalRegistryV3ClientModule,
        FriggClientModule,
        AwsModule,
      ],
      exports: [],
    }
  }
}

import { DynamicModule } from '@nestjs/common'
import { UserProfileClientModule } from '@/islandis/clients/user-profile'
import { UserProfileResolver } from './userProfile.resolver'
import { UserProfileService } from './userProfile.service'
import { IslykillService } from './islykill.service'
import {
  IslykillApiModule,
  IslykillApiModuleConfig,
} from '@/islandis/clients/islykill'
import { IdentityClientModule } from '@/islandis/clients/identity'

import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { UserProfileServiceV2 } from './V2/userProfile.service'
import { AdminUserProfileResolver } from './adminUserProfile.resolver'
import { ActorProfileResolver } from './actorProfile.resolver'

export interface Config {
  islykill: IslykillApiModuleConfig
}

export class UserProfileModule {
  static register(config: Config): DynamicModule {
    return {
      module: UserProfileModule,
      providers: [
        UserProfileService,
        UserProfileServiceV2,
        UserProfileResolver,
        ActorProfileResolver,
        AdminUserProfileResolver,
        IslykillService,
      ],
      imports: [
        FeatureFlagModule,
        IdentityClientModule,
        IslykillApiModule.register({
          cert: config.islykill.cert,
          passphrase: config.islykill.passphrase,
          basePath: config.islykill.basePath,
        }),
        UserProfileClientModule,
        IdentityClientModule,
      ],
      exports: [],
    }
  }
}

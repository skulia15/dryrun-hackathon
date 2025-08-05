import { Module } from '@nestjs/common'
import { AuthModule } from '@/islandis/auth-nest-tools'
import { AssetsClientModule } from '@/islandis/clients/assets'

import { AssetsXRoadResolver } from './api-domains-assets.resolver'
import { AssetsXRoadService } from './api-domains-assets.service'

@Module({
  providers: [AssetsXRoadResolver, AssetsXRoadService],
  imports: [AssetsClientModule, AuthModule],
  exports: [AssetsXRoadService],
})
export class AssetsModule {}

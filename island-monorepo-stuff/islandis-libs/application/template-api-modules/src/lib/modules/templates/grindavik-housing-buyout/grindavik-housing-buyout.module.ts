import { Module } from '@nestjs/common'

import { SharedTemplateAPIModule } from '../../shared'
import { GrindavikHousingBuyoutService } from './grindavik-housing-buyout.service'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'
import { NationalRegistryClientModule } from '@/islandis/clients/national-registry-v2'
import { AssetsClientModule } from '@/islandis/clients/assets'

@Module({
  imports: [
    SyslumennClientModule,
    NationalRegistryClientModule,
    AssetsClientModule,
    SharedTemplateAPIModule,
  ],
  providers: [GrindavikHousingBuyoutService],
  exports: [GrindavikHousingBuyoutService],
})
export class GrindavikHousingBuyoutModule {}

import { Module } from '@nestjs/common'
import { AuthModule } from '@/islandis/auth-nest-tools'
import { JudicialSystemSPClientModule } from '@/islandis/clients/judicial-system-sp'
import { CmsTranslationsModule } from '@/islandis/cms-translations'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { LawAndOrderResolver } from './law-and-order.resolver'
import { LawAndOrderService } from './law-and-order.service'

@Module({
  imports: [
    JudicialSystemSPClientModule,
    AuthModule,
    FeatureFlagModule,
    CmsTranslationsModule,
  ],
  providers: [LawAndOrderResolver, LawAndOrderService],
})
export class LawAndOrderModule {}

import { Module } from '@nestjs/common'
import { SocialInsuranceAdministrationClientModule } from '@/islandis/clients/social-insurance-administration'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { CmsModule } from '@/islandis/cms'
import { SocialInsuranceService } from './socialInsurance.service'
import {
  IncomePlanResolver,
  PaymentPlanResolver,
  PensionResolver,
} from './resolvers'

@Module({
  imports: [
    SocialInsuranceAdministrationClientModule,
    FeatureFlagModule,
    CmsModule,
  ],
  providers: [
    PaymentPlanResolver,
    PensionResolver,
    IncomePlanResolver,
    SocialInsuranceService,
  ],
})
export class SocialInsuranceModule {}

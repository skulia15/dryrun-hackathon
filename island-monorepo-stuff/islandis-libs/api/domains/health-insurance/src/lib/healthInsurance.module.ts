import { Module } from '@nestjs/common'
import {
  HealthInsuranceAccidentNotificationResolver,
  HealthInsuranceResolver,
} from './graphql'
import { HealthInsuranceService } from './healthInsurance.service'
import { HealthInsuranceV2ClientModule } from '@/islandis/clients/icelandic-health-insurance/health-insurance'
import { AccidentNotificationService } from './accident-notification.service'
import {
  AccidentreportsApi,
  RightsPortalClientModule,
} from '@/islandis/clients/icelandic-health-insurance/rights-portal'

@Module({
  imports: [HealthInsuranceV2ClientModule, RightsPortalClientModule],
  providers: [
    HealthInsuranceService,
    AccidentNotificationService,
    HealthInsuranceResolver,
    HealthInsuranceAccidentNotificationResolver,
  ],
  exports: [],
})
export class HealthInsuranceModule {}

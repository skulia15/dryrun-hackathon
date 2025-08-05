import { Module } from '@nestjs/common'
import { HealthInsuranceService } from './health-insurance.service'
import {
  RightsPortalClientConfig,
  RightsPortalClientModule,
} from '@/islandis/clients/icelandic-health-insurance/rights-portal'
import { ConfigModule } from '@nestjs/config'

@Module({
  imports: [
    RightsPortalClientModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [RightsPortalClientConfig],
    }),
  ],
  providers: [HealthInsuranceService],
  exports: [HealthInsuranceService],
})
export class HealthInsuranceModule {}

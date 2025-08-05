import { Module } from '@nestjs/common'
import { SharedTemplateAPIModule } from '../../shared'
import { SocialInsuranceAdministrationService } from './social-insurance-administration.service'
import { ApplicationApiCoreModule } from '@/islandis/application/api/core'
import { NationalRegistryClientModule } from '@/islandis/clients/national-registry-v2'
import { SocialInsuranceAdministrationClientModule } from '@/islandis/clients/social-insurance-administration'
import { AwsModule } from '@/islandis/nest/aws'

@Module({
  imports: [
    SocialInsuranceAdministrationClientModule,
    SharedTemplateAPIModule,
    ApplicationApiCoreModule,
    NationalRegistryClientModule,
    AwsModule,
  ],
  providers: [SocialInsuranceAdministrationService],
  exports: [SocialInsuranceAdministrationService],
})
export class SocialInsuranceAdministrationModule {}

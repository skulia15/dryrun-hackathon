import { Module } from '@nestjs/common'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'
import { MarriageConditionsSubmissionService } from './marriage-conditions-submission.service'
import { SharedTemplateAPIModule } from '../../shared'
import { NationalRegistryXRoadModule } from '@/islandis/api/domains/national-registry-x-road'

@Module({
  imports: [
    SyslumennClientModule,
    SharedTemplateAPIModule,
    NationalRegistryXRoadModule,
  ],
  providers: [MarriageConditionsSubmissionService],
  exports: [MarriageConditionsSubmissionService],
})
export class MarriageConditionsSubmissionModule {}

import { Module } from '@nestjs/common'

import { SharedTemplateAPIModule } from '../../shared'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'

import { InheritanceReportService } from './inheritance-report.service'
import { NationalRegistryXRoadModule } from '@/islandis/api/domains/national-registry-x-road'
import { AwsModule } from '@/islandis/nest/aws'

@Module({
  imports: [
    SharedTemplateAPIModule,
    SyslumennClientModule,
    NationalRegistryXRoadModule,
    AwsModule,
  ],
  providers: [InheritanceReportService],
  exports: [InheritanceReportService],
})
export class InheritanceReportModule {}

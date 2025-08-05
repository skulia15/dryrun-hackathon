import { Module } from '@nestjs/common'

import { SharedTemplateAPIModule } from '../../shared'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'

import { EstateTemplateService } from './estate.service'
import { AwsModule } from '@/islandis/nest/aws'

@Module({
  imports: [SharedTemplateAPIModule, SyslumennClientModule, AwsModule],
  providers: [EstateTemplateService],
  exports: [EstateTemplateService],
})
export class EstateTemplateModule {}

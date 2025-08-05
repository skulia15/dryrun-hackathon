import { Module } from '@nestjs/common'
import { VMSTModule } from '@/islandis/clients/vmst'
import { SharedTemplateAPIModule } from '../../shared'
import { ParentalLeaveService } from './parental-leave.service'
import { SmsModule } from '@/islandis/nova-sms'
import { ChildrenService } from './children/children.service'
import { ApplicationApiCoreModule } from '@/islandis/application/api/core'
import {
  NationalRegistryClientModule,
  NationalRegistryClientService,
} from '@/islandis/clients/national-registry-v2'
import { AwsModule } from '@/islandis/nest/aws'

@Module({
  imports: [
    VMSTModule,
    SharedTemplateAPIModule,
    SmsModule,
    ApplicationApiCoreModule,
    NationalRegistryClientModule,
    AwsModule,
  ],
  providers: [
    ChildrenService,
    ParentalLeaveService,
    NationalRegistryClientService,
  ],
  exports: [ParentalLeaveService],
})
export class ParentalLeaveModule {}

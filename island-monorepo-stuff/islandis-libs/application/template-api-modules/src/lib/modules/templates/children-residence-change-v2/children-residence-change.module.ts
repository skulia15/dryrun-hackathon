import { Module } from '@nestjs/common'
import { ChildrenResidenceChangeServiceV2 } from './children-residence-change.service'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'
import { NationalRegistryClientModule } from '@/islandis/clients/national-registry-v2'
import { SharedTemplateAPIModule } from '../../shared'
import { SmsModule } from '@/islandis/nova-sms'
import { ApplicationsNotificationsModule } from '../../../notification/notifications.module'

@Module({
  imports: [
    SyslumennClientModule,
    SharedTemplateAPIModule,
    SmsModule,
    NationalRegistryClientModule,
    ApplicationsNotificationsModule,
  ],
  providers: [ChildrenResidenceChangeServiceV2],
  exports: [ChildrenResidenceChangeServiceV2],
})
export class ChildrenResidenceChangeModuleV2 {}

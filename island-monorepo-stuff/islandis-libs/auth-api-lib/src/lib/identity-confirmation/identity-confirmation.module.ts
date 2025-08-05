import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { SequelizeModule } from '@nestjs/sequelize'

import { SmsModule, smsModuleConfig } from '@/islandis/nova-sms'
import { ZendeskModule, ZendeskServiceConfig } from '@/islandis/clients/zendesk'

import { IdentityConfirmationService } from './identity-confirmation.service'
import { IdentityConfirmation } from './models/Identity-Confirmation.model'
import { XRoadConfig } from '@/islandis/nest/config'
import { DelegationsModule } from '../delegations/delegations.module'
import { NationalRegistryV3ClientModule } from '@/islandis/clients/national-registry-v3'

@Module({
  imports: [
    ZendeskModule,
    SmsModule,
    DelegationsModule,
    NationalRegistryV3ClientModule,
    SequelizeModule.forFeature([IdentityConfirmation]),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [XRoadConfig, ZendeskServiceConfig, smsModuleConfig],
      envFilePath: ['.env', '.env.secret'],
    }),
  ],
  providers: [IdentityConfirmationService],
  exports: [IdentityConfirmationService],
})
export class IdentityConfirmationModule {}

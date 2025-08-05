import { ApplicationApiCoreModule } from '@/islandis/application/api/core'
import { Module } from '@nestjs/common'
import { SequelizeModule } from '@nestjs/sequelize'
import { Payment } from './payment.model'
import { PaymentService } from './payment.service'
import { PaymentController } from './payment.controller'
import { PaymentCallbackController } from './payment-callback.controller'
import { LoggingModule } from '@/islandis/logging'
import { ConfigModule } from '@nestjs/config'
import {
  ChargeFjsV2ClientConfig,
  ChargeFjsV2ClientModule,
} from '@/islandis/clients/charge-fjs-v2'
import { XRoadConfig } from '@/islandis/nest/config'
import { ClientsPaymentsModule } from '@/islandis/clients/payments'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'

@Module({
  imports: [
    SequelizeModule.forFeature([Payment]),
    ApplicationApiCoreModule,
    LoggingModule,
    ChargeFjsV2ClientModule,
    FeatureFlagModule,
    ClientsPaymentsModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [XRoadConfig, ChargeFjsV2ClientConfig],
    }),
  ],
  providers: [PaymentService],
  exports: [PaymentService],
  controllers: [PaymentController, PaymentCallbackController],
})
export class PaymentModule {}

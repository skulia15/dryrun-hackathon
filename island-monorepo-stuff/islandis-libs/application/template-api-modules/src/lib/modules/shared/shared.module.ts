import { Module } from '@nestjs/common'
import { EmailModule } from '@/islandis/email-service'
import { ApplicationApiCoreModule } from '@/islandis/application/api/core'
import { AwsModule } from '@/islandis/nest/aws'
import { SharedTemplateApiService } from './shared.service'
import { SmsModule } from '@/islandis/nova-sms'
import { PaymentModule } from '@/islandis/application/api/payment'
import { AttachmentS3Service } from './services'
import { ApplicationModule } from './api/application/application.module'

@Module({
  imports: [
    EmailModule,
    SmsModule,
    ApplicationApiCoreModule,
    AwsModule,
    PaymentModule,
    ApplicationModule,
  ],
  providers: [SharedTemplateApiService, AttachmentS3Service],
  exports: [SharedTemplateApiService, AttachmentS3Service],
})
export class SharedTemplateAPIModule {}

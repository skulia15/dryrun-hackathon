import { Module } from '@nestjs/common'
import { OperatingLicenseService } from './operatingLicense.service'
import { SharedTemplateAPIModule } from '../../shared'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'
import { FinanceClientModule } from '@/islandis/clients/finance'
import { JudicialAdministrationClientModule } from '@/islandis/clients/judicial-administration'
import { AwsModule } from '@/islandis/nest/aws'

@Module({
  imports: [
    SyslumennClientModule,
    SharedTemplateAPIModule,
    FinanceClientModule,
    JudicialAdministrationClientModule,
    AwsModule,
  ],
  providers: [OperatingLicenseService],
  exports: [OperatingLicenseService],
})
export class OperatingLicenseModule {}

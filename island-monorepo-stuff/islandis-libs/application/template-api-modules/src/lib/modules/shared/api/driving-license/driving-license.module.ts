import { Module } from '@nestjs/common'
import { DrivingLicenseProviderService } from './driving-license.service'
import { DrivingLicenseApiModule } from '@/islandis/clients/driving-license'
import { DrivingLicenseBookModule } from '@/islandis/api/domains/driving-license-book'

@Module({
  imports: [DrivingLicenseApiModule, DrivingLicenseBookModule],
  providers: [DrivingLicenseProviderService],
  exports: [DrivingLicenseProviderService],
})
export class DrivingLicenseModule {}

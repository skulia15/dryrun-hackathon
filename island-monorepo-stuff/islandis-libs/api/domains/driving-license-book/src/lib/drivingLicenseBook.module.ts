import { Module } from '@nestjs/common'
import { DrivingLicenseBookClientModule } from '@/islandis/clients/driving-license-book'
import { DrivingLicenseBookResolver } from './drivingLicenseBook.resolver'
import { DrivingLicenseBookService } from './drivingLicenseBook.service'
import { DrivingLicenseModule } from '@/islandis/api/domains/driving-license'

@Module({
  imports: [DrivingLicenseBookClientModule, DrivingLicenseModule],
  providers: [DrivingLicenseBookResolver, DrivingLicenseBookService],
  exports: [DrivingLicenseBookService],
})
export class DrivingLicenseBookModule {}

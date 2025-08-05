import { Module } from '@nestjs/common'

import {
  MainResolver,
  QualityPhotoResolver,
  QualitySignatureResolver,
} from './graphql'
import { DrivingLicenseService } from './drivingLicense.service'
import { DrivingLicenseApiModule } from '@/islandis/clients/driving-license'
import { NationalRegistryXRoadModule } from '@/islandis/api/domains/national-registry-x-road'

@Module({
  imports: [NationalRegistryXRoadModule, DrivingLicenseApiModule],
  providers: [
    MainResolver,
    QualityPhotoResolver,
    QualitySignatureResolver,
    DrivingLicenseService,
  ],
  exports: [DrivingLicenseService],
})
export class DrivingLicenseModule {}

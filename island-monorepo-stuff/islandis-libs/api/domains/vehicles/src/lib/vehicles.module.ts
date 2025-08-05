import { Module } from '@nestjs/common'

import { VehiclesClientModule } from '@/islandis/clients/vehicles'
import { VehiclesMileageClientModule } from '@/islandis/clients/vehicles-mileage'
import { VehiclesResolver } from './resolvers/vehicles.resolver'
import { VehiclesMileageResolver } from './resolvers/mileage.resolver'
import { VehiclesService } from './services/vehicles.service'
import { AuthModule } from '@/islandis/auth-nest-tools'
import { VehiclesSharedResolver } from './resolvers/shared.resolver'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { BulkMileageService } from './services/bulkMileage.service'
import { VehiclesV3Resolver } from './resolvers/vehicleV3.resolver'
import { VehiclesBulkMileageResolver } from './resolvers/bulkMileage.resolver'
import { CmsTranslationsModule } from '@/islandis/cms-translations'

@Module({
  providers: [
    VehiclesResolver,
    VehiclesSharedResolver,
    VehiclesMileageResolver,
    VehiclesBulkMileageResolver,
    VehiclesV3Resolver,
    VehiclesService,
    BulkMileageService,
  ],
  imports: [
    VehiclesClientModule,
    VehiclesMileageClientModule,
    AuthModule,
    CmsTranslationsModule,
    FeatureFlagModule,
  ],
  exports: [VehiclesService],
})
export class VehiclesModule {}

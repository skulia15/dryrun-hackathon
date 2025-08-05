import { Module } from '@nestjs/common'

import { SharedTemplateAPIModule } from '../../shared'
import { CarRecyclingService } from './car-recycling.service'
import { ApplicationApiCoreModule } from '@/islandis/application/api/core'
import { CarRecyclingClientModule } from '@/islandis/clients/car-recycling'
import { VehiclesClientModule } from '@/islandis/clients/vehicles'

@Module({
  imports: [
    CarRecyclingClientModule,
    SharedTemplateAPIModule,
    ApplicationApiCoreModule,
    VehiclesClientModule,
  ],
  providers: [CarRecyclingService],
  exports: [CarRecyclingService],
})
export class CarRecyclingModule {}

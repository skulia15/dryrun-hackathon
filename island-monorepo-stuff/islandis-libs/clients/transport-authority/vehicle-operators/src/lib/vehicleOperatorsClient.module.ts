import { Module } from '@nestjs/common'
import { VehicleOperatorsClient } from './vehicleOperatorsClient.service'
import { exportedApis } from './apiConfiguration'
import { VehiclesMileageClientModule } from '@/islandis/clients/vehicles-mileage'

@Module({
  imports: [VehiclesMileageClientModule],
  providers: [...exportedApis, VehicleOperatorsClient],
  exports: [VehicleOperatorsClient],
})
export class VehicleOperatorsClientModule {}

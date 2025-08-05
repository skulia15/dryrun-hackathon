import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { SharedTemplateAPIModule } from '../../../shared'
import { ChangeOperatorOfVehicleService } from './change-operator-of-vehicle.service'
import {
  ChargeFjsV2ClientConfig,
  ChargeFjsV2ClientModule,
} from '@/islandis/clients/charge-fjs-v2'
import {
  VehicleOperatorsClientModule,
  VehicleOperatorsClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-operators'
import {
  VehicleOwnerChangeClientModule,
  VehicleOwnerChangeClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-owner-change'
import {
  VehicleCodetablesClientModule,
  VehicleCodetablesClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-codetables'
import {
  VehicleServiceFjsV1ClientModule,
  VehicleServiceFjsV1ClientConfig,
} from '@/islandis/clients/vehicle-service-fjs-v1'
import {
  VehiclesClientModule,
  VehiclesClientConfig,
} from '@/islandis/clients/vehicles'
import {
  VehiclesMileageClientModule,
  VehiclesMileageClientConfig,
} from '@/islandis/clients/vehicles-mileage'

@Module({
  imports: [
    SharedTemplateAPIModule,
    ChargeFjsV2ClientModule,
    VehicleOperatorsClientModule,
    VehicleOwnerChangeClientModule,
    VehicleCodetablesClientModule,
    VehicleServiceFjsV1ClientModule,
    VehiclesClientModule,
    VehiclesMileageClientModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        ChargeFjsV2ClientConfig,
        VehicleOperatorsClientConfig,
        VehicleOwnerChangeClientConfig,
        VehicleCodetablesClientConfig,
        VehicleServiceFjsV1ClientConfig,
        VehiclesClientConfig,
        VehiclesMileageClientConfig,
      ],
    }),
  ],
  providers: [ChangeOperatorOfVehicleService],
  exports: [ChangeOperatorOfVehicleService],
})
export class ChangeOperatorOfVehicleModule {}

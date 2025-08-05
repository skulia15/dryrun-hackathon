import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { SharedTemplateAPIModule } from '../../../shared'
import { ChangeCoOwnerOfVehicleService } from './change-co-owner-of-vehicle.service'
import {
  VehicleOwnerChangeClientModule,
  VehicleOwnerChangeClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-owner-change'
import {
  VehicleOperatorsClientModule,
  VehicleOperatorsClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-operators'
import {
  VehicleCodetablesClientModule,
  VehicleCodetablesClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-codetables'
import {
  ChargeFjsV2ClientConfig,
  ChargeFjsV2ClientModule,
} from '@/islandis/clients/charge-fjs-v2'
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
    VehicleOwnerChangeClientModule,
    VehicleOperatorsClientModule,
    VehicleCodetablesClientModule,
    ChargeFjsV2ClientModule,
    VehicleServiceFjsV1ClientModule,
    VehiclesClientModule,
    VehiclesMileageClientModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        VehicleOwnerChangeClientConfig,
        VehicleOperatorsClientConfig,
        VehicleCodetablesClientConfig,
        ChargeFjsV2ClientConfig,
        VehicleServiceFjsV1ClientConfig,
        VehiclesClientConfig,
        VehiclesMileageClientConfig,
      ],
    }),
  ],
  providers: [ChangeCoOwnerOfVehicleService],
  exports: [ChangeCoOwnerOfVehicleService],
})
export class ChangeCoOwnerOfVehicleModule {}

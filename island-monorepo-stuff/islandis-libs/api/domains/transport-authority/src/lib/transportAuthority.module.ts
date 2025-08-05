import { ConfigModule } from '@nestjs/config'
import { Module } from '@nestjs/common'
import { MainResolver } from './graphql/main.resolver'
import { TransportAuthorityApi } from './transportAuthority.service'
import {
  VehicleOwnerChangeClientModule,
  VehicleOwnerChangeClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-owner-change'
import {
  DigitalTachographDriversCardClientModule,
  DigitalTachographDriversCardClientConfig,
} from '@/islandis/clients/transport-authority/digital-tachograph-drivers-card'
import {
  VehicleOperatorsClientModule,
  VehicleOperatorsClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-operators'
import {
  VehiclePlateOrderingClientModule,
  VehiclePlateOrderingClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-plate-ordering'
import {
  VehiclePlateRenewalClientModule,
  VehiclePlateRenewalClientConfig,
} from '@/islandis/clients/transport-authority/vehicle-plate-renewal'
import {
  VehicleServiceFjsV1ClientConfig,
  VehicleServiceFjsV1ClientModule,
} from '@/islandis/clients/vehicle-service-fjs-v1'
import {
  VehiclesClientModule,
  VehiclesClientConfig,
} from '@/islandis/clients/vehicles'
import {
  VehiclesMileageClientConfig,
  VehiclesMileageClientModule,
} from '@/islandis/clients/vehicles-mileage'

@Module({
  imports: [
    VehicleOwnerChangeClientModule,
    DigitalTachographDriversCardClientModule,
    VehicleOperatorsClientModule,
    VehiclePlateOrderingClientModule,
    VehiclePlateRenewalClientModule,
    VehicleServiceFjsV1ClientModule,
    VehiclesClientModule,
    VehiclesMileageClientModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        VehicleOwnerChangeClientConfig,
        DigitalTachographDriversCardClientConfig,
        VehicleOperatorsClientConfig,
        VehiclePlateOrderingClientConfig,
        VehiclePlateRenewalClientConfig,
        VehicleServiceFjsV1ClientConfig,
        VehiclesClientConfig,
        VehiclesMileageClientConfig,
      ],
    }),
  ],
  providers: [MainResolver, TransportAuthorityApi],
  exports: [TransportAuthorityApi],
})
export class TransportAuthorityApiModule {}

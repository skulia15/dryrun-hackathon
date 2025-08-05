import { Module } from '@nestjs/common'
import { MainResolver } from './graphql/main.resolver'
import { EnergyFundsService } from './energyFunds.service'

import { EnergyFundsClientModule } from '@/islandis/clients/energy-funds'

import { VehiclesClientModule } from '@/islandis/clients/vehicles'

@Module({
  imports: [EnergyFundsClientModule, VehiclesClientModule],
  providers: [MainResolver, EnergyFundsService],
  exports: [EnergyFundsService],
})
export class EnergyFundsServiceModule {}

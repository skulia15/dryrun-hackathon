import { Module } from '@nestjs/common'

import { StatisticsClientModule } from '@/islandis/clients/statistics'
import { StatisticsResolver } from './statistics.resolver'

@Module({
  imports: [StatisticsClientModule],
  providers: [StatisticsResolver],
})
export class StatisticsModule {}

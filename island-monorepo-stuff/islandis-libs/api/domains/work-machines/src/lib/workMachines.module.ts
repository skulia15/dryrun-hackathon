import { Module } from '@nestjs/common'
import { WorkMachinesResolver } from './workMachines.resolver'
import { WorkMachinesService } from './workMachines.service'
import { WorkMachinesClientModule } from '@/islandis/clients/work-machines'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'

@Module({
  imports: [WorkMachinesClientModule, FeatureFlagModule],
  providers: [WorkMachinesResolver, WorkMachinesService],
})
export class WorkMachinesModule {}

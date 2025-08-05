import { HealthDirectorateClientModule } from '@/islandis/clients/health-directorate'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { Module } from '@nestjs/common'
import { HealthDirectorateResolver } from './health-directorate.resolver'
import { HealthDirectorateService } from './health-directorate.service'

@Module({
  imports: [HealthDirectorateClientModule, FeatureFlagModule],
  providers: [HealthDirectorateResolver, HealthDirectorateService],
})
export class HealthDirectorateModule {}

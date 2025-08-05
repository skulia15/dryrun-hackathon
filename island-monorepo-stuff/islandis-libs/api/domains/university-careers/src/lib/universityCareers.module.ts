import { Module } from '@nestjs/common'
import { UniversityCareersClientModule } from '@/islandis/clients/university-careers'
import { CmsModule } from '@/islandis/cms'
import { UniversityCareersService } from './universityCareers.service'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import {
  InstitutionResolver,
  StudentTrackResolver,
  TrackHistoryResolver,
} from './resolvers'

@Module({
  providers: [
    InstitutionResolver,
    StudentTrackResolver,
    TrackHistoryResolver,
    UniversityCareersService,
  ],
  imports: [UniversityCareersClientModule, CmsModule, FeatureFlagModule],
})
export class UniversityCareersModule {}

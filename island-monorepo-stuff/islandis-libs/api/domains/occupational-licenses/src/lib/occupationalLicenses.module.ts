import { Module } from '@nestjs/common'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { DistrictCommissionersLicensesClientModule } from '@/islandis/clients/district-commissioners-licenses'
import { OccupationalLicensesResolver } from './occupationalLicenses.resolver'
import { HealthDirectorateClientModule } from '@/islandis/clients/health-directorate'
import { MMSClientModule } from '@/islandis/clients/mms'
import { OccupationalLicensesService } from './occupationalLicenses.service'
import { CmsTranslationsModule } from '@/islandis/cms-translations'

@Module({
  imports: [
    CmsTranslationsModule,
    DistrictCommissionersLicensesClientModule,
    HealthDirectorateClientModule,
    MMSClientModule,
    FeatureFlagModule,
  ],
  providers: [OccupationalLicensesResolver, OccupationalLicensesService],
})
export class OccupationalLicensesModule {}

import { LicenseClientModule } from '@/islandis/clients/license-client'
import { LicenseModule } from '@/islandis/services/license'
import { Module } from '@nestjs/common'
import { LicenseMapperModule } from './mappers/licenseMapper.module'
import { FeatureFlagModule } from '@/islandis/nest/feature-flags'
import { LicenseCollectionResolver } from './resolvers/licenseCollection.resolver'
import { PkPassResolver } from './resolvers/pkPass.resolver'
import { UserLicenseResolver } from './resolvers/userLicense.resolver'
import { LicenseProviderResolver } from './resolvers/provider.resolver'
import { LicenseMapperProvider, LoggerProvider } from './providers'
import { LicenseService } from './licenseService.service'

@Module({
  imports: [
    LicenseClientModule,
    LicenseMapperModule,
    LicenseModule,
    FeatureFlagModule,
  ],
  providers: [
    LicenseService,
    LoggerProvider,
    LicenseMapperProvider,
    LicenseCollectionResolver,
    PkPassResolver,
    UserLicenseResolver,
    LicenseProviderResolver,
  ],
  exports: [LicenseService],
})
export class LicenseServiceModule {}

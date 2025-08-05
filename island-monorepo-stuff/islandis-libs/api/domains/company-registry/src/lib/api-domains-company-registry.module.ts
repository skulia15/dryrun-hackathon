import { Module } from '@nestjs/common'

import { CompanyRegistryClientModule } from '@/islandis/clients/rsk/company-registry'
import { RskRelationshipsClientModule } from '@/islandis/clients-rsk-relationships'

import { CompanyRegistryResolver } from './api-domains-company-registry.resolver'
import { RskCompanyInfoService } from './rsk-company-info.service'
import { RskCompanyInfoResolver } from './resolvers/rskCompanyInfo.resolver'

@Module({
  providers: [
    RskCompanyInfoService,
    CompanyRegistryResolver,
    RskCompanyInfoResolver,
  ],
  exports: [RskCompanyInfoService],
  imports: [CompanyRegistryClientModule, RskRelationshipsClientModule],
})
export class CompanyRegistryModule {}

import { Module } from '@nestjs/common'

import { CompanyRegistryClientModule } from '@/islandis/clients/rsk/company-registry'
import { NationalRegistryV3ClientModule } from '@/islandis/clients/national-registry-v3'

import { IdentityClientService } from './identityClient.service'

@Module({
  imports: [NationalRegistryV3ClientModule, CompanyRegistryClientModule],
  providers: [IdentityClientService],
  exports: [IdentityClientService],
})
export class IdentityClientModule {}

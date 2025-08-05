import { Module } from '@nestjs/common'
import { NationalRegistryClientModule } from '@/islandis/clients/national-registry-v2'
import { NationalRegistryV3ApplicationsClientModule } from '@/islandis/clients/national-registry-v3-applications'
import { NationalRegistryService } from './national-registry.service'
import { AssetsModule } from '@/islandis/api/domains/assets'
import { ConfigModule } from '@nestjs/config'
import { AssetsClientConfig } from '@/islandis/clients/assets'

@Module({
  imports: [
    NationalRegistryClientModule,
    NationalRegistryV3ApplicationsClientModule,
    AssetsModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [AssetsClientConfig],
    }),
  ],
  providers: [NationalRegistryService],
  exports: [NationalRegistryService],
})
export class NationalRegistryModule {}

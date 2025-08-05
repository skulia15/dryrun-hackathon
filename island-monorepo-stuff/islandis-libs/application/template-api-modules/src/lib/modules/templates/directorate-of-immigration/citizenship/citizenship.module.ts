import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { SharedTemplateAPIModule } from '../../../shared'
import { CitizenshipService } from './citizenship.service'
import { NationalRegistryClientModule } from '@/islandis/clients/national-registry-v2'
import {
  DirectorateOfImmigrationClientModule,
  DirectorateOfImmigrationClientConfig,
} from '@/islandis/clients/directorate-of-immigration'

@Module({
  imports: [
    SharedTemplateAPIModule,
    DirectorateOfImmigrationClientModule,
    NationalRegistryClientModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [DirectorateOfImmigrationClientConfig],
    }),
  ],
  providers: [CitizenshipService],
  exports: [CitizenshipService],
})
export class CitizenshipModule {}

import { Module } from '@nestjs/common'
import { ApiCatalogueResolver } from './catalogue.resolver'
import { ApiCatalogueService } from './catalogue.service'
import { ElasticModule } from '@/islandis/api-catalogue/elastic'
import { ApiCatalogueServicesModule } from '@/islandis/api-catalogue/services'

@Module({
  imports: [ElasticModule, ApiCatalogueServicesModule],
  providers: [ApiCatalogueResolver, ApiCatalogueService],
})
export class ApiCatalogueModule {}

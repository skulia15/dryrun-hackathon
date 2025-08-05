import { Module } from '@nestjs/common'
import { ContentSearchService } from './contentSearch.service'
import { ContentSearchResolver } from './contentSearch.resolver'
import { ElasticModule } from '@/islandis/content-search-toolkit'

@Module({
  imports: [ElasticModule],
  providers: [ContentSearchResolver, ContentSearchService],
})
export class ContentSearchModule {}

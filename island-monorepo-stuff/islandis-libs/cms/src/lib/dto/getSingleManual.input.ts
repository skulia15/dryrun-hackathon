import { IsString } from 'class-validator'
import { Field, InputType } from '@nestjs/graphql'
import { ElasticsearchIndexLocale } from '@/islandis/content-search-index-manager'

@InputType()
export class GetSingleManualInput {
  @Field()
  @IsString()
  slug!: string

  @Field(() => String)
  @IsString()
  lang: ElasticsearchIndexLocale = 'is'
}

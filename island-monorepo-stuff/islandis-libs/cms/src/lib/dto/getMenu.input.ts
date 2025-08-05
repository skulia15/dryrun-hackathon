import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'
import { ElasticsearchIndexLocale } from '@/islandis/content-search-index-manager'

@InputType()
export class GetMenuInput {
  @Field()
  @IsString()
  name!: string

  @Field(() => String)
  @IsString()
  lang: ElasticsearchIndexLocale = 'is'
}

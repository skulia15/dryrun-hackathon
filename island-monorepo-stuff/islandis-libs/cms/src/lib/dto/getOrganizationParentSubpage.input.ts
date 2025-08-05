import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'
import { ElasticsearchIndexLocale } from '@/islandis/content-search-index-manager'

@InputType()
export class GetOrganizationParentSubpageInput {
  @Field()
  @IsString()
  slug!: string

  @Field()
  @IsString()
  organizationPageSlug!: string

  @Field(() => String)
  @IsString()
  lang: ElasticsearchIndexLocale = 'is'
}

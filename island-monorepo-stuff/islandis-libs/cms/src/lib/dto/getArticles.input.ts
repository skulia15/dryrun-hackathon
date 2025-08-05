import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'
import { Field, InputType, Int } from '@nestjs/graphql'
import { ElasticsearchIndexLocale } from '@/islandis/content-search-index-manager'
import { SortField } from '@/islandis/content-search-toolkit'
import { CacheField } from '@/islandis/nest/graphql'

@InputType()
export class GetArticlesInput {
  @Field(() => String)
  @IsString()
  lang: ElasticsearchIndexLocale = 'is'

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  category?: string

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  group?: string

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  subgroup?: string

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  organization?: string

  @Field(() => Int, { nullable: true })
  @IsInt()
  @Min(1)
  @Max(1000)
  @IsOptional()
  size?: number = 100

  @CacheField(() => SortField, { nullable: true })
  @IsOptional()
  sort?: SortField = SortField.TITLE
}

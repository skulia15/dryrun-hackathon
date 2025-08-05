import { IsString } from 'class-validator'
import { Field, InputType, registerEnumType } from '@nestjs/graphql'
import { ElasticsearchIndexLocale } from '@/islandis/content-search-index-manager'
import { CustomPageUniqueIdentifier as CustomPageUniqueIdentifierEnum } from '@/islandis/shared/types'
import { CacheField } from '@/islandis/nest/graphql'

export const CustomPageUniqueIdentifier = CustomPageUniqueIdentifierEnum

registerEnumType(CustomPageUniqueIdentifierEnum, {
  name: 'CustomPageUniqueIdentifier',
})

@InputType()
export class GetCustomPageInput {
  @CacheField(() => CustomPageUniqueIdentifierEnum)
  uniqueIdentifier!: CustomPageUniqueIdentifierEnum

  @Field(() => String)
  @IsString()
  lang: ElasticsearchIndexLocale = 'is'
}

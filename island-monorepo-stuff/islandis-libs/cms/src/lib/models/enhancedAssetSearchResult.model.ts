import { Field, ObjectType } from '@nestjs/graphql'
import { CacheField } from '@/islandis/nest/graphql'
import { EnhancedAsset } from './enhancedAsset.model'

@ObjectType()
export class EnhancedAssetSearchResult {
  @CacheField(() => [EnhancedAsset])
  items!: EnhancedAsset[]

  @Field()
  total!: number
}

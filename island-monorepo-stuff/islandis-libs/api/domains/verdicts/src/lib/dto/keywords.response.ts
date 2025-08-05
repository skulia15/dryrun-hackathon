import { CacheField } from '@/islandis/nest/graphql'
import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType('WebVerdictKeyword')
class Keyword {
  @Field()
  label!: string
}

@ObjectType('WebVerdictKeywordsResponse')
export class KeywordsResponse {
  @CacheField(() => [Keyword])
  keywords!: Keyword[]
}

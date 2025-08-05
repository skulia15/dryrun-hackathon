import { CacheField } from '@/islandis/nest/graphql'
import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType('WebVerdictCaseType')
class CaseType {
  @Field()
  label!: string
}

@ObjectType('WebVerdictCaseTypesResponse')
export class CaseTypesResponse {
  @CacheField(() => [CaseType])
  caseTypes!: CaseType[]
}

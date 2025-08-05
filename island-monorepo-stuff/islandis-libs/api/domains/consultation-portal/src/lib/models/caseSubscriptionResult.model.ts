import { Field, ObjectType } from '@nestjs/graphql'
import { CaseSubscriptionType } from '@/islandis/clients/consultation-portal'

@ObjectType('ConsultationPortalCaseSubscriptionResult')
export class CaseSubscriptionResult {
  @Field(() => CaseSubscriptionType, { nullable: true })
  type?: CaseSubscriptionType
}

import { FeatureFlag, Features } from '@/islandis/nest/feature-flags'
import { InputType, Field, Int } from '@nestjs/graphql'

@InputType('ConsultationPortalCaseInput')
@FeatureFlag(Features.consultationPortalApplication)
export class GetCaseInput {
  @Field(() => Int)
  caseId = 0
}

import { RegulationType } from '@/islandis/regulations'
import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class CreateDraftRegulationInput {
  @Field(() => String, { nullable: true })
  type?: RegulationType
}

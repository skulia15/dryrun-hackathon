import { ISODate } from '@/islandis/regulations'
import { Field, InputType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@InputType()
export class UpdateDraftRegulationCancelInput {
  @Field(() => String)
  id!: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  date?: ISODate
}

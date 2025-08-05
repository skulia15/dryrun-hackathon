import { ScheduleType } from '@/islandis/clients/payment-schedule'
import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class GetScheduleDistributionInput {
  @Field(() => Number, { nullable: true })
  monthAmount?: number

  @Field(() => Number, { nullable: true })
  monthCount?: number

  @Field(() => ScheduleType)
  scheduleType!: ScheduleType

  @Field(() => Number)
  totalAmount!: number
}

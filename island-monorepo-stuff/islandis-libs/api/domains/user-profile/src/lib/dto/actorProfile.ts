import { Field, ObjectType } from '@nestjs/graphql'
import { PaginatedResponse } from '@/islandis/nest/pagination'

@ObjectType('UserProfileActorProfile')
export class ActorProfile {
  @Field(() => String)
  fromNationalId!: string

  @Field(() => Boolean)
  emailNotifications!: boolean
}

@ObjectType('UserProfileActorProfileResponse')
export class ActorProfileResponse extends PaginatedResponse(ActorProfile) {}

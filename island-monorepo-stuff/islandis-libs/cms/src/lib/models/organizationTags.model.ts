import { ObjectType } from '@nestjs/graphql'
import { CacheField } from '@/islandis/nest/graphql'
import { OrganizationTag } from './organizationTag.model'

@ObjectType()
export class OrganizationTags {
  @CacheField(() => [OrganizationTag])
  items?: OrganizationTag[]
}

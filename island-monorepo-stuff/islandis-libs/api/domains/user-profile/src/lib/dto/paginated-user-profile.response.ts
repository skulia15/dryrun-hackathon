import { ObjectType } from '@nestjs/graphql'

import { PaginatedResponse } from '@/islandis/nest/pagination'
import { AdminUserProfile } from '../adminUserProfile.model'

@ObjectType('UserProfileAdminProfilesResponse')
export class PaginatedUserProfileResponse extends PaginatedResponse(
  AdminUserProfile,
) {}

import { Args, Query, Resolver } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'
import { Audit } from '@/islandis/nest/audit'
import {
  CurrentUser,
  IdsUserGuard,
  Scopes,
  ScopesGuard,
} from '@/islandis/auth-nest-tools'
import type { User } from '@/islandis/auth-nest-tools'
import { ApiScope } from '@/islandis/auth/scopes'
import { StudentTrackHistory } from '../models/studentTrackHistory.model'
import { UniversityCareersService } from '../universityCareers.service'
import { StudentInfoInput } from '../dto/studentInfo.input'
import { Locale } from '@/islandis/shared/types'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Resolver(() => StudentTrackHistory)
@Audit({ namespace: '@island.is/api/university-careers' })
export class TrackHistoryResolver {
  constructor(private service: UniversityCareersService) {}

  @Query(() => StudentTrackHistory, {
    name: 'universityCareersStudentTrackHistory',
  })
  @Audit()
  async studentTrackHistory(
    @CurrentUser() user: User,
    @Args('input') input: StudentInfoInput,
  ): Promise<StudentTrackHistory | null> {
    return this.service.getStudentTrackHistory(user, input.locale as Locale)
  }
}

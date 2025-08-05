import { Args, Query, ResolveField, Resolver } from '@nestjs/graphql'
import { Inject, UseGuards } from '@nestjs/common'
import { Audit } from '@/islandis/nest/audit'
import {
  CurrentUser,
  IdsUserGuard,
  Scopes,
  ScopesGuard,
} from '@/islandis/auth-nest-tools'
import type { User } from '@/islandis/auth-nest-tools'
import { ApiScope } from '@/islandis/auth/scopes'
import { DownloadServiceConfig } from '@/islandis/nest/config'
import type { ConfigType } from '@/islandis/nest/config'
import { StudentTrack } from '../models/studentTrack.model'
import { UniversityCareersService } from '../universityCareers.service'
import { type Logger, LOGGER_PROVIDER } from '@/islandis/logging'
import { StudentInfoByUniversityInput } from '../dto/studentInfoByUniversity.input'
import { Locale } from '@/islandis/shared/types'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Resolver(() => StudentTrack)
@Audit({ namespace: '@island.is/api/university-careers' })
export class StudentTrackResolver {
  constructor(
    private service: UniversityCareersService,
    @Inject(DownloadServiceConfig.KEY)
    private readonly downloadServiceConfig: ConfigType<
      typeof DownloadServiceConfig
    >,
    @Inject(LOGGER_PROVIDER) private readonly logger: Logger,
  ) {}

  @Query(() => StudentTrack, {
    name: 'universityCareersStudentTrack',
    nullable: true,
  })
  @Audit()
  async studentTrack(
    @Args('input') input: StudentInfoByUniversityInput,
    @CurrentUser() user: User,
  ): Promise<StudentTrack | null> {
    if (!input.trackNumber) {
      return null
    }
    const student = await this.service.getStudentTrack(
      user,
      input.universityId,
      input.trackNumber,
      input.locale as Locale,
    )

    if (!student) {
      return null
    }

    return {
      ...student,
      downloadServiceURL: `${this.downloadServiceConfig.baseUrl}/download/v1/education/graduation/`,
    }
  }
}

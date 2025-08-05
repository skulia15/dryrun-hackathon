import {
  CompanyDTO,
  IndividualCourseValidationDto,
  IndividualDTO,
  SeminarsClientService,
} from '@/islandis/clients/seminars-ver'
import { User } from '@/islandis/auth-nest-tools'
import { Inject, Injectable } from '@nestjs/common'
import type { Logger } from '@/islandis/logging'
import { LOGGER_PROVIDER } from '@/islandis/logging'

@Injectable()
export class SeminarsService {
  constructor(
    @Inject(LOGGER_PROVIDER)
    private logger: Logger,
    private readonly seminarsService: SeminarsClientService,
  ) {}

  async isCompanyValid(auth: User, nationalId: string): Promise<CompanyDTO> {
    return this.seminarsService.isCompanyValid(auth, nationalId)
  }

  async checkIndividuals(
    auth: User,
    individuals: Array<IndividualCourseValidationDto>,
    courseID: string,
    nationalIdOfRegisterer?: string,
  ): Promise<Array<IndividualDTO>> {
    const returnedIndividuals = this.seminarsService.checkIndividuals(
      auth,
      individuals,
      courseID,
      nationalIdOfRegisterer,
    )
    return returnedIndividuals
  }
}

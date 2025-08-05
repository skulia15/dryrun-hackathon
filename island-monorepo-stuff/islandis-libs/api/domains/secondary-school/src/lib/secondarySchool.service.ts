import { Injectable } from '@nestjs/common'
import { User } from '@/islandis/auth-nest-tools'
import { SecondarySchoolProgram } from './graphql/models'
import { SecondarySchoolClient } from '@/islandis/clients/secondary-school'

@Injectable()
export class SecondarySchoolApi {
  constructor(private readonly secondarySchoolClient: SecondarySchoolClient) {}

  async getProgramsBySchoolId(
    auth: User,
    schoolId: string,
    isFreshman: boolean,
  ): Promise<SecondarySchoolProgram[]> {
    return this.secondarySchoolClient.getPrograms(auth, schoolId, isFreshman)
  }
}

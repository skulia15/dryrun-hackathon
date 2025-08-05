import { Injectable } from '@nestjs/common'
import { ProgramsApi } from '../../gen/fetch/apis'
import { IProgram } from '@/islandis/university-gateway'
import { logger } from '@/islandis/logging'
import { mapUglaPrograms } from '@/islandis/clients/university-application/university-of-iceland'

@Injectable()
export class IcelandUniversityOfTheArtsApplicationClient {
  constructor(private readonly programsApi: ProgramsApi) {}

  async getPrograms(): Promise<IProgram[]> {
    const res = await this.programsApi.activeProgramsGet()

    return mapUglaPrograms(res, 'iceland-university-of-the-arts')
  }
}

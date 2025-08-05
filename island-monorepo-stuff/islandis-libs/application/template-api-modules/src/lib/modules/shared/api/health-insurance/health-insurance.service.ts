import { Inject, Injectable } from '@nestjs/common'
import { TemplateApiModuleActionProps } from '../../../../types'
import { Auth, AuthMiddleware } from '@/islandis/auth-nest-tools'
import { BaseTemplateApiService } from '../../../base-template-api.service'
import { HealthcenterApi } from '@/islandis/clients/icelandic-health-insurance/rights-portal'
import type { Logger } from '@/islandis/logging'
import { LOGGER_PROVIDER } from '@/islandis/logging'

@Injectable()
export class HealthInsuranceService extends BaseTemplateApiService {
  constructor(
    @Inject(LOGGER_PROVIDER)
    private readonly logger: Logger,
    private healthcenterApi: HealthcenterApi,
  ) {
    super('Healthcenter')
    this.logger = logger.child({ context: 'HealthInsuranceService' })
  }

  private healthcenterApiWithAuth(auth: Auth) {
    return this.healthcenterApi.withMiddleware(new AuthMiddleware(auth))
  }

  async getCurrentHealthcenter({ auth }: TemplateApiModuleActionProps) {
    try {
      const healthCenter = await this.healthcenterApiWithAuth(
        auth,
      ).getCurrentHealthCenter()

      return healthCenter
    } catch (error) {
      this.logger.error('Failed getting current health center', error)
      return null
    }
  }
}

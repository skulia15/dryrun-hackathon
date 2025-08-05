import { Injectable } from '@nestjs/common'

import { User } from '@/islandis/auth-nest-tools'
import { FeatureFlagService, Features } from '@/islandis/nest/feature-flags'

@Injectable()
export class NationalRegistryV3FeatureService {
  constructor(private readonly featureFlagService: FeatureFlagService) {}

  getValue(user?: User): Promise<boolean> {
    return this.featureFlagService.getValue<boolean>(
      Features.isNationalRegistryV3DeceasedStatusEnabled,
      false,
      user,
    )
  }
}

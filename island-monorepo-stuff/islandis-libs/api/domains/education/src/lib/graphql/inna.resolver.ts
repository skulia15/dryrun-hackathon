import { Query, Resolver } from '@nestjs/graphql'

import { UseGuards } from '@nestjs/common'
import { Audit } from '@/islandis/nest/audit'
import {
  FeatureFlagGuard,
  FeatureFlag,
  Features,
} from '@/islandis/nest/feature-flags'

import {
  CurrentUser,
  IdsUserGuard,
  Scopes,
  ScopesGuard,
} from '@/islandis/auth-nest-tools'
import type { User } from '@/islandis/auth-nest-tools'
import { InnaClientService } from '@/islandis/clients/inna'
import { ApiScope } from '@/islandis/auth/scopes'

import { PeriodsModel } from './inna/periods.model'
import { DiplomaModel } from './inna/diplomas.model'

@Resolver()
@UseGuards(IdsUserGuard, ScopesGuard, FeatureFlagGuard)
@Scopes(ApiScope.education)
@Audit({ namespace: '@island.is/api/education-inna' })
export class InnaResolver {
  constructor(private innaService: InnaClientService) {}

  @Query(() => PeriodsModel, { name: 'innaPeriods' })
  @Audit()
  async innaPeriods(@CurrentUser() user: User): Promise<PeriodsModel | null> {
    const data = await this.innaService.getPeriods(user)
    return data
  }

  @Query(() => DiplomaModel, { name: 'innaDiplomas' })
  @Audit()
  async innaDiplomas(@CurrentUser() user: User): Promise<DiplomaModel | null> {
    const data = await this.innaService.getDiplomas(user)
    return data
  }
}

import { Query, Resolver } from '@nestjs/graphql'
import { ApiScope } from '@/islandis/auth/scopes'
import { UseGuards } from '@nestjs/common'
import { Audit } from '@/islandis/nest/audit'
import {
  IdsUserGuard,
  ScopesGuard,
  Scopes,
  CurrentUser,
} from '@/islandis/auth-nest-tools'
import type { User } from '@/islandis/auth-nest-tools'
import { OverviewService } from './overview.service'
import { InsuranceConfirmation } from './models/insuranceConfirmation.model'
import { InsuranceOverview } from './models/insuranceOverview.model'

@Resolver()
@UseGuards(IdsUserGuard, ScopesGuard)
@Audit({ namespace: '@island.is/api/rights-portal/overview' })
@Scopes(ApiScope.healthRightsStatus)
export class OverviewResolver {
  constructor(private readonly service: OverviewService) {}

  @Query(() => InsuranceConfirmation, {
    name: 'rightsPortalInsuranceConfirmation',
    nullable: true,
  })
  @Audit()
  getInsuranceConfirmation(
    @CurrentUser() user: User,
  ): Promise<InsuranceConfirmation | null> {
    return this.service.getInsuranceConfirmation(user)
  }

  @Query(() => InsuranceOverview, {
    name: 'rightsPortalInsuranceOverview',
    nullable: true,
  })
  @Audit()
  getInsuranceOverview(
    @CurrentUser() user: User,
  ): Promise<InsuranceOverview | null> {
    return this.service.getInsuranceOverview(user)
  }
}

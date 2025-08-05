import { UseGuards } from '@nestjs/common'
import { Resolver, Query, Args } from '@nestjs/graphql'

import { ApiScope } from '@/islandis/auth/scopes'
import type { User as AuthUser } from '@/islandis/auth-nest-tools'
import {
  IdsUserGuard,
  ScopesGuard,
  CurrentUser,
  Scopes,
} from '@/islandis/auth-nest-tools'
import { AuditService } from '@/islandis/nest/audit'

import { HealthInsuranceService } from '../healthInsurance.service'
import { IsHealthInsuredInput } from './dto'

const namespace = '@island.is/api/health-insurance'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Resolver(() => String)
export class HealthInsuranceResolver {
  constructor(
    private readonly healthInsuranceService: HealthInsuranceService,
    private readonly auditService: AuditService,
  ) {}

  @Query(() => Boolean, {
    name: 'healthInsuranceIsHealthInsured',
  })
  healthInsuranceIsHealthInsured(
    @CurrentUser() user: AuthUser,
    @Args('input', { nullable: true }) input: IsHealthInsuredInput,
  ): Promise<boolean> {
    return this.auditService.auditPromise(
      {
        auth: user,
        namespace,
        action: 'healthInsuranceIsHealthInsured',
      },

      this.healthInsuranceService.isHealthInsured(
        user.nationalId,
        input?.date ?? new Date(),
      ),
    )
  }
}

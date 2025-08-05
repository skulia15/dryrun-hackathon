import type { User } from '@/islandis/auth-nest-tools'
import {
  CurrentUser,
  IdsUserGuard,
  Scopes,
  ScopesGuard,
} from '@/islandis/auth-nest-tools'
import { ApiScope } from '@/islandis/auth/scopes'
import { LOGGER_PROVIDER, type Logger } from '@/islandis/logging'
import { Audit } from '@/islandis/nest/audit'
import {
  CodeOwner,
  ParsedUserAgent,
  type UserAgent,
} from '@/islandis/nest/core'
import { CodeOwners } from '@/islandis/shared/constants'

import type { Locale } from '@/islandis/shared/types'
import { Inject, UseGuards } from '@nestjs/common'
import { Args, Query, Resolver } from '@nestjs/graphql'
import { LicenseCollection } from '../dto/GenericLicenseCollection.dto'
import { GenericUserLicense } from '../dto/GenericUserLicense.dto'
import { GetGenericLicensesInput } from '../dto/GetGenericLicenses.input'
import { LicenseService } from '../licenseService.service'

@UseGuards(IdsUserGuard, ScopesGuard)
@CodeOwner(CodeOwners.Hugsmidjan)
@Scopes(ApiScope.internal, ApiScope.licenses)
@Resolver(() => LicenseCollection)
@Audit({ namespace: '@island.is/api/license-service' })
export class LicenseCollectionResolver {
  constructor(
    private readonly licenseServiceService: LicenseService,
    @Inject(LOGGER_PROVIDER) private readonly logger: Logger,
  ) {}

  @Query(() => [GenericUserLicense], {
    deprecationReason: 'Use genericLicenseCollection instead',
  })
  @Audit()
  async genericLicenses(
    @CurrentUser() user: User,
    @ParsedUserAgent() agent: UserAgent,
    @Args('locale', { type: () => String, nullable: true })
    locale: Locale = 'is',
    @Args('input', { nullable: true }) input?: GetGenericLicensesInput,
  ) {
    const collection = await this.licenseServiceService.getLicenseCollection(
      user,
      locale,
      {
        ...input,
        includedTypes: input?.includedTypes ?? ['DriversLicense'],
        excludedTypes: input?.excludedTypes,
        force: input?.force,
        onlyList: input?.onlyList,
      },
      agent,
    )

    return collection.licenses
  }

  @Query(() => LicenseCollection, {
    name: 'genericLicenseCollection',
  })
  @Audit()
  async genericLicenseCollection(
    @CurrentUser() user: User,
    @ParsedUserAgent() agent: UserAgent,
    @Args('locale', { type: () => String, nullable: true })
    locale: Locale = 'is',
    @Args('input') input: GetGenericLicensesInput,
  ) {
    const licenseCollection =
      await this.licenseServiceService.getLicenseCollection(
        user,
        locale,
        {
          ...input,
          includedTypes: input?.includedTypes ?? ['DriversLicense'],
          excludedTypes: input?.excludedTypes,
          force: input?.force,
          onlyList: input?.onlyList,
        },
        agent,
      )
    return licenseCollection
  }
}

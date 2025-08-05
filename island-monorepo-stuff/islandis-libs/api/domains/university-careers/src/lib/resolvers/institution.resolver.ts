import { Parent, ResolveField, Resolver } from '@nestjs/graphql'
import { Inject, UseGuards } from '@nestjs/common'
import { Audit } from '@/islandis/nest/audit'
import { IdsUserGuard, Scopes, ScopesGuard } from '@/islandis/auth-nest-tools'
import { ApiScope } from '@/islandis/auth/scopes'
import { Institution } from '../models/institution.model'
import { Loader } from '@/islandis/nest/dataloader'
import {
  type OrganizationLogoByReferenceIdDataLoader,
  OrganizationLogoByReferenceIdLoader,
  type OrganizationTitleByReferenceIdDataLoader,
  OrganizationTitleByReferenceIdLoader,
} from '@/islandis/cms'
import { UniversityContentfulReferenceIds } from '../universityCareers.types'
import { type Logger, LOGGER_PROVIDER } from '@/islandis/logging'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Resolver(() => Institution)
@Audit({ namespace: '@island.is/api/university-careers' })
export class InstitutionResolver {
  constructor(@Inject(LOGGER_PROVIDER) private readonly logger: Logger) {}

  @ResolveField('displayName', () => String, {
    nullable: true,
  })
  async resolveProviderName(
    @Parent() license: Institution,
    @Loader(OrganizationTitleByReferenceIdLoader)
    organizationTitleLoader: OrganizationTitleByReferenceIdDataLoader,
  ): Promise<string | undefined> {
    if (!license.id) {
      return
    }
    const refId = UniversityContentfulReferenceIds[license.id]
    const name = await organizationTitleLoader.load(refId)
    return name ?? undefined
  }

  @ResolveField('logoUrl', () => String, {
    nullable: true,
  })
  async resolveLogoUrl(
    @Parent() license: Institution,
    @Loader(OrganizationLogoByReferenceIdLoader)
    organizationLogoLoader: OrganizationLogoByReferenceIdDataLoader,
  ): Promise<string | undefined> {
    if (!license.id) {
      return
    }
    const refId = UniversityContentfulReferenceIds[license.id]
    const logo = await organizationLogoLoader.load(refId)

    return logo ?? undefined
  }
}

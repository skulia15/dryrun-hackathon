import { Query, Resolver, ResolveField, Parent } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'
import { ApiScope } from '@/islandis/auth/scopes'
import type { User } from '@/islandis/auth-nest-tools'
import {
  IdsUserGuard,
  ScopesGuard,
  CurrentUser,
  Scopes,
} from '@/islandis/auth-nest-tools'
import { DrivingLicenseService } from '../drivingLicense.service'
export * from '@/islandis/nest/audit'
import { QualityPhoto } from './models'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Resolver(QualityPhoto)
export class QualityPhotoResolver {
  constructor(private readonly drivingLicenseService: DrivingLicenseService) {}

  @ResolveField('dataUri', () => String, { nullable: true })
  resolveDataUri(
    @Parent() { hasQualityPhoto }: QualityPhoto,
    @CurrentUser() user: User,
  ): Promise<string | null> {
    return hasQualityPhoto
      ? this.drivingLicenseService.getQualityPhotoUri(user.authorization)
      : Promise.resolve(null)
  }

  @Query(() => QualityPhoto)
  drivingLicenseQualityPhoto(@CurrentUser() user: User) {
    return this.drivingLicenseService.getQualityPhoto(user.authorization)
  }
}

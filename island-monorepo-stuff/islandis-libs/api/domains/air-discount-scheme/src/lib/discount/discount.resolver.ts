import { UseGuards } from '@nestjs/common'
import { Query, Resolver } from '@nestjs/graphql'
import type { User } from '@/islandis/auth-nest-tools'
import { ApiScope } from '@/islandis/auth/scopes'
import {
  CurrentUser,
  IdsUserGuard,
  Scopes,
  ScopesGuard,
} from '@/islandis/auth-nest-tools'
import { Audit } from '@/islandis/nest/audit'
import { DiscountService } from './discount.service'
import { Discount } from '../models/discount.model'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Audit({ namespace: '@island.is/air-discount-scheme' })
@Resolver(() => Discount)
export class DiscountResolver {
  constructor(private discountService: DiscountService) {}

  @Query(() => [Discount], { name: 'airDiscountSchemeDiscounts' })
  @Audit()
  async getDiscount(@CurrentUser() user: User): Promise<Discount[]> {
    return this.discountService.getCurrentDiscounts(user)
  }
}

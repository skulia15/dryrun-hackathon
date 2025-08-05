import type { User } from '@/islandis/auth-nest-tools'
import {
  CurrentUser,
  IdsUserGuard,
  Scopes,
  ScopesGuard,
} from '@/islandis/auth-nest-tools'
import { ApiScope } from '@/islandis/auth/scopes'
import {
  FriggClientService,
  KeyOption,
  OrganizationModel,
} from '@/islandis/clients/mms/frigg'
import { UseGuards } from '@nestjs/common'
import { Args, Query, Resolver } from '@nestjs/graphql'

import { KeyOptionModel } from './frigg/keyOption.model'
import { FriggOptionListInput } from './frigg/optionList.input'
import { FriggOrganizationModel } from './frigg/organization.model'

@UseGuards(IdsUserGuard, ScopesGuard)
@Scopes(ApiScope.internal)
@Resolver()
export class FriggResolver {
  constructor(private readonly friggClientService: FriggClientService) {}

  @Query(() => [KeyOptionModel], { nullable: true })
  friggOptions(
    @CurrentUser() user: User,
    @Args('input', { type: () => FriggOptionListInput })
    input: FriggOptionListInput,
  ): Promise<KeyOption[]> {
    return this.friggClientService.getAllKeyOptions(user, input.type)
  }

  @Query(() => [FriggOrganizationModel], { nullable: true })
  friggSchoolsByMunicipality(
    @CurrentUser() user: User,
  ): Promise<OrganizationModel[]> {
    return this.friggClientService.getAllSchoolsByMunicipality(user)
  }
}

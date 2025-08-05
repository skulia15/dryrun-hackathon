import { ObjectType } from '@nestjs/graphql'

import { PaginatedResponse } from '@/islandis/nest/pagination'

import { Scope } from '../models/scope.model'

@ObjectType('AuthAdminScopesPayload')
export class ScopesPayload extends PaginatedResponse(Scope) {}

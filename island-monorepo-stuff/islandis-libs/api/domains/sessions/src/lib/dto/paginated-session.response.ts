import { ObjectType } from '@nestjs/graphql'

import { PaginatedResponse } from '@/islandis/nest/pagination'

import { Session } from '../models/session.model'

@ObjectType('SessionsPaginatedSessionResponse')
export class PaginatedSessionResponse extends PaginatedResponse(Session) {}

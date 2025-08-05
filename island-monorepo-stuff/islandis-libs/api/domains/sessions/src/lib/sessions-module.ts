import { Module } from '@nestjs/common'

import { AuthModule } from '@/islandis/api/domains/auth'
import { IdentityModule } from '@/islandis/api/domains/identity'
import { ClientsSessionsModule } from '@/islandis/clients/sessions'

import { SessionsResolver } from './sessions.resolver'
import { SessionsService } from './services/sessions.service'

@Module({
  imports: [AuthModule, ClientsSessionsModule, IdentityModule],
  providers: [SessionsResolver, SessionsService],
  exports: [],
})
export class SessionsModule {}

import { Module } from '@nestjs/common'
import { AuthModule } from '@/islandis/auth-nest-tools'
import { PassportsClientModule } from '@/islandis/clients/passports'

import { PassportResolver } from './passport.resolver'

@Module({
  providers: [PassportResolver],
  imports: [AuthModule, PassportsClientModule],
})
export class PassportModule {}

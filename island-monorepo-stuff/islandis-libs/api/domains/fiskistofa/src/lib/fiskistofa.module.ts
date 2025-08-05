import { Module } from '@nestjs/common'
import { FiskistofaResolver } from './fiskistofa.resolver'
import { FiskistofaClientModule } from '@/islandis/clients/fiskistofa'

@Module({
  imports: [FiskistofaClientModule],
  providers: [FiskistofaResolver],
})
export class FiskistofaModule {}

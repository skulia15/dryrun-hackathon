import { Module } from '@nestjs/common'
import { FinanceClientModule } from '@/islandis/clients/finance'
import { FinanceClientV2Module } from '@/islandis/clients/finance-v2'
import { FinanceResolver } from './api-domains-finance.resolver'

@Module({
  imports: [FinanceClientModule, FinanceClientV2Module],
  providers: [FinanceResolver],
})
export class FinanceModule {}

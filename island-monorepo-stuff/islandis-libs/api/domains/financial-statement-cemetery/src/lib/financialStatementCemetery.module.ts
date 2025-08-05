import { Module } from '@nestjs/common'
import { ConfigModule } from '@/islandis/nest/config'
import {
  FinancialStatementsInaoClientConfig,
  FinancialStatementsInaoClientModule,
  FinancialStatementsInaoClientService,
} from '@/islandis/clients/financial-statements-inao'
import { FinancialStatementCemeteryResolver } from './financialStatementCemetery.resolver'

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [FinancialStatementsInaoClientConfig],
    }),
    FinancialStatementsInaoClientModule,
  ],
  providers: [FinancialStatementCemeteryResolver],
  exports: [],
})
export class ApiDomainsFinancialStatementCemeteryModule {}

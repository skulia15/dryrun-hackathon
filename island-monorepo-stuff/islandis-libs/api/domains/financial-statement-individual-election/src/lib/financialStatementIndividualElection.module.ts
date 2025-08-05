import { Module } from '@nestjs/common'
import { ConfigModule } from '@/islandis/nest/config'
import {
  FinancialStatementsInaoClientConfig,
  FinancialStatementsInaoClientModule,
  FinancialStatementsInaoClientService,
} from '@/islandis/clients/financial-statements-inao'
import { FinancialStatementIndividualElectionResolver } from './financialStatementIndividualElection.resolver'
import { FinancialStatementIndividualElectionService } from './financialStatementIndividualElection.service'

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [FinancialStatementsInaoClientConfig],
    }),
    FinancialStatementsInaoClientModule,
  ],
  providers: [
    FinancialStatementIndividualElectionResolver,
    FinancialStatementIndividualElectionService,
    FinancialStatementsInaoClientService,
  ],
  exports: [FinancialStatementIndividualElectionService],
})
export class FinancialStatementIndividualElectionModule {}

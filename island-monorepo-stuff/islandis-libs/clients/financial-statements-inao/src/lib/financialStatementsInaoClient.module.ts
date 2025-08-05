import { Module } from '@nestjs/common'
import { ConfigModule } from '@/islandis/nest/config'

import { FinancialStatementsInaoClientConfig } from './financialStatementsInao.config'
import { FinancialStatementsInaoClientService } from './financialStatementsInaoClient.service'

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [FinancialStatementsInaoClientConfig],
    }),
  ],
  providers: [FinancialStatementsInaoClientService],
  exports: [FinancialStatementsInaoClientService],
})
export class FinancialStatementsInaoClientModule {}

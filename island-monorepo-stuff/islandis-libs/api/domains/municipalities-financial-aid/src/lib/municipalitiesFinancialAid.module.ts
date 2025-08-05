import { Module } from '@nestjs/common'
import { MunicipalitiesFinancialAidClientModule } from '@/islandis/clients/municipalities-financial-aid'
import { MunicipalitiesFinancialAidResolver } from './municipalitiesFinancialAid.resolver'
import { MunicipalitiesFinancialAidService } from './municipalitiesFinancialAid.service'

@Module({
  providers: [
    MunicipalitiesFinancialAidResolver,
    MunicipalitiesFinancialAidService,
  ],
  imports: [MunicipalitiesFinancialAidClientModule],
})
export class MunicipalitiesFinancialAidModule {}

import { Module } from '@nestjs/common'
import { MainResolver } from './graphql/main.resolver'
import { UniversityResolver } from './graphql/university.resolver'
import { UniversityGatewayApiClientModule } from '@/islandis/clients/university-gateway-api'
import { UniversityGatewayApi } from './universityGateway.service'
import { CmsModule } from '@/islandis/cms'

@Module({
  imports: [UniversityGatewayApiClientModule, CmsModule],
  providers: [MainResolver, UniversityResolver, UniversityGatewayApi],
  exports: [UniversityGatewayApi],
})
export class UniversityGatewayApiModule {}

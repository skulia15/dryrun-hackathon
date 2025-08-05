import { Module } from '@nestjs/common'
import { SharedTemplateAPIModule } from '../../shared'
import { NationalRegistryXRoadModule } from '@/islandis/api/domains/national-registry-x-road'
import { NewPrimarySchoolService } from './new-primary-school.service'
import { FriggClientModule } from '@/islandis/clients/mms/frigg'

@Module({
  imports: [
    SharedTemplateAPIModule,
    NationalRegistryXRoadModule,
    FriggClientModule,
  ],
  providers: [NewPrimarySchoolService],
  exports: [NewPrimarySchoolService],
})
export class NewPrimarySchoolModule {}

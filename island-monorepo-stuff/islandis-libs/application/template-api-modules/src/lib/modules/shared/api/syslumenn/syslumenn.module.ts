import { Module } from '@nestjs/common'
import { SyslumennClientModule } from '@/islandis/clients/syslumenn'
import { SyslumennService } from './syslumenn.service'

@Module({
  imports: [SyslumennClientModule],
  providers: [SyslumennService],
  exports: [SyslumennService],
})
export class SyslumennModule {}

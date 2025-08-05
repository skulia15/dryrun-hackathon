import { EmailModule } from '@/islandis/email-service'
import { ZendeskModule } from '@/islandis/clients/zendesk'
import { Module } from '@nestjs/common'
import { CommunicationsResolver } from './communications.resolver'
import { CommunicationsService } from './communications.service'
import { CmsModule } from '@/islandis/cms'
import { FileStorageModule } from '@/islandis/file-storage'

@Module({
  imports: [EmailModule, ZendeskModule, CmsModule, FileStorageModule],
  providers: [CommunicationsResolver, CommunicationsService],
})
export class CommunicationsModule {}

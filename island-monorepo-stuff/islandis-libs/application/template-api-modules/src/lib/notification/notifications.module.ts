import { Module } from '@nestjs/common'

import { UserNotificationClientModule } from '@/islandis/clients/user-notification'
import { NotificationsService } from './notifications.service'
import { LoggingModule } from '@/islandis/logging'

@Module({
  imports: [UserNotificationClientModule, LoggingModule],
  providers: [NotificationsService],
  exports: [NotificationsService],
})
export class ApplicationsNotificationsModule {}

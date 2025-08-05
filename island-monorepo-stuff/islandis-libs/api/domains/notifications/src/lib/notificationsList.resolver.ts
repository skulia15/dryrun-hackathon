import {
  Args,
  Context,
  Int,
  Query,
  ResolveField,
  Resolver,
  Parent,
} from '@nestjs/graphql'
import { IdsUserGuard, CurrentUser, Scopes } from '@/islandis/auth-nest-tools'
import type { User } from '@/islandis/auth-nest-tools'
import { Audit } from '@/islandis/nest/audit'
import { Inject, UseGuards } from '@nestjs/common'
import { OrganizationLogoByNationalIdLoader } from '@/islandis/cms'
import type {
  LogoUrl,
  OrganizationLogoByNationalIdDataLoader,
} from '@/islandis/cms'
import { NotificationsService } from './notifications.service'
import {
  NotificationSender,
  NotificationsInput,
  NotificationsResponse,
} from './notifications.model'
import type { Locale } from '@/islandis/shared/types'
import { LOGGER_PROVIDER, type Logger } from '@/islandis/logging'
import { Loader } from '@/islandis/nest/dataloader'
import { AUDIT_NAMESPACE } from './notifications.resolver'
import { DocumentsScope } from '@/islandis/auth/scopes'

const LOG_CATEGORY = 'notification-list-resolver'

@UseGuards(IdsUserGuard)
@Resolver(() => NotificationsResponse)
@Audit({ namespace: AUDIT_NAMESPACE })
@Scopes(DocumentsScope.main)
export class NotificationsListResolver {
  constructor(
    private readonly service: NotificationsService,
    @Inject(LOGGER_PROVIDER) private readonly logger: Logger,
  ) {}

  @Query(() => NotificationsResponse, {
    name: 'userNotifications',
    nullable: true,
  })
  @Audit()
  async getNotifications(
    @CurrentUser() user: User,
    @Args('input', { type: () => NotificationsInput, nullable: true })
    input: NotificationsInput,
    @Args('locale', { type: () => String, nullable: true })
    locale: Locale = 'is',
  ): Promise<NotificationsResponse | null> {
    let notifications: NotificationsResponse | null

    try {
      notifications = await this.service.getNotifications(locale, user, input)
    } catch (e) {
      this.logger.info('failed to get notifications', {
        locale,
        category: LOG_CATEGORY,
        error: e,
      })
      throw e
    }

    return notifications
  }

  @ResolveField('unseenCount', () => Int, {
    nullable: true,
  })
  async resolveNotificationsUnseenCount(
    @Context('req') { user }: { user: User },
  ): Promise<number | undefined> {
    const res = await this.service.getUnseenCount(user)
    return res?.unseenCount
  }

  @ResolveField('unreadCount', () => Int, {
    nullable: true,
  })
  async resolveNotificationsUnreadCount(
    @Context('req') { user }: { user: User },
  ): Promise<number | undefined> {
    const res = await this.service.getUnreadCount(user)
    return res?.unreadCount
  }
}

@UseGuards(IdsUserGuard)
@Resolver(() => NotificationSender)
export class NotificationSenderResolver {
  @ResolveField('logoUrl', () => String, { nullable: true })
  async resolveOrganisationLogoUrl(
    @Loader(OrganizationLogoByNationalIdLoader)
    organizationLogoLoader: OrganizationLogoByNationalIdDataLoader,
    @Parent() sender: NotificationSender,
  ): Promise<LogoUrl | undefined> {
    return organizationLogoLoader.load(sender?.id ?? '')
  }
}

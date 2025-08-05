import { Module } from '@nestjs/common'

import { CmsModule } from '@/islandis/cms'

import { CmsTranslationsService } from './cms-translations.service'
import { CmsTranslationsResolver } from './cms-translations.resolver'
import { IntlService } from './intl.service'

@Module({
  controllers: [],
  imports: [CmsModule],
  providers: [CmsTranslationsResolver, CmsTranslationsService, IntlService],
  exports: [CmsTranslationsService, IntlService],
})
export class CmsTranslationsModule {}

import { formatText } from '@/islandis/application/core'
import { Application } from '@/islandis/application/types'
import { useLocale } from '@/islandis/localization'
import { MessageDescriptor } from '@formatjs/intl'

export const useMsg = (application: Application) => {
  const { formatMessage } = useLocale()

  return (d: MessageDescriptor) => formatText(d, application, formatMessage)
}

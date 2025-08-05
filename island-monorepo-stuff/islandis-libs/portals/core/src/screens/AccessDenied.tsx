import { useLocale } from '@/islandis/localization'
import { useUserInfo } from '@/islandis/react-spa/bff'
import { checkDelegation } from '@/islandis/shared/utils'

import { m } from '../lib/messages'
import { Problem } from '@/islandis/react-spa/shared'

export const AccessDenied = () => {
  const { formatMessage } = useLocale()
  const user = useUserInfo()
  const isDelegation = user && checkDelegation(user)

  return (
    <Problem
      size="large"
      noBorder={false}
      tag={formatMessage(m.accessDenied)}
      title={
        isDelegation
          ? formatMessage(m.accessNeeded)
          : formatMessage(m.accessDenied)
      }
      message={
        isDelegation
          ? formatMessage(m.accessDeniedText)
          : formatMessage(m.accessNeededText)
      }
      imgSrc="./assets/images/jobsGrid.svg"
    />
  )
}

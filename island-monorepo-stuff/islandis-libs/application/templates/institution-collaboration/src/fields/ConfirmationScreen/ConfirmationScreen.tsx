import { Box, Bullet, BulletList, Stack } from '@/islandis/island-ui/core'
import React, { FC } from 'react'

import { FieldBaseProps } from '@/islandis/application/types'
import InstitutionIllustration from '../../assets/InstitutionIllustration'
import { formatText } from '@/islandis/application/core'
import { institutionApplicationMessages as m } from '../../lib/messages'
import { useLocale } from '@/islandis/localization'

const ConfirmationScreen: FC<React.PropsWithChildren<FieldBaseProps>> = ({
  application,
}) => {
  const { formatMessage } = useLocale()

  return (
    <Box marginTop={3}>
      <Stack space={6}>
        <BulletList>
          <Bullet>
            {formatText(
              m.confirmation.sectionConfirmBulletFirst,
              application,
              formatMessage,
            )}
          </Bullet>
          <Bullet>
            {formatText(
              m.confirmation.sectionConfirmBulletSecond,
              application,
              formatMessage,
            )}
          </Bullet>
          <Bullet>
            {formatText(
              m.confirmation.sectionConfirmBulletThird,
              application,
              formatMessage,
            )}
          </Bullet>
        </BulletList>
        <Box display="flex" justifyContent="center" size={1}>
          <InstitutionIllustration />
        </Box>
      </Stack>
    </Box>
  )
}

export default ConfirmationScreen

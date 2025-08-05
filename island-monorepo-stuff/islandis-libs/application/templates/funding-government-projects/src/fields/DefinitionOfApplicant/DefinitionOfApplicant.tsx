import React, { FC } from 'react'
import { formatText } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { Box, BulletList, Bullet } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { definitionOfApplicant } from '../../lib/messages'

export const DefinitionOfApplicant: FC<
  React.PropsWithChildren<FieldBaseProps>
> = ({ application }) => {
  const { formatMessage } = useLocale()

  return (
    <Box marginTop={3}>
      <BulletList type="ul">
        <Bullet>
          {formatText(
            definitionOfApplicant.general.bulletOne,
            application,
            formatMessage,
          )}
        </Bullet>
        <Bullet>
          {formatText(
            definitionOfApplicant.general.bulletTwo,
            application,
            formatMessage,
          )}
        </Bullet>
        <Bullet>
          {formatText(
            definitionOfApplicant.general.bulletThree,
            application,
            formatMessage,
          )}
        </Bullet>
      </BulletList>
    </Box>
  )
}

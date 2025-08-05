import { FC } from 'react'
import { Box } from '@/islandis/island-ui/core'
import { formatText, getValueViaPath } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { applicant } from '../lib/messages'
import { useLocale } from '@/islandis/localization'

export const QualityPhoto: FC<React.PropsWithChildren<FieldBaseProps>> = ({
  application,
}) => {
  const { formatMessage } = useLocale()

  const src = getValueViaPath(
    application.externalData,
    'qualityPhotoAndSignature.data.photoDataUri',
    '',
  ) as string

  return (
    <Box
      marginTop={4}
      marginBottom={3}
      style={{ width: '191px', height: '242px' }}
    >
      <img
        alt={
          formatText(
            applicant.labels.userInformation.qualityPhotoAltText,
            application,
            formatMessage,
          ) || ''
        }
        src={src}
        id="myimage"
      />
    </Box>
  )
}

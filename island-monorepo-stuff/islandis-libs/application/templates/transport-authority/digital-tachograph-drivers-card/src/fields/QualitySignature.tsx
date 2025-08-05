import { FC } from 'react'
import { Box } from '@/islandis/island-ui/core'
import { formatText, getValueViaPath } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { applicant } from '../lib/messages'
import { useLocale } from '@/islandis/localization'

export const QualitySignature: FC<React.PropsWithChildren<FieldBaseProps>> = ({
  application,
}) => {
  const { formatMessage } = useLocale()

  const src = getValueViaPath(
    application.externalData,
    'qualityPhotoAndSignature.data.signatureDataUri',
    '',
  ) as string

  return (
    <Box marginTop={4} marginBottom={3} width="full">
      <img
        alt={
          formatText(
            applicant.labels.userInformation.qualitySignatureAltText,
            application,
            formatMessage,
          ) || ''
        }
        src={src}
        id="mySignature"
      />
    </Box>
  )
}

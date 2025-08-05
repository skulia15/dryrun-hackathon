import React from 'react'
import { Box, ContentBlock, AlertMessage } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { formatText } from '@/islandis/application/core'
import { CustomField, FieldBaseProps } from '@/islandis/application/types'
import { m } from '../../lib/messages'
import DigitalService from '../../assets/DigitalServices'

interface PropTypes extends FieldBaseProps {
  field: CustomField
}

export const Congratulations = ({ application }: PropTypes): JSX.Element => {
  const { formatMessage } = useLocale()

  return (
    <Box>
      <Box marginTop={2} marginBottom={5}>
        <ContentBlock>
          <AlertMessage
            type="success"
            title={formatText(
              m.applicationCompleteAlertTitle,
              application,
              formatMessage,
            )}
            message={formatText(
              m.applicationCompleteAlertDescription,
              application,
              formatMessage,
            )}
          />
        </ContentBlock>
      </Box>
      <Box display="flex" justifyContent="center" width="full">
        <DigitalService />
      </Box>
    </Box>
  )
}

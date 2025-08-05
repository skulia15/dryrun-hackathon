import { Box, ContentBlock, AlertMessage } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { formatText } from '@/islandis/application/core'
import { CustomField, FieldBaseProps } from '@/islandis/application/types'
import { m } from '../lib/messages'

interface PropTypes extends FieldBaseProps {
  field: CustomField
}

export const Congratulations = ({ application }: PropTypes): JSX.Element => {
  const { formatMessage } = useLocale()

  return (
    <Box paddingTop={2}>
      <Box marginTop={2}>
        <ContentBlock>
          <AlertMessage
            type="success"
            title={`${formatText(
              m.finalAssessmentTitle,
              application,
              formatMessage,
            )}`}
            message={`${formatText(
              m.finalAssessmentDescription,
              application,
              formatMessage,
            )}`}
          />
        </ContentBlock>
      </Box>
    </Box>
  )
}

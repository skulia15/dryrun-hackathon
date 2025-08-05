import { Label, ReviewGroup } from '@/islandis/application/ui-components'
import { Box, TopicCard } from '@/islandis/island-ui/core'
import { ReviewGroupProps } from './props'
import { useLocale } from '@/islandis/localization'
import { getAttachments } from '../../../lib/additionalSupportForTheElderlyUtils'

export const Attachments = ({ application }: ReviewGroupProps) => {
  const { formatMessage } = useLocale()

  const attachments = getAttachments(application)

  return (
    attachments.length > 0 && (
      <ReviewGroup isLast={true}>
        {attachments.map((attach, index) => {
          return (
            <Box key={index} marginBottom={2}>
              <Label>{formatMessage(attach.label)}</Label>
              {attach.attachments.map((attachment) => {
                const nameArray = attachment.name?.split('.')
                const fileType = nameArray.pop()?.toUpperCase()
                const fileName = nameArray.join()
                return (
                  <Box key={attachment.key} marginY={1}>
                    <TopicCard tag={fileType || undefined}>
                      {fileName}
                    </TopicCard>
                  </Box>
                )
              })}
            </Box>
          )
        })}
      </ReviewGroup>
    )
  )
}

import { ReviewGroup, Label } from '@/islandis/application/ui-components'
import {
  GridColumn,
  GridRow,
  BulletList,
  Text,
  Bullet,
} from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { formatText } from '@/islandis/application/core'

import { pensionSupplementFormMessage } from '../../../lib/messages'
import { ReviewGroupProps } from './props'
import {
  getApplicationAnswers,
  getApplicationReasonOptions,
} from '../../../lib/pensionSupplementUtils'

export const ApplicationReason = ({
  application,
  editable,
  goToScreen,
}: ReviewGroupProps) => {
  const { applicationReason } = getApplicationAnswers(application.answers)
  const { formatMessage } = useLocale()
  const applicationReasonOptions = getApplicationReasonOptions()

  const reasons = applicationReason.map((reason) => {
    return applicationReasonOptions.find((option) => option.value === reason)
      ?.label
  })

  return (
    <ReviewGroup
      isLast
      isEditable={editable}
      editAction={() => goToScreen?.('applicationReason')}
    >
      <GridRow>
        <GridColumn span={['12/12', '12/12', '12/12', '12/12']}>
          <Label>
            {formatMessage(
              pensionSupplementFormMessage.applicationReason.title,
            )}
          </Label>
          <BulletList type="ul">
            {reasons.map((reason, index) => {
              return (
                <Bullet key={index}>
                  <Text>
                    {reason && formatText(reason, application, formatMessage)}
                  </Text>
                </Bullet>
              )
            })}
          </BulletList>
        </GridColumn>
      </GridRow>
    </ReviewGroup>
  )
}

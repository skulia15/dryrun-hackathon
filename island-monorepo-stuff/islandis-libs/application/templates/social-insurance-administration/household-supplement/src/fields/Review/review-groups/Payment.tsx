import {
  DataValue,
  ReviewGroup,
  formatBankInfo,
} from '@/islandis/application/ui-components'
import { GridColumn, GridRow } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { socialInsuranceAdministrationMessage } from '@/islandis/application/templates/social-insurance-administration-core/lib/messages'
import { ReviewGroupProps } from './props'
import { getApplicationAnswers } from '../../../lib/householdSupplementUtils'

export const Payment = ({
  application,
  editable,
  goToScreen,
}: ReviewGroupProps) => {
  const { bank } = getApplicationAnswers(application.answers)

  const { formatMessage } = useLocale()

  return (
    <ReviewGroup
      isLast
      isEditable={editable}
      editAction={() => goToScreen?.('paymentInfo')}
    >
      <GridRow>
        <GridColumn span={['12/12', '12/12', '12/12', '5/12']}>
          <DataValue
            label={formatMessage(
              socialInsuranceAdministrationMessage.payment.bank,
            )}
            value={formatBankInfo(bank)}
          />
        </GridColumn>
      </GridRow>
    </ReviewGroup>
  )
}

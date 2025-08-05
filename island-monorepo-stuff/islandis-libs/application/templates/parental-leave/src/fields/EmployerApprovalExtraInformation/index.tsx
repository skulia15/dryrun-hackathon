import React, { FC } from 'react'

import { Application, RecordObject, Field } from '@/islandis/application/types'
import { GridColumn, GridRow } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { DataValue } from '@/islandis/application/ui-components'

import { parentalLeaveFormMessages } from '../../lib/messages'
import { useUnion as useUnionOptions } from '../../hooks/useUnion'
import { usePensionFund as usePensionFundOptions } from '../../hooks/usePensionFund'
import {
  getApplicationAnswers,
  getSelectOptionLabel,
} from '../../lib/parentalLeaveUtils'

interface ScreenProps {
  application: Application
  field: Field
  errors?: RecordObject
}

const EmployerApprovalExtraInformation: FC<
  React.PropsWithChildren<ScreenProps>
> = ({ application }) => {
  const pensionFundOptions = usePensionFundOptions()
  const unionOptions = useUnionOptions()
  const { formatMessage } = useLocale()
  const { pensionFund, union } = getApplicationAnswers(application.answers)

  return (
    <GridRow marginTop={2}>
      <GridColumn span={['12/12', '12/12', '12/12', '5/12']}>
        <DataValue
          label={formatMessage(
            parentalLeaveFormMessages.shared.salaryLabelPensionFund,
          )}
          value={getSelectOptionLabel(pensionFundOptions, pensionFund) ?? ''}
        />
      </GridColumn>

      <GridColumn
        paddingTop={[2, 2, 2, 0]}
        span={['12/12', '12/12', '12/12', '5/12']}
      >
        <DataValue
          label={formatMessage(
            parentalLeaveFormMessages.shared.salaryLabelUnion,
          )}
          value={getSelectOptionLabel(unionOptions, union) ?? ''}
        />
      </GridColumn>
    </GridRow>
  )
}

export default EmployerApprovalExtraInformation

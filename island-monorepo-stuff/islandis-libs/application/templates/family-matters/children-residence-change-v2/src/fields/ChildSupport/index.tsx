import React from 'react'
import { useIntl } from 'react-intl'
import { Terms } from '@/islandis/application/templates/family-matters-core/fields'
import { DescriptionText } from '@/islandis/application/templates/family-matters-core/components'
import { childSupport } from '../../lib/messages'
import { CRCFieldBaseProps } from '../../types'

const ChildSupport = ({ field, error }: CRCFieldBaseProps) => {
  const { id, disabled } = field
  const { formatMessage } = useIntl()
  return (
    <Terms
      id={id}
      error={error}
      disabled={disabled}
      options={[
        {
          value: 'yes',
          label: formatMessage(childSupport.childBenefitCheckbox.label),
        },
      ]}
    >
      <DescriptionText text={childSupport.general.description} />
    </Terms>
  )
}

export default ChildSupport

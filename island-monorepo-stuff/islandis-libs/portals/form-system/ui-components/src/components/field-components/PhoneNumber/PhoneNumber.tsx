import { FormSystemField } from '@/islandis/api/schema'
import {
  GridRow as Row,
  GridColumn as Column,
  PhoneInput,
} from '@/islandis/island-ui/core'
import { useIntl } from 'react-intl'
import { m } from '../../../lib/messages'

interface Props {
  item: FormSystemField
}

export const PhoneNumber = ({ item }: Props) => {
  const { formatMessage } = useIntl()
  return (
    <Row>
      <Column>
        <PhoneInput
          label={formatMessage(m.phoneNumber)}
          placeholder="Símanúmer"
          name="phoneNumber"
          required={item.isRequired ?? false}
        />
      </Column>
    </Row>
  )
}

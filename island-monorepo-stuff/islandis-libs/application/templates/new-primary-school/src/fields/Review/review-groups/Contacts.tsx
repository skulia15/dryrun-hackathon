import { coreErrorMessages } from '@/islandis/application/core'
import { FieldComponents, FieldTypes } from '@/islandis/application/types'
import {
  Label,
  ReviewGroup,
  formatPhoneNumber,
  removeCountryCode,
} from '@/islandis/application/ui-components'
import { StaticTableFormField } from '@/islandis/application/ui-fields'
import {
  Box,
  GridColumn,
  GridRow,
  SkeletonLoader,
  Text,
} from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { format as formatKennitala } from 'kennitala'
import { useFriggOptions } from '../../../hooks/useFriggOptions'
import { OptionsType } from '../../../lib/constants'
import { newPrimarySchoolMessages } from '../../../lib/messages'
import {
  getApplicationAnswers,
  getSelectedOptionLabel,
} from '../../../lib/newPrimarySchoolUtils'
import { ReviewGroupProps } from './props'

export const Contacts = ({
  application,
  editable,
  goToScreen,
}: ReviewGroupProps) => {
  const { formatMessage } = useLocale()
  const { contacts } = getApplicationAnswers(application.answers)

  const {
    options: relationFriggOptions,
    loading,
    error,
  } = useFriggOptions(OptionsType.RELATION)

  const rows = contacts.map((r) => {
    return [
      r.fullName,
      formatPhoneNumber(removeCountryCode(r.phoneNumber ?? '')),
      formatKennitala(r.nationalId),
      getSelectedOptionLabel(relationFriggOptions, r.relation) ?? '',
    ]
  })

  return (
    <ReviewGroup
      isEditable={editable}
      editAction={() => goToScreen?.('contacts')}
    >
      {loading ? (
        <SkeletonLoader height={40} width="80%" borderRadius="large" />
      ) : (
        <GridRow>
          <GridColumn span="12/12">
            <Label>
              {formatMessage(
                newPrimarySchoolMessages.childrenNGuardians
                  .contactsSubSectionTitle,
              )}
            </Label>
            {contacts?.length > 0 && (
              <Box paddingTop={3}>
                <StaticTableFormField
                  application={application}
                  field={{
                    type: FieldTypes.STATIC_TABLE,
                    component: FieldComponents.STATIC_TABLE,
                    children: undefined,
                    id: 'contactsTable',
                    header: [
                      newPrimarySchoolMessages.shared.fullName,
                      newPrimarySchoolMessages.shared.phoneNumber,
                      newPrimarySchoolMessages.shared.nationalId,
                      newPrimarySchoolMessages.shared.relation,
                    ],
                    rows,
                  }}
                />
              </Box>
            )}
            {error && (
              <Text marginTop={1} variant="eyebrow" color="red600">
                {formatMessage(coreErrorMessages.failedDataProvider)}
              </Text>
            )}
          </GridColumn>
        </GridRow>
      )}
    </ReviewGroup>
  )
}

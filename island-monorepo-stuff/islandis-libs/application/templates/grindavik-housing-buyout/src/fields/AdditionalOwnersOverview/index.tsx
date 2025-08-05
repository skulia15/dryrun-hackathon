import { FieldBaseProps, StaticText } from '@/islandis/application/types'
import { GrindavikHousingBuyout } from '../../lib/dataSchema'
import {
  Box,
  Divider,
  GridColumn,
  GridRow,
  Stack,
  Text,
} from '@/islandis/island-ui/core'
import { applicantInformationMessages } from '@/islandis/application/ui-forms'
import { useLocale } from '@/islandis/localization'
import { format as formatNationalId } from 'kennitala'
import { formatTextWithLocale } from '@/islandis/application/core'
import * as m from '../../lib/messages'
import {
  formatBankInfo,
  formatPhoneNumber,
  removeCountryCode,
} from '@/islandis/application/ui-components'
import { Locale } from '@/islandis/shared/types'

const KeyValue = ({ label, value }: { label: StaticText; value: string }) => {
  const { formatMessage } = useLocale()
  return (
    <Box>
      <Text variant="h4" as="h4">
        {formatMessage(label)}
      </Text>
      <Text>{value}</Text>
    </Box>
  )
}

export const AdditionalOwnersOverview = ({
  application,
  field,
}: FieldBaseProps<GrindavikHousingBuyout>) => {
  const additionalOwners = application.answers.additionalOwners ?? []
  const { formatMessage, lang: locale } = useLocale()

  return (
    <Box>
      <Box marginBottom={3}>
        <Text variant="h3" marginBottom={3}>
          {formatTextWithLocale(
            field.title ?? '',
            application,
            locale as Locale,
            formatMessage,
          )}
        </Text>
        <Stack space={6} dividers>
          {additionalOwners.map((owner, index) => (
            <Box key={`${field.id}-${index}`}>
              <GridRow rowGap={3}>
                <GridColumn span="1/2">
                  <KeyValue
                    label={applicantInformationMessages.labels.name}
                    value={owner.name ?? ''}
                  />
                </GridColumn>
                <GridColumn span="1/2">
                  <KeyValue
                    label={applicantInformationMessages.labels.nationalId}
                    value={formatNationalId(owner.nationalId ?? '')}
                  />
                </GridColumn>
                <GridColumn span="1/2">
                  <KeyValue
                    label={applicantInformationMessages.labels.email}
                    value={owner.email ?? ''}
                  />
                </GridColumn>
                <GridColumn span="1/2">
                  <KeyValue
                    label={applicantInformationMessages.labels.tel}
                    value={formatPhoneNumber(
                      removeCountryCode(owner.phone ?? ''),
                    )}
                  />
                </GridColumn>
                <GridColumn span="1/2">
                  <KeyValue
                    label={m.application.applicant.bankInfo}
                    value={formatBankInfo(owner.bankInfo)}
                  />
                </GridColumn>
              </GridRow>
            </Box>
          ))}
        </Stack>
      </Box>
      <Box paddingY={2}>
        <Divider />
      </Box>
    </Box>
  )
}

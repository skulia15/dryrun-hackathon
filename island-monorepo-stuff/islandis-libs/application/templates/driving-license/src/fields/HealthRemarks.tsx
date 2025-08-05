import { FC, useEffect } from 'react'
import { Box, AlertMessage } from '@/islandis/island-ui/core'
import { getValueViaPath, NO, YES } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { m } from '../lib/messages'
import { useLocale } from '@/islandis/localization'
import { useFormContext } from 'react-hook-form'
import { codesRequiringHealthCertificate } from '../lib/constants'
import { DrivingLicense, Remark } from '../lib/types'

const HealthRemarks: FC<React.PropsWithChildren<FieldBaseProps>> = ({
  application,
}) => {
  const { formatMessage } = useLocale()
  const remarks: Remark[] =
    getValueViaPath<DrivingLicense>(
      application.externalData,
      'currentLicense.data',
    )?.remarks || []

  const { setValue } = useFormContext()

  useEffect(() => {
    setValue(
      'hasHealthRemarks',
      remarks.some((r) => codesRequiringHealthCertificate.includes(r.code))
        ? YES
        : NO,
    )
  }, [remarks, setValue])

  return (
    <Box marginBottom={3}>
      <AlertMessage
        type="warning"
        title={formatMessage(m.healthRemarksTitle)}
        message={
          formatMessage(m.healthRemarksDescription) +
            ' ' +
            remarks?.map((r) => r.description).join(', ') || ''
        }
      />
    </Box>
  )
}

export default HealthRemarks

import React, { FC } from 'react'
import { DefaultEvents, FieldBaseProps } from '@/islandis/application/types'
import { PaymentPending } from '@/islandis/application/ui-components'

export const PaymentPendingFormField: FC<
  React.PropsWithChildren<FieldBaseProps>
> = ({ application, refetch }) => {
  return (
    <PaymentPending
      application={application}
      refetch={refetch}
      targetEvent={DefaultEvents.SUBMIT}
    />
  )
}

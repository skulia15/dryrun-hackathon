import { m } from '../lib/messages'
import {
  buildForm,
  buildSection,
  buildCustomField,
} from '@/islandis/application/core'
import { Form, FormModes } from '@/islandis/application/types'

export const payment: Form = buildForm({
  id: 'DrivingLicenseApplicationPaymentForm',
  mode: FormModes.IN_PROGRESS,
  renderLastScreenButton: false,
  children: [
    buildSection({
      id: 'awaitingPayment',
      title: m.paymentCapital,
      children: [
        buildCustomField({
          component: 'PaymentPending',
          id: 'paymentPendingField',
        }),
      ],
    }),
  ],
})

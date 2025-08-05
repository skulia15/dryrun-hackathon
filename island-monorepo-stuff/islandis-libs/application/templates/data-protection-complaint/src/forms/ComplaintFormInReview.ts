import { buildForm } from '@/islandis/application/core'
import { Form } from '@/islandis/application/types'
import { buildFormConclusionSection } from '@/islandis/application/ui-forms'
import { application } from '../lib/messages'
import { confirmation } from '../lib/messages/confirmation'
import { SubmittedApplicationData } from '../shared'

export const ComplaintFormInReview: Form = buildForm({
  id: 'DataProtectionComplaintFormInReview',
  title: application.name,
  children: [
    buildFormConclusionSection({
      alertTitle: confirmation.labels.alertTitle,
      expandableHeader: confirmation.labels.expandableHeader,
      expandableDescription: confirmation.labels.description,
      conclusionLinkS3FileKey: (application) => {
        const submitData = application.externalData
          .sendApplication as SubmittedApplicationData

        return submitData.data?.applicationPdfKey ?? ''
      },
      conclusionLinkLabel: confirmation.labels.pdfLink,
    }),
  ],
})

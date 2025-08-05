import React from 'react'
import { useLocale } from '@/islandis/localization'
import { Box, Text, toast } from '@/islandis/island-ui/core'
import { m } from '../../../lib/messages'
import {
  EndpointsForm,
  EndpointsFormData,
} from '../../../components/Forms/EndpointsForm'
import { PortalModuleComponent } from '@/islandis/portals/core'

const EditEndpoints: PortalModuleComponent = ({ userInfo }) => {
  const { formatMessage } = useLocale()

  const submitFormData = async (formData: EndpointsFormData) => {
    console.log(formData)
    toast.success('Endapunktur vistaður')
  }

  const handleSubmit = (data: EndpointsFormData) => {
    submitFormData(data)
  }
  return (
    <Box marginBottom={[2, 3, 5]}>
      <Box marginBottom={4}>
        <Text variant="h3" as="h1">
          {formatMessage(m.SettingsEditEndPointsTitle)}
        </Text>
      </Box>
      <EndpointsForm onSubmit={handleSubmit} />
    </Box>
  )
}

export default EditEndpoints

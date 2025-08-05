import React from 'react'

import { Box } from '@/islandis/island-ui/core'
import { useNamespaces } from '@/islandis/localization'
import { StudentAssessmentTable } from './components/StudentAssessmentTable'
import { FootNote, MMS_SLUG } from '@/islandis/portals/my-pages/core'

const EducationStudentAssessment = () => {
  useNamespaces('sp.education-student-assessment')

  return (
    <Box marginBottom={[6, 6, 10]}>
      <StudentAssessmentTable />
      <FootNote serviceProviderSlug={MMS_SLUG} />
    </Box>
  )
}

export default EducationStudentAssessment

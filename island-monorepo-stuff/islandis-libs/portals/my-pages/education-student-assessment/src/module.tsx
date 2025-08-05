import { lazy } from 'react'
import { ApiScope } from '@/islandis/auth/scopes'
import { PortalModule } from '@/islandis/portals/core'
import { EducationStudentAssessmentPaths } from './lib/paths'
import { m } from '@/islandis/portals/my-pages/core'

const EducationStudentAssessment = lazy(() =>
  import('./screens/EducationStudentAssessment/EducationStudentAssessment'),
)

export const educationStudentAssessmentModule: PortalModule = {
  name: 'Samræmd könnunarpróf',
  enabled: ({ isCompany }) => !isCompany,
  routes: ({ userInfo }) => [
    {
      name: m.educationStudentAssessment,
      path: EducationStudentAssessmentPaths.EducationStudentAssessment,
      enabled: userInfo.scopes.includes(ApiScope.education),
      element: <EducationStudentAssessment />,
    },
  ],
}

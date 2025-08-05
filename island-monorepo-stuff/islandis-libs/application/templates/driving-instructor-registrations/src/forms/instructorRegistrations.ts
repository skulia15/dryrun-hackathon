import {
  buildForm,
  buildSection,
  buildExternalDataProvider,
  buildDataProviderItem,
  buildCustomField,
} from '@/islandis/application/core'
import {
  Form,
  FormModes,
  GetTeacherRightsApi,
  HasTeachingRightsApi,
  NationalRegistryUserApi,
} from '@/islandis/application/types'
import { m } from '../lib/messages'

export const getInstructorRegistrations = (allowBELicense = false): Form => {
  return buildForm({
    id: 'InstructorRegistrationsTemplate',
    mode: FormModes.DRAFT,
    renderLastScreenButton: false,
    children: [
      buildSection({
        id: 'externalData',
        title: m.dataCollectionTitle,
        children: [
          buildExternalDataProvider({
            id: 'approveExternalData',
            title: m.dataCollectionTitle,
            subTitle: m.dataCollectionSubtitle,
            checkboxLabel: m.dataCollectionCheckboxLabel,
            dataProviders: [
              buildDataProviderItem({
                provider: HasTeachingRightsApi,
                title: m.dataCollectionTeachersRightsTitle,
                subTitle: m.dataCollectionTeachersRightsSubtitle,
              }),
              buildDataProviderItem({
                provider: NationalRegistryUserApi,
                title: '',
                subTitle: '',
              }),
              buildDataProviderItem({
                provider: allowBELicense ? GetTeacherRightsApi : undefined,
                title: '',
                subTitle: '',
              }),
            ],
          }),
        ],
      }),
      buildSection({
        id: 'students',
        title: m.studentsOverviewSideTitle,
        children: [
          buildCustomField(
            {
              title: '',
              id: 'table',
              component: 'StudentsOverview',
            },
            {
              allowBELicense: allowBELicense,
            },
          ),
        ],
      }),
    ],
  })
}

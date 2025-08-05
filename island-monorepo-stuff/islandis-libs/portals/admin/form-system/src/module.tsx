import { lazy } from 'react'
import { AdminPortalScope } from '@/islandis/auth/scopes'
import { PortalModule } from '@/islandis/portals/core'
import { FormSystemPaths } from './lib/paths'
import { formsLoader } from './screens/Forms/Forms.loader'
import { formLoader } from './screens/Form/Form.loader'
import { m } from '@/islandis/form-system/ui'
import { Admin } from './screens/Admin/Admin'
import { adminLoader } from './screens/Admin/Admin.loader'
import { applicationsLoader } from './screens/Applications/Applications.loader'
import { Applications } from './screens/Applications/Applications'

const Forms = lazy(() => import('./screens/Forms/Forms'))

const Form = lazy(() => import('./screens/Form/Form'))

const allowedScopes: string[] = [
  AdminPortalScope.formSystem,
  AdminPortalScope.formSystemAdmin,
]

export const formSystemModule: PortalModule = {
  name: m.rootName,
  layout: 'full',
  enabled: ({ userInfo }) =>
    userInfo.scopes.some((scope) => allowedScopes.includes(scope)),
  routes: (props) => {
    return [
      {
        name: m.rootName,
        path: FormSystemPaths.FormSystemRoot,
        element: <Forms />,
        loader: formsLoader(props),
      },
      {
        name: m.rootName,
        path: FormSystemPaths.Form,
        element: <Form />,
        loader: formLoader(props),
      },
      {
        name: m.rootName,
        path: FormSystemPaths.Admin,
        element: <Admin />,
        loader: adminLoader(props),
      },
      {
        name: m.rootName,
        path: FormSystemPaths.Applications,
        element: <Applications />,
        loader: applicationsLoader(props),
      },
    ]
  },
}

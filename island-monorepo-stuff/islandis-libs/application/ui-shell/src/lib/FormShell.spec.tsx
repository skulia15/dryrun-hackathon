import '@testing-library/jest-dom'
import { act, render, screen } from '@testing-library/react'
import { z } from 'zod'

import { ApolloProvider } from '@apollo/client'
import { buildDescriptionField, buildForm } from '@/islandis/application/core'
import { client } from '@/islandis/application/graphql'
import {
  Application,
  ApplicationStatus,
  ApplicationTypes,
  Form,
} from '@/islandis/application/types'
import { applicationSystemScopes } from '@/islandis/auth/scopes'
import { LocaleProvider } from '@/islandis/localization'
import { BffProvider, createMockedInitialState } from '@/islandis/react-spa/bff'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { FormShell } from './FormShell'

const mockedInitialState = createMockedInitialState({
  scopes: applicationSystemScopes,
})

describe(' FormShell', () => {
  const applicant = '1111112219'
  const application: Application = {
    id: '12315151515',
    assignees: [],
    typeId: ApplicationTypes.PARENTAL_LEAVE,
    externalData: {},
    answers: {},
    applicant,
    state: 'draft',
    modified: new Date(),
    created: new Date(),
    status: ApplicationStatus.IN_PROGRESS,
    applicantActors: [],
  }
  const form: Form = buildForm({
    id: 'ParentalLeaveForm',
    title: 'Umsókn um fæðingarorlof',
    children: [
      buildDescriptionField({
        id: 'intro',
        title: 'velkomin',
        description: 'This is an awesome application',
      }),
    ],
  })

  const routes = [
    {
      path: '/',
      element: (
        <FormShell
          application={application}
          dataSchema={z.object({})}
          form={form}
          nationalRegistryId={applicant}
        />
      ),
    },
  ]

  const router = createMemoryRouter(routes, {
    initialEntries: ['/'],
  })

  it('should render successfully', async () => {
    let baseElement

    const wrapper = await render(
      <ApolloProvider client={client}>
        <LocaleProvider locale="is" messages={{}}>
          <BffProvider
            applicationBasePath="/umsoknir"
            mockedInitialState={mockedInitialState}
          >
            <RouterProvider router={router} />
          </BffProvider>
        </LocaleProvider>
      </ApolloProvider>,
    )

    await act(async () => {
      baseElement = wrapper.baseElement
    })

    expect(baseElement).toBeTruthy()
  })

  it('should render the application title', async () => {
    await act(async () => {
      render(
        <ApolloProvider client={client}>
          <LocaleProvider locale="is" messages={{}}>
            <BffProvider
              applicationBasePath="/umsoknir"
              mockedInitialState={mockedInitialState}
            >
              <RouterProvider router={router} />
            </BffProvider>
          </LocaleProvider>
        </ApolloProvider>,
      )
    })

    expect(
      await screen.findByText(`Umsókn um fæðingarorlof`),
    ).toBeInTheDocument()
  })
})

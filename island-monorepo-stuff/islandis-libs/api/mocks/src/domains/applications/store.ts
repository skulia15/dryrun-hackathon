import { application } from './factories'
import { createStore, faker } from '@/islandis/shared/mocking'

export const store = createStore(() => {
  faker.seed(100)

  const applications = application
    .list(10)
    .concat([application({ applicant: '0000000000' })])
    .concat([application({ applicant: '0000000000', typeId: 'ParentalLeave' })])

  return { applications }
})

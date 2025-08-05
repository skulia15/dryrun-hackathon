import { ApplicationTemplateHelper } from '@/islandis/application/core'
import { DefaultEvents } from '@/islandis/application/types'
import { createApplication } from '@/islandis/application/testing'
import { States } from './constants'
import ExamplePaymentTemplate from './examplePaymentTemplate'

describe('Example payment template', () => {
  describe('state transitions', () => {
    it('should transition from draft to payment', () => {
      const helper = new ApplicationTemplateHelper(
        createApplication({
          state: States.DRAFT,
        }),
        ExamplePaymentTemplate,
      )
      const [hasChanged, newState] = helper.changeState({
        type: DefaultEvents.PAYMENT,
      })
      expect(hasChanged).toBe(true)
      expect(newState).toBe(States.PAYMENT)
    })

    it('should transition from payment to done', () => {
      const helper = new ApplicationTemplateHelper(
        createApplication({
          state: States.PAYMENT,
        }),
        ExamplePaymentTemplate,
      )
      const [hasChanged, newState] = helper.changeState({
        type: DefaultEvents.SUBMIT,
      })
      expect(hasChanged).toBe(true)
      expect(newState).toBe(States.DONE)
    })
  })
})

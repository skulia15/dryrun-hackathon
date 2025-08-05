import { getValueViaPath, YES } from '@/islandis/application/core'
import { FormValue } from '@/islandis/application/types'
import { FeatureFlagClient } from '@/islandis/feature-flags'

export const allowFakeCondition =
  (result = YES) =>
  (answers: FormValue) =>
    getValueViaPath(answers, 'fakeData.useFakeData') === result

export const truthyFeatureFromClient = async (
  featureFlagClient: FeatureFlagClient,
  key: string,
): Promise<boolean> => {
  return !!(await featureFlagClient.getValue(key, false))
}

import { getValueViaPath } from '@/islandis/application/core'
import { FieldBaseProps } from '@/islandis/application/types'
import { Text } from '@/islandis/island-ui/core'
import { FC } from 'react'

export const OverviewOtherDocuments: FC<
  React.PropsWithChildren<FieldBaseProps>
> = ({ application }) => {
  const { answers } = application
  const files = getValueViaPath<{ key: string; name: string }[]>(
    answers,
    'heirsAdditionalInfoFilesOtherDocuments',
  )
  return files?.map((file) => <Text key={file.key}>{file.name}</Text>)
}

export default OverviewOtherDocuments

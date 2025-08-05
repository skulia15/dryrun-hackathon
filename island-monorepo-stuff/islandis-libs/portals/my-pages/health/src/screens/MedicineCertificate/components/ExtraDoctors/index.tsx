import { RightsPortalMethylDoctor } from '@/islandis/api/schema'
import { Box, Text } from '@/islandis/island-ui/core'
import { isDefined } from '@/islandis/shared/utils'

interface Props {
  doctors?: RightsPortalMethylDoctor[]
}

export const ExtraDoctors = ({ doctors }: Props) => {
  const docs = doctors?.map((doctor) => doctor.name).filter(isDefined)

  if (!docs || docs.length === 0) {
    return null
  }

  return (
    <Box>
      {docs.map((doc, i) => (
        <Box key={i}>
          <Text translate="no" variant="default">
            {doc}
          </Text>
        </Box>
      ))}
    </Box>
  )
}

import { Box } from '@/islandis/island-ui/core'
import { useNamespaces } from '@/islandis/localization'
import { IntroHeader } from '@/islandis/portals/core'
import { MinistryList } from '../components/MinistryList'
import { ministryMessages as msg } from '../lib/messages'

const Home = () => {
  useNamespaces('ap.regulations-admin')

  return (
    <Box marginBottom={[6, 6, 10]}>
      <IntroHeader
        title={msg.title}
        intro={msg.intro}
        img="./assets/images/educationLicense.svg"
      />

      <MinistryList />
    </Box>
  )
}

export default Home

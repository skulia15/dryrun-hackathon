import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import UniversitySearch from '@/islandis/web/screens/UniversitySearch/UniversitySearch'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

const Screen = withApollo(
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore make web strict
  withLocale('is')(UniversitySearch),
)

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

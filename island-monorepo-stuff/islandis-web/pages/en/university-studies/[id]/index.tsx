import UniversitySearchDetails from '@/islandis/web/screens/UniversitySearch/UniversitySearchDetails'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

import withApollo from '../../../../graphql/withApollo'
import { withLocale } from '../../../../i18n'

const Screen = withApollo(
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore make web strict
  withLocale('en')(UniversitySearchDetails),
)

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

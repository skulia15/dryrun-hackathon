import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import serviceWebHomePage from '@/islandis/web/screens/ServiceWeb/Home/Home'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(serviceWebHomePage))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

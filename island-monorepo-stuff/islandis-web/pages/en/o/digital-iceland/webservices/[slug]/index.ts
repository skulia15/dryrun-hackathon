import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import ApiDetails from '@/islandis/web/screens/Organization/StafraentIsland/ApiDetails'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(ApiDetails))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

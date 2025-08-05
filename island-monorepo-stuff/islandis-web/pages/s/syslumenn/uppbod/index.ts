import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import Auctions from '@/islandis/web/screens/Organization/Syslumenn/Auctions'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(Auctions))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

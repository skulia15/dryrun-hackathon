import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import searchScreen from '@/islandis/web/screens/ServiceWeb/Search/ServiceSearch'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(searchScreen))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

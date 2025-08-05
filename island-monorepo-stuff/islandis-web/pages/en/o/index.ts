import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import organizationsScreen from '@/islandis/web/screens/Organizations/Organizations'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(organizationsScreen))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

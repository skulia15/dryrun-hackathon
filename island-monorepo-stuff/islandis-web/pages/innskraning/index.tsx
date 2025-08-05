import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import loginScreen from '@/islandis/web/screens/Login/Login'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(loginScreen))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

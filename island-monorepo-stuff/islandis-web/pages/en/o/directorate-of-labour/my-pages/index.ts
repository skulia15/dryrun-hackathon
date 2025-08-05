import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import MyPages from '@/islandis/web/screens/Organization/DirectorateOfLabour/MyPages'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(MyPages))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

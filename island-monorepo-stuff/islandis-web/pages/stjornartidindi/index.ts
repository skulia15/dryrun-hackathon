import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import OJOIHome from '@/islandis/web/screens/OfficialJournalOfIceland/OJOIHome'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(OJOIHome))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

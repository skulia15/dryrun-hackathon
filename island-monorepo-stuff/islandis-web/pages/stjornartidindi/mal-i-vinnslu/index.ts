import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import OJOICasesInProgress from '@/islandis/web/screens/OfficialJournalOfIceland/OJOICasesInProgress'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(OJOICasesInProgress))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

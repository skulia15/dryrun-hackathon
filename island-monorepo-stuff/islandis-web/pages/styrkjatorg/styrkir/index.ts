import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import GrantsSearchResults from '@/islandis/web/screens/Grants/SearchResults/SearchResults'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
//
const Screen = withApollo(withLocale('is')(GrantsSearchResults))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

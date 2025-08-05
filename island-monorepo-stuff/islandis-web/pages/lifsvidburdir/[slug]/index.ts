import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import LifeEventPage from '@/islandis/web/screens/LifeEventPage/LifeEventPage'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(LifeEventPage))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

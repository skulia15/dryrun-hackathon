import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import ProjectNewsList from '@/islandis/web/screens/Project/ProjectNewsList'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(ProjectNewsList))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

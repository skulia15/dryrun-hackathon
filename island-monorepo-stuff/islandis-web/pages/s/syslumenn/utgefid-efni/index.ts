import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import subPage from '@/islandis/web/screens/Organization/SubPage'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

/**
 * This page was added since syslumenn have a custom published material page set up in Contentful.
 * That page has the same slug as the new generic published material page for organizations, so that's why we explicitly added this route.
 */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(subPage))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

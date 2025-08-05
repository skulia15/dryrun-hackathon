import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import OperatingLicenses from '@/islandis/web/screens/Organization/Syslumenn/OperatingLicenses'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(OperatingLicenses))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

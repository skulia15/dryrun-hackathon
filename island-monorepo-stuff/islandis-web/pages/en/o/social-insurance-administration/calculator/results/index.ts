import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import PensionCalculatorResults from '@/islandis/web/screens/Organization/SocialInsuranceAdministration/PensionCalculatorResults'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(PensionCalculatorResults))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

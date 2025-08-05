import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import { IcelandicGovernmentInstitutionVacanciesList } from '@/islandis/web/screens/IcelandicGovernmentInstitutionVacancies'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

const Screen = withApollo(
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore make web strict
  withLocale('is')(IcelandicGovernmentInstitutionVacanciesList),
)

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

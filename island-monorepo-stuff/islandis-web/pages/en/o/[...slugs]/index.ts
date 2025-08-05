import withApollo from '@/islandis/web/graphql/withApollo'
import { withLocale } from '@/islandis/web/i18n'
import { Component } from '@/islandis/web/pages/s/[...slugs]'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('en')(Component))

export const getServerSideProps = getServerSidePropsWrapper(Screen)

export default Screen

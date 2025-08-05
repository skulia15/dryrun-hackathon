import { ApolloClient, NormalizedCacheObject } from '@apollo/client'

import {
  GetNamespaceQuery,
  QueryGetNamespaceArgs,
} from '@/islandis/web/graphql/schema'
import { NamespaceMessages } from '@/islandis/web/hooks/useNamespace'
import { GET_NAMESPACE_QUERY } from '@/islandis/web/screens/queries'

export type UiTextGetter = {
  <Payload extends NamespaceMessages>(
    apolloClient: ApolloClient<NormalizedCacheObject>,
    lang: string,
    namespace: string,
    defaults?: undefined,
  ): Partial<Payload>

  <Payload extends NamespaceMessages>(
    apolloClient: ApolloClient<NormalizedCacheObject>,
    lang: string,
    namespace: string,
    defaults: Payload,
  ): Payload
}

export const getUiTexts: UiTextGetter = <Payload extends NamespaceMessages>(
  apolloClient: ApolloClient<NormalizedCacheObject>,
  lang: string,
  namespace: string,
  defaults?: Payload,
) =>
  apolloClient
    .query<GetNamespaceQuery, QueryGetNamespaceArgs>({
      query: GET_NAMESPACE_QUERY,
      variables: { input: { namespace, lang } },
    })
    .then((res) => JSON.parse(res.data?.getNamespace?.fields || '') as Payload)
    .catch(() => defaults || ({} as Partial<Payload>))

import { Box } from '@/islandis/island-ui/core'
import { useLocale, useNamespaces } from '@/islandis/localization'
import { EmptyState } from '@/islandis/portals/my-pages/core'
import { m } from '../../lib/messages'
import OwnerView from './OwnerView'
import SigneeView from '../shared/SigneeView'
import {
  useGetCurrentCollection,
  useGetListsForOwner,
  useIsOwner,
} from '../../hooks'
import { useUserInfo } from '@/islandis/react-spa/bff'
import Intro from '../shared/Intro'
import {
  AuthDelegationType,
  SignatureCollectionCollectionType,
} from '@/islandis/api/schema'

const SignatureCollectionParliamentary = () => {
  useNamespaces('sp.signatureCollection')
  const { formatMessage } = useLocale()

  const { isOwner, loadingIsOwner, refetchIsOwner } = useIsOwner()
  const userInfo = useUserInfo()
  const { currentCollection, loadingCurrentCollection } =
    useGetCurrentCollection()
  const { listsForOwner } = useGetListsForOwner('')

  return (
    <Box>
      <Intro
        title={formatMessage(m.pageTitleParliamentary)}
        intro={formatMessage(m.pageIntro)}
        slug={listsForOwner?.[0]?.slug}
      />
      {!loadingIsOwner && !loadingCurrentCollection && (
        <Box>
          {currentCollection?.collectionType ===
          SignatureCollectionCollectionType.Presidential ? (
            <EmptyState
              title={m.noCollectionIsActive}
              description={m.noCollectionIsActiveDescription}
            />
          ) : isOwner.success ? (
            <OwnerView
              refetchIsOwner={refetchIsOwner}
              currentCollection={currentCollection}
              isListHolder={
                !userInfo?.profile?.delegationType ||
                userInfo?.profile?.delegationType?.includes(
                  AuthDelegationType.ProcurationHolder,
                )
              }
            />
          ) : (
            <SigneeView currentCollection={currentCollection} />
          )}
        </Box>
      )}
    </Box>
  )
}

export default SignatureCollectionParliamentary

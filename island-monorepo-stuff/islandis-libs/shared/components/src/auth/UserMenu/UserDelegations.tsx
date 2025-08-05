import { Box, Stack } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { useAuth, useUserInfo } from '@/islandis/react-spa/bff'
import { userMessages } from '@/islandis/shared/translations'
import { UserDropdownItem } from './UserDropdownItem'
import { UserTopicCard } from './UserTopicCard'

interface UserDelegationsProps {
  showActorButton: boolean
  onSwitchUser: (nationalId: string) => void
}

export const UserDelegations = ({
  showActorButton,
  onSwitchUser,
}: UserDelegationsProps) => {
  const user = useUserInfo()
  const { formatMessage } = useLocale()
  const { switchUser } = useAuth()
  const actor = user.profile.actor

  return (
    <Box>
      <Stack space={1}>
        {showActorButton && !!actor && (
          <UserTopicCard
            colorScheme="blue"
            onClick={() => onSwitchUser(actor.nationalId)}
          >
            {actor.name}
          </UserTopicCard>
        )}
        <UserDropdownItem
          text={formatMessage(userMessages.switchUser)}
          icon={{ icon: 'reload', type: 'outline' }}
          onClick={() => switchUser()}
        />
      </Stack>
    </Box>
  )
}

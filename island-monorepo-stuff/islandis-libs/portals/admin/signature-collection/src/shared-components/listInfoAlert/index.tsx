import { Box, AlertMessage, AlertMessageType } from '@/islandis/island-ui/core'

const ListInfo = ({
  message,
  type,
}: {
  message: string
  type?: AlertMessageType
}) => {
  return (
    <Box marginBottom={3}>
      <AlertMessage message={message} type={type ? type : 'info'} />
    </Box>
  )
}

export default ListInfo

import { Button } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { LinkResolver, m } from '@/islandis/portals/my-pages/core'
type UrlDocumentProps = {
  url: string
}

export const UrlDocument: React.FC<UrlDocumentProps> = ({ url }) => {
  const { formatMessage } = useLocale()

  return (
    <LinkResolver href={url}>
      <Button
        as="span"
        variant="utility"
        icon="open"
        iconType="outline"
        unfocusable
      >
        {formatMessage(m.getDocument)}
      </Button>
    </LinkResolver>
  )
}

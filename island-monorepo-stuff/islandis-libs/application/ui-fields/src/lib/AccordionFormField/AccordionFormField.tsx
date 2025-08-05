import {
  AccordionField,
  AccordionItem as AccordionItemType,
  FieldBaseProps,
} from '@/islandis/application/types'
import { Accordion, AccordionItem, Box, Text } from '@/islandis/island-ui/core'
import { useLocale } from '@/islandis/localization'
import { formatText, formatTextWithLocale } from '@/islandis/application/core'
import { Markdown } from '@/islandis/shared/components'
import { useEffect, useState } from 'react'

interface Props extends FieldBaseProps {
  field: AccordionField
}
export const AccordionFormField = ({ field, application }: Props) => {
  const [items, setItems] = useState<Array<AccordionItemType>>()
  const { formatMessage, lang: locale } = useLocale()
  const { accordionItems, marginBottom, marginTop, title, titleVariant } = field
  useEffect(() => {
    if (typeof accordionItems === 'function') {
      setItems(accordionItems(application))
    } else {
      setItems(accordionItems)
    }
  }, [accordionItems])
  if (!items || items.length === 0) {
    return null
  }
  return (
    <Box marginTop={marginTop} marginBottom={marginBottom}>
      {title && (
        <Box marginBottom={1}>
          <Text variant={titleVariant ?? 'h3'}>
            {formatTextWithLocale(title, application, locale, formatMessage)}
          </Text>
        </Box>
      )}
      <Accordion>
        {items.map((item, index) => {
          return (
            <AccordionItem
              key={`accordion-item-${index}`}
              id={`accordion-item-${index}`}
              label={formatText(item.itemTitle, application, formatMessage)}
            >
              <Markdown>
                {formatText(item.itemContent, application, formatMessage)}
              </Markdown>
            </AccordionItem>
          )
        })}
      </Accordion>
    </Box>
  )
}

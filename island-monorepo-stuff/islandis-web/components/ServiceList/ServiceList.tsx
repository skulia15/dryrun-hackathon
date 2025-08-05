import React from 'react'

import {
  CategoryCard,
  GridColumn,
  GridContainer,
  GridRow,
} from '@/islandis/island-ui/core'
import { Service } from '@/islandis/web/graphql/schema'
import { GetNamespaceQuery } from '@/islandis/web/graphql/schema'
import { useNamespace } from '@/islandis/web/hooks'
import { capitalize } from '@/islandis/web/utils/capitalize'

type Tag = {
  label: string
  href?: string
  onClick?: () => void
}

export type ErrorMessage = {
  heading: string
  text: string
}

export interface ServiceListProps {
  baseUrl: string
  services: Service[]
  tagDisplayNames?: GetNamespaceQuery['getNamespace']
}

export const ServiceList: React.FC<
  React.PropsWithChildren<ServiceListProps>
> = ({ baseUrl, services = [], tagDisplayNames = {} }) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore make web strict
  const n = useNamespace(tagDisplayNames)

  const CategoriesToTags = (service: Service) => {
    const tags: Tag[] = []
    let value

    service.pricing.forEach((tag) => {
      value = n(`pricing${capitalize(tag)}`)
      if (value !== undefined) tags.push({ label: value })
      else tags.push({ label: tag })
    })
    service.data.forEach((tag) => {
      value = n(`data${capitalize(tag)}`)
      if (value !== undefined) tags.push({ label: value })
      else tags.push({ label: tag })
    })
    service.type.forEach((tag) => {
      value = n(`type${capitalize(tag)}`)
      if (value !== undefined) tags.push({ label: value })
      else tags.push({ label: tag })
    })
    service.access.forEach((tag) => {
      value = n(`access${capitalize(tag)}`)
      if (value !== undefined) tags.push({ label: value })
      else tags.push({ label: tag })
    })
    return tags
  }

  return (
    <GridContainer>
      <GridRow>
        {services.map((item) => {
          return (
            <GridColumn
              key={item.id.toString()}
              span={['12/12', '12/12', '6/12', '6/12', '4/12']}
              paddingBottom={3}
            >
              <CategoryCard
                href={`${baseUrl}${item.id}`}
                heading={item.title}
                text={item.owner}
                tags={CategoriesToTags(item)}
                truncateHeading={true}
              />
            </GridColumn>
          )
        })}
      </GridRow>
    </GridContainer>
  )
}

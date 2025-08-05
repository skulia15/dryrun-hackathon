import { SearchableContentTypes } from '@/islandis/shared/types'
export type { SearchableContentTypes } from '@/islandis/shared/types'
import { registerEnumType } from '@nestjs/graphql'

registerEnumType(SearchableContentTypes, { name: 'SearchableContentTypes' })

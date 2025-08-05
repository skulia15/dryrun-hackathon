import { defineTemplateApi } from '@/islandis/application/types'

export const CanSignApi = defineTemplateApi({
  action: 'canSign',
  order: 0,
})

export const GetListApi = defineTemplateApi({
  action: 'getList',
  order: 1,
})

import { EstateInfo } from '@/islandis/clients/syslumenn'

export const isEstateInfo = (
  data: string | number | boolean | object | undefined,
): data is { estate: EstateInfo } => {
  return (data as { estate: EstateInfo })?.estate?.nameOfDeceased !== undefined
}

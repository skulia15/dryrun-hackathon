import { BasicCardInfoDTO } from '@/islandis/clients/icelandic-health-insurance/rights-portal'

export type EhicCardResponse = BasicCardInfoDTO & {
  tempCardPdf?: string
}

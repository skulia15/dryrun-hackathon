import {
  IdentityDocument,
  IdentityDocumentChild,
} from '@/islandis/clients/passports'

export interface Passports {
  userPassport?: IdentityDocument | undefined
  childPassports?: Array<IdentityDocumentChild>
}

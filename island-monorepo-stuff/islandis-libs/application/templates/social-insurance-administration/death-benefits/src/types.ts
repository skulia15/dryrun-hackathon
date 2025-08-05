import { FileType } from '@/islandis/application/templates/social-insurance-administration-core/types'

export interface ChildInformation {
  nationalId: string
  fullName: string
}

export interface FileUpload {
  expectingChild?: FileType[]
  deathCertificate?: FileType[]
}

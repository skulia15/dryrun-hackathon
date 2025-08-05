export type { getSlugPart } from './getSlugPart'
export type { getServiceWebSearchTagQuery } from './getServiceWebSearchTagQuery'

export const shouldShowInstitutionContactBanner = (institutionSlug: string) => {
  return (
    !institutionSlug ||
    (!institutionSlug.includes('tryggingastofnun') &&
      !institutionSlug.includes('social-insurance-administration') &&
      !institutionSlug.includes('vefstjorar') &&
      !institutionSlug.includes('web-masters'))
  )
}

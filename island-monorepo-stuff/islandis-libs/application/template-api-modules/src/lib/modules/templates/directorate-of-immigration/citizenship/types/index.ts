import {
  ApplicantResidenceConditionViewModel,
  CountryOfResidenceViewModel,
  ResidenceAbroadViewModel,
  TravelDocumentViewModel,
} from '@/islandis/clients/directorate-of-immigration'

export interface ApplicantInformation {
  currentCountryOfResidenceList?: CountryOfResidenceViewModel[]
  currentPassportItem?: TravelDocumentViewModel
  currentStaysAbroadList?: ResidenceAbroadViewModel[]
  residenceConditionInfo?: ApplicantResidenceConditionViewModel
  eesNordicCitizen?: boolean
  eesResidenceCondition?: boolean
  spouseIsCitizen?: boolean
}

import React from 'react'
import { gql, useQuery } from '@apollo/client'

import { Box, SkeletonLoader, Text } from '@/islandis/island-ui/core'
import { Query } from '@/islandis/api/schema'
import { m } from '@/islandis/portals/my-pages/core'
import { useLocale, useNamespaces } from '@/islandis/localization'
import { ActionCard } from '@/islandis/portals/my-pages/core'
import { EducationStudentAssessmentPaths } from '@/islandis/portals/my-pages/education-student-assessment'
import { Problem } from '@/islandis/react-spa/shared'

const EducationExamFamilyOverviewsQuery = gql`
  query EducationExamFamilyOverviewsQuery {
    educationExamFamilyOverviews {
      nationalId
      name
      isChild
      organizationType
      organizationName
      yearInterval
      familyIndex
    }
  }
`

const CareerCards = () => {
  useNamespaces('sp.education-career')
  const { data, loading, error } = useQuery<Query>(
    EducationExamFamilyOverviewsQuery,
  )
  const { formatMessage } = useLocale()

  const educationExamFamilyOverviews = data?.educationExamFamilyOverviews || []

  if (error && !loading) {
    return <Problem error={error} noBorder={false} />
  }
  if (!error && !loading && !educationExamFamilyOverviews.length) {
    return (
      <Problem
        type="no_data"
        noBorder={false}
        title={formatMessage(m.noData)}
        message={formatMessage(m.noDataFoundDetail)}
        imgSrc="./assets/images/sofa.svg"
      />
    )
  }
  if (loading) {
    return <LoadingTemplate />
  }
  return (
    <>
      {educationExamFamilyOverviews.map((member, index) => (
        <Box key={index} marginBottom={10}>
          <Text variant="h3" marginBottom={3}>
            {member.name}
            {member.isChild &&
              ` (${formatMessage({
                id: 'sp.education-career:child',
                defaultMessage: 'barn',
              })})`}
          </Text>
          <ActionCard
            cta={{
              label: formatMessage({
                id: 'sp.education-career:education-more',
                defaultMessage: 'Skoða nánar',
              }),
              url: EducationStudentAssessmentPaths.EducationStudentAssessment.replace(
                ':familyIndex',
                member.familyIndex.toString(),
              ),
              variant: 'text',
              size: 'small',
            }}
            tag={{
              label: member.organizationType,
              variant: 'purple',
              outlined: false,
            }}
            heading={member.organizationName}
            text={member.yearInterval}
          />
        </Box>
      ))}
    </>
  )
}

const LoadingTemplate = () => (
  <>
    <Box marginBottom={3}>
      <SkeletonLoader width={300} />
    </Box>
    <SkeletonLoader height={158} />
  </>
)

export default CareerCards

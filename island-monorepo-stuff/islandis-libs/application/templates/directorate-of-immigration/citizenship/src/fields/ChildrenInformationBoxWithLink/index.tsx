import {
  ApplicantChildCustodyInformation,
  FieldBaseProps,
  FieldComponents,
  FieldTypes,
} from '@/islandis/application/types'
import { AlertMessage, GridContainer, LinkV2 } from '@/islandis/island-ui/core'
import { FC } from 'react'
import * as styles from './ChildrenInformationBoxWithLink.css'
import { useLocale } from '@/islandis/localization'
import { selectChildren } from '../../lib/messages'
import { getValueViaPath } from '@/islandis/application/core'
import kennitala from 'kennitala'
import { DescriptionFormField } from '@/islandis/application/ui-fields'

export const ChildrenInformationBoxWithLink: FC<FieldBaseProps> = ({
  application,
}) => {
  const { formatMessage } = useLocale()
  const linkTitle = formatMessage(
    selectChildren.informationChildrenSection.linkTitle,
  )
  const linkUrl = formatMessage(
    selectChildren.informationChildrenSection.linkUrl,
  )
  const title = formatMessage(selectChildren.informationChildrenSection.title)

  const childWithInfo = getValueViaPath(
    application.externalData,
    'childrenCustodyInformation.data',
    [],
  ) as ApplicantChildCustodyInformation[]

  const childrenInAgeRange = childWithInfo.filter((child) => {
    const childInfo = kennitala.info(child.nationalId)
    return childInfo.age >= 11 || childInfo.age <= 18
  })

  const showAgeRangeWarning = childrenInAgeRange
    ? childrenInAgeRange.length > 0
    : false

  const showSharedCustodyWarning = childWithInfo.filter((child) => {
    return !!child.otherParent
  })

  const messageComponent = (
    <GridContainer>
      {showSharedCustodyWarning.length > 0 &&
        // <DescriptionText
        //   text={
        //     selectChildren.informationChildrenSection.informationSharedCustody
        //   }
        //   textProps={{ variant: 'small' }}
        // />

        DescriptionFormField({
          application: application,
          showFieldName: false,
          field: {
            id: 'title',
            title: '',
            description: formatMessage(
              selectChildren.informationChildrenSection
                .informationSharedCustody,
            ),
            titleVariant: 'h5',
            type: FieldTypes.DESCRIPTION,
            component: FieldComponents.DESCRIPTION,
            children: undefined,
          },
        })}

      {/* {showAgeRangeWarning && (
        <DescriptionText
          text={selectChildren.informationChildrenSection.informationChildAge}
          textProps={{ variant: 'small' }}
        />
      )} */}

      <LinkV2
        href={linkUrl}
        color="blue400"
        underline="normal"
        underlineVisibility="always"
        className={styles.link}
      >
        {linkTitle}
      </LinkV2>
    </GridContainer>
  )

  return <AlertMessage type="info" title={title} message={messageComponent} />
}

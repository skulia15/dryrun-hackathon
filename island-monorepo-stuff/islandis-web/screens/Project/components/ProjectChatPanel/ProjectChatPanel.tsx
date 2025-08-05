import React from 'react'

import {
  LiveChatIncChatPanel,
  WatsonChatPanel,
} from '@/islandis/web/components'
import { ProjectPage as ProjectPageSchema } from '@/islandis/web/graphql/schema'
import { useI18n } from '@/islandis/web/i18n'

import { liveChatIncConfig, watsonConfig } from './config'

interface ProjectChatPanelProps {
  projectPage: ProjectPageSchema
}

export const ProjectChatPanel = ({ projectPage }: ProjectChatPanelProps) => {
  const { activeLocale } = useI18n()

  if (projectPage.id in liveChatIncConfig[activeLocale]) {
    return (
      <LiveChatIncChatPanel
        {...liveChatIncConfig[activeLocale][projectPage.id]}
      />
    )
  }
  if (projectPage.id in watsonConfig[activeLocale]) {
    return <WatsonChatPanel {...watsonConfig[activeLocale][projectPage.id]} />
  }
  return null
}

export default ProjectChatPanel

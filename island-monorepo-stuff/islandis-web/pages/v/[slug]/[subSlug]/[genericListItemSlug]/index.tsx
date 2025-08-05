import { useMemo } from 'react'
import { useRouter } from 'next/router'

import type { ProjectPage } from '@/islandis/web/graphql/schema'
import withApollo from '@/islandis/web/graphql/withApollo'
import { useLinkResolver } from '@/islandis/web/hooks'
import { useI18n, withLocale } from '@/islandis/web/i18n'
import type { LayoutProps } from '@/islandis/web/layouts/main'
import type { GenericListItemPageProps } from '@/islandis/web/screens/GenericList/GenericListItem'
import GenericListItemPage from '@/islandis/web/screens/GenericList/GenericListItem'
import SubPageLayout, {
  type PageProps,
} from '@/islandis/web/screens/Project/Project'
import type { Screen as ScreenType } from '@/islandis/web/types'
import { CustomNextError } from '@/islandis/web/units/errors'
import { getServerSidePropsWrapper } from '@/islandis/web/utils/getServerSidePropsWrapper'

interface ComponentProps {
  parentProps: {
    layoutProps: LayoutProps
    componentProps: PageProps
  }
  genericListItemProps: GenericListItemPageProps
}

export const Component: ScreenType<ComponentProps> = ({
  parentProps,
  genericListItemProps,
}) => {
  const { activeLocale } = useI18n()
  const router = useRouter()
  const { linkResolver } = useLinkResolver()
  const backLinkUrl = useMemo(() => {
    const pathname = new URL(router.asPath, 'https://island.is').pathname
    return pathname.slice(0, pathname.lastIndexOf('/'))
  }, [router.asPath])

  const projectPage = parentProps.componentProps.projectPage as ProjectPage
  const subpage = projectPage.projectSubpages.find(
    (subpage) => subpage.slug === router.query.subSlug,
  )

  return (
    <SubPageLayout
      layoutProps={parentProps.layoutProps}
      componentProps={{
        ...parentProps.componentProps,
        customContentfulIds: [
          projectPage?.id,
          subpage?.id,
          genericListItemProps.item.id,
        ],
        customBreadcrumbItems: [
          {
            title: 'Ísland.is',
            href: linkResolver('homepage').href,
          },
          {
            title: projectPage?.title ?? '',
            href: linkResolver('projectpage', [projectPage?.slug ?? '']).href,
          },
          {
            title: subpage?.title ?? '',
            href: backLinkUrl,
            isTag: true,
          },
        ],
        customContent: (
          <GenericListItemPage
            item={genericListItemProps.item}
            ogTitle={
              genericListItemProps.item.title &&
              `${genericListItemProps.item.title}${
                subpage?.title ? ` | ${subpage.title}` : ''
              }`
            }
          />
        ),
        projectPage: {
          ...projectPage,
          backLink: {
            date: '',
            id: '',
            text: activeLocale === 'is' ? 'Til baka' : 'Go back',
            url: backLinkUrl,
          },
        },
      }}
    />
  )
}

Component.getProps = async (ctx) => {
  const [parentProps, genericListItemProps] = await Promise.all([
    SubPageLayout.getProps(ctx),
    GenericListItemPage.getProps(ctx),
  ])

  if (!parentProps) {
    throw new CustomNextError(
      404,
      'Could not fetch subpage layout for generic list item',
    )
  }
  if (!genericListItemProps) {
    throw new CustomNextError(404, 'Could not fetch generic list item props')
  }

  return {
    parentProps,
    genericListItemProps,
  }
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore make web strict
const Screen = withApollo(withLocale('is')(Component))

export default Screen

export const getServerSideProps = getServerSidePropsWrapper(Screen)

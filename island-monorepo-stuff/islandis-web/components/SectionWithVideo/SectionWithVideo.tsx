import {
  SectionWithVideo,
  SectionWithVideoProps,
} from '@/islandis/island-ui/contentful'
import { BorderAbove } from '@/islandis/web/components'
import type { SectionWithVideo as SectionWithVideoSchema } from '@/islandis/web/graphql/schema'
import { useI18n } from '@/islandis/web/i18n'

interface SectionWithVideoWrapperProps {
  slice: SectionWithVideoSchema
}

const SectionWithVideoWrapper = ({ slice }: SectionWithVideoWrapperProps) => {
  const { activeLocale } = useI18n()
  return (
    <>
      {slice.showDividerOnTop && <BorderAbove />}
      <SectionWithVideo
        {...slice}
        html={slice.html as unknown as SectionWithVideoProps['html']}
        locale={activeLocale}
        title={slice.showTitle ? slice.title : ''}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore make web strict
        video={{
          ...slice.video,
          locale: activeLocale,
        }}
      />
    </>
  )
}

export default SectionWithVideoWrapper

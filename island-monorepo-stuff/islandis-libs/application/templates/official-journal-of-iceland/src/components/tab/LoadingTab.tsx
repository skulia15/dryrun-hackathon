import { SkeletonLoader } from '@/islandis/island-ui/core'

interface Props {
  loading?: boolean
  children: React.ReactNode
}

export const LoadingTab = ({ loading, children }: Props) => {
  return loading ? <SkeletonLoader /> : children
}

import { AdminPortalScope } from '@/islandis/auth/scopes'
import { useUserInfo } from '@/islandis/react-spa/bff'

export const useSuperAdmin = () => {
  const userInfo = useUserInfo()

  const isSuperAdmin = userInfo?.scopes.includes(
    AdminPortalScope.idsAdminSuperUser,
  )

  return {
    isSuperAdmin: isSuperAdmin,
  }
}

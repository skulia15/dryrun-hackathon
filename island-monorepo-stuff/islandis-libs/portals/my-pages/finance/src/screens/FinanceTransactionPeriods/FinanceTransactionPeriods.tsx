import { Box } from '@/islandis/island-ui/core'
import { useLocale, useNamespaces } from '@/islandis/localization'
import {
  DynamicWrapper,
  FJARSYSLAN_SLUG,
  FootNote,
} from '@/islandis/portals/my-pages/core'

import { FinanceTransactionPeriodsProvider } from '../../components/FinanceTransactionPeriods/FinanceTransactionPeriodsContext'
import FinanceTransactionPeriodsFilter from '../../components/FinanceTransactionPeriods/FinanceTransactionPeriodsFilter'

const FinanceTransactionPeriods = () => {
  useNamespaces('sp.finance-transaction-periods')
  return (
    <DynamicWrapper>
      <FinanceTransactionPeriodsProvider>
        <FinanceTransactionPeriodsFilter />
      </FinanceTransactionPeriodsProvider>
      <FootNote serviceProviderSlug={FJARSYSLAN_SLUG} />
    </DynamicWrapper>
  )
}

export default FinanceTransactionPeriods

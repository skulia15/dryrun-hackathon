import { useLocale } from '@/islandis/localization'
import { Box, Filter, FilterMultiChoice } from '@/islandis/island-ui/core'
import { SignatureCollectionSignature as Signature } from '@/islandis/api/schema'
import { m } from '../../../lib/messages'
import { useMemo } from 'react'
import { FiltersSigneeType, signeeTypes } from '../../../lib/utils'

const FilterSignees = ({
  signees,
  filters,
  onSetFilters,
}: {
  signees: Signature[]
  filters: FiltersSigneeType
  onSetFilters: (filters: FiltersSigneeType) => void
}) => {
  const { formatMessage } = useLocale()

  const pageNumbers = useMemo(() => {
    return Array.from(new Set(signees.map((s) => s.pageNumber))).map(
      (pageNumber) => ({
        label: String(pageNumber),
        value: String(pageNumber),
      }),
    )
  }, [signees])

  return (
    <Box>
      <Filter
        labelClear=""
        labelClose=""
        labelResult=""
        labelOpen={formatMessage(m.filter)}
        labelClearAll={formatMessage(m.clearAllFilters)}
        resultCount={signees.length}
        variant="popover"
        onFilterClear={() => {
          onSetFilters({
            signeeType: [],
            pageNumber: [],
          })
        }}
      >
        <FilterMultiChoice
          labelClear={formatMessage(m.clearFilter)}
          categories={[
            {
              id: 'signeeType',
              label: formatMessage(m.typeOfSignee),
              selected: filters.signeeType,
              filters: signeeTypes,
            },
            {
              id: 'pageNumber',
              label: formatMessage(m.paperNumber),
              selected: filters.pageNumber,
              filters: pageNumbers,
            },
          ]}
          onChange={(event) =>
            onSetFilters({
              ...filters,
              [event.categoryId]: event.selected,
            })
          }
          onClear={(categoryId) =>
            onSetFilters({
              ...filters,
              [categoryId]: [],
            })
          }
        />
      </Filter>
    </Box>
  )
}

export default FilterSignees

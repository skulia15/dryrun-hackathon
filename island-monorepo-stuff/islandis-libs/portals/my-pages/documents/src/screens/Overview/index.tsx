import DocumentsOverview from './Overview'
import { DocumentsProvider } from './DocumentContext'
import { Box } from '@/islandis/island-ui/core'

export const DocumentIndex = () => {
  return (
    <Box paddingTop={2}>
      <DocumentsProvider>
        <DocumentsOverview />
      </DocumentsProvider>
    </Box>
  )
}

export default DocumentIndex

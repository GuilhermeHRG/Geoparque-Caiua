import ResearchCollection from '../ResearchCollection'
import { researchMetadata } from '@/lib/research'

export const metadata = researchMetadata('pt')

export default function ResearchPage() {
  return <ResearchCollection locale="pt" />
}

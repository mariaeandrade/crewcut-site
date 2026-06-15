import { CollabListView } from '@/components/lists/collab-list-view'
import { collabList } from '@/lib/mock-data'

export default function ListsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
      <CollabListView list={collabList} />
    </div>
  )
}

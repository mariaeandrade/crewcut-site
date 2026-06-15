import { ActivityCard } from '@/components/feed/activity-card'
import { FeedSidebar } from '@/components/feed/feed-sidebar'
import { activities, getMovie } from '@/lib/mock-data'

export default function FeedPage() {
  const movieOfDay = getMovie('cidade-de-vidro')

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Feed</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          O que a sua comunidade andou assistindo.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <section className="flex flex-col gap-4">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </section>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <FeedSidebar movieOfDay={movieOfDay} />
        </aside>
      </div>
    </div>
  )
}

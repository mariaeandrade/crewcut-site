import Image from 'next/image'
import { Clock, Calendar, Clapperboard, Tv } from 'lucide-react'
import { Stars } from '@/components/stars'
import { RatingWidget } from '@/components/movie/rating-widget'
import { getMovie, movies } from '@/lib/mock-data'

export function generateStaticParams() {
  return movies.map((m) => ({ id: m.id }))
}

const criteriaLabels: Record<string, string> = {
  roteiro: 'Roteiro',
  atuacao: 'Atuação',
  fotografia: 'Fotografia',
  trilha: 'Trilha',
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const movie = getMovie(id)

  return (
    <div>
      {/* Header com pôster expandido e desfoque */}
      <header className="relative">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={movie.poster || '/placeholder.svg'}
            alt=""
            fill
            sizes="100vw"
            className="scale-110 object-cover opacity-40 blur-2xl"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40" />
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-8 pt-10 sm:px-6 sm:flex-row sm:items-end sm:pt-16">
          <div className="relative aspect-[2/3] w-40 shrink-0 overflow-hidden rounded-xl shadow-2xl ring-1 ring-border sm:w-52">
            <Image
              src={movie.poster || '/placeholder.svg'}
              alt={`Pôster de ${movie.title}`}
              fill
              sizes="208px"
              className="object-cover"
              priority
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-secondary/80 px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {g}
                </span>
              ))}
            </div>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {movie.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar size={15} />
                {movie.year}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={15} />
                {movie.runtime} min
              </span>
              <span className="flex items-center gap-1.5">
                <Clapperboard size={15} />
                {movie.director}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Stars value={movie.rating} size={20} />
              <span className="text-lg font-semibold">{movie.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">
                {movie.votes.toLocaleString('pt-BR')} avaliações
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px]">
        {/* Conteúdo principal */}
        <div className="flex flex-col gap-8">
          <section>
            <h2 className="mb-2 font-semibold">Sinopse</h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {movie.synopsis}
            </p>
          </section>

          {/* Avaliação da comunidade por critério */}
          <section>
            <h2 className="mb-4 font-semibold">Avaliação da comunidade</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(movie.criteria).map(([key, value]) => (
                <div key={key} className="rounded-xl border border-border bg-card p-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{criteriaLabels[key]}</span>
                    <span className="font-semibold tabular-nums">{value.toFixed(1)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(value / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Onde assistir */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 font-semibold">
              <Tv size={18} className="text-primary" />
              Onde assistir
            </h2>
            <div className="flex flex-wrap gap-3">
              {movie.platforms.map((p) => (
                <div
                  key={p}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-2.5"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-sm font-bold text-primary">
                    {p[0]}
                  </span>
                  <span className="text-sm font-medium">{p}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Widget de avaliação avançada */}
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <RatingWidget movie={movie} />
        </aside>
      </div>
    </div>
  )
}

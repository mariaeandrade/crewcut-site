import { SwipeDeck } from '@/components/match/swipe-deck'
import { movies } from '@/lib/mock-data'

export default function MatchPage() {
  const deck = [...movies].reverse()

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:py-10">
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Match de Gosto
        </h1>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
          Arraste para a direita o que você quer assistir e para a esquerda o que
          não te interessa. Quanto mais você joga, melhor fica seu match.
        </p>
      </header>

      <SwipeDeck deck={deck} />
    </div>
  )
}

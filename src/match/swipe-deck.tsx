'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { Heart, X, RotateCcw, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Movie } from '@/lib/mock-data'
import { swipesAdapter, authAdapter } from '@/lib/supabase-adapter'

type Drag = { x: number; y: number; dragging: boolean; startX: number; startY: number }

const initialDrag: Drag = { x: 0, y: 0, dragging: false, startX: 0, startY: 0 }

export function SwipeDeck({ deck }: { deck: Movie[] }) {
  const [index, setIndex] = useState(0)
  const [drag, setDrag] = useState<Drag>(initialDrag)
  const [exit, setExit] = useState<null | 'left' | 'right'>(null)
  const [matchScore, setMatchScore] = useState(72)
  const [liked, setLiked] = useState<Movie[]>([])
  const [userId, setUserId] = useState<string | null>(null) // Estado para armazenar o ID do usuário do Supabase
  const pointerId = useRef<number | null>(null)

  const current = deck[index]
  const next = deck[index + 1]
  const finished = index >= deck.length

  // Carrega o usuário autenticado ao montar o componente
  useEffect(() => {
    async function loadUser() {
      const { user } = await authAdapter.getCurrentUser()
      if (user) {
        setUserId(user.id)
      }
    }
    loadUser()
  }, [])

  function commit(direction: 'left' | 'right') {
    if (!current) return
    setExit(direction)
    
    // =====================================================================
    // INTEGRAÇÃO COM O SUPABASE
    // =====================================================================
    if (userId) {
      // 💡 MUDANÇA REQUERIDA: Substitua o mapeamento abaixo pelo ID numérico real do filme
      // No mockup current.id é string (ex: 'neon-drift'). No Supabase criamos como integer.
      const movieMapping: Record<string, number> = {
        'neon-drift': 101,
        'ultimo-inverno': 102,
        'mares-profundas': 103,
        'cidade-de-vidro': 104,
        'heranca': 105,
        'velocidade-maxima': 106,
        'floresta-silenciosa': 107,
        'coracao-de-aco': 108,
      }
      const numericTmdbId = movieMapping[current.id] || 999

      // Envia de forma assíncrona para o banco
      swipesAdapter.swipe(userId, numericTmdbId, direction === 'right' ? 'like' : 'dislike')
        .then(({ error }) => {
          if (error) console.error('Erro ao salvar swipe no Supabase:', error.message)
          else console.log(`Swipe (${direction}) salvo com sucesso no Supabase!`)
        })
    } else {
      console.warn('Usuário não logado. O swipe só foi atualizado localmente.')
    }

    if (direction === 'right') {
      setLiked((l) => [...l, current])
      setMatchScore((s) => Math.min(99, s + 3))
    } else {
      setMatchScore((s) => Math.max(0, s - 2))
    }
    setTimeout(() => {
      setIndex((i) => i + 1)
      setDrag(initialDrag)
      setExit(null)
    }, 280)
  }

  function onPointerDown(e: React.PointerEvent) {
    if (exit) return
    pointerId.current = e.pointerId
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    setDrag((d) => ({ ...d, dragging: true, startX: e.clientX, startY: e.clientY }))
  }

  function onPointerMove(e: React.PointerEvent) {
    setDrag((d) =>
      d.dragging
        ? { ...d, x: e.clientX - d.startX, y: e.clientY - d.startY }
        : d,
    )
  }

  function onPointerUp() {
    setDrag((d) => {
      if (Math.abs(d.x) > 110) {
        commit(d.x > 0 ? 'right' : 'left')
        return { ...d, dragging: false }
      }
      return initialDrag
    })
  }

  function reset() {
    setIndex(0)
    setLiked([])
    setMatchScore(72)
  }

  const offsetX = exit === 'right' ? 600 : exit === 'left' ? -600 : drag.x
  const rotate = (offsetX / 18).toFixed(2)
  const likeOpacity = Math.min(1, Math.max(0, offsetX / 110))
  const nopeOpacity = Math.min(1, Math.max(0, -offsetX / 110))

  return (
    <div className="flex flex-col items-center">
      {/* Medidor de match */}
      <div className="mb-6 w-full max-w-sm rounded-2xl border border-border bg-card p-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium">Seu Match de Gosto</span>
          <span className="font-semibold text-primary">{matchScore}%</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${matchScore}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Compatibilidade com <span className="text-foreground">@marina</span> e mais 3 amigos
        </p>
      </div>

      {/* Pilha de cards */}
      <div className="relative h-[460px] w-full max-w-sm select-none sm:h-[500px]">
        {finished ? (
          <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-border bg-card p-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Heart size={28} className="fill-current" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">Acabou por aqui!</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Você curtiu {liked.length}{' '}
              {liked.length === 1 ? 'filme' : 'filmes'}. Eles foram para sua
              watchlist.
            </p>
            <button
              onClick={reset}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <RotateCcw size={16} />
              Recomeçar
            </button>
          </div>
        ) : (
          <>
            {next && (
              <Card
                key={next.id}
                movie={next}
                className="scale-[0.94] brightness-75"
              />
            )}
            {current && (
              <Card
                key={current.id}
                movie={current}
                interactive
                style={{
                  transform: `translate(${offsetX}px, ${drag.y * 0.25}px) rotate(${rotate}deg)`,
                  transition: drag.dragging ? 'none' : 'transform 0.28s ease-out',
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                likeOpacity={likeOpacity}
                nopeOpacity={nopeOpacity}
              />
            )}
          </>
        )}
      </div>

      {/* Botões de ação */}
      {!finished && (
        <div className="mt-8 flex items-center gap-6">
          <button
            onClick={() => commit('left')}
            aria-label="Não gostei"
            className="flex size-16 items-center justify-center rounded-full border border-border bg-card text-destructive transition-all hover:scale-105 hover:border-destructive active:scale-95"
          >
            <X size={28} strokeWidth={2.5} />
          </button>
          <button
            onClick={() => commit('right')}
            aria-label="Quero assistir"
            className="flex size-20 items-center justify-center rounded-full bg-heart text-background transition-all hover:scale-105 active:scale-95"
          >
            <Heart size={34} className="fill-current" />
          </button>
        </div>
      )}
    </div>
  )
}

function Card({
  movie,
  interactive,
  className,
  style,
  likeOpacity = 0,
  nopeOpacity = 0,
  ...handlers
}: {
  movie: Movie
  interactive?: boolean
  className?: string
  style?: React.CSSProperties
  likeOpacity?: number
  nopeOpacity?: number
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'absolute inset-0 overflow-hidden rounded-3xl border border-border bg-card shadow-xl',
        interactive && 'cursor-grab touch-none active:cursor-grabbing',
        className,
      )}
      style={style}
      {...handlers}
    >
      <Image
        src={movie.poster || '/placeholder.svg'}
        alt={`Pôster de ${movie.title}`}
        fill
        sizes="384px"
        className="object-cover"
        draggable={false}
        priority={interactive}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

      {interactive && (
        <>
          <span
            className="absolute left-5 top-5 rotate-[-12deg] rounded-lg border-2 border-heart px-3 py-1 text-xl font-bold uppercase tracking-wide text-heart"
            style={{ opacity: likeOpacity }}
          >
            Quero ver
          </span>
          <span
            className="absolute right-5 top-5 rotate-[12deg] rounded-lg border-2 border-destructive px-3 py-1 text-xl font-bold uppercase tracking-wide text-destructive"
            style={{ opacity: nopeOpacity }}
          >
            Passo
          </span>
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="mb-2 flex items-center gap-1.5">
          <Star size={15} className="fill-star text-star" />
          <span className="text-sm font-medium">{movie.rating.toFixed(1)}</span>
        </div>
        <h3 className="text-balance text-2xl font-semibold leading-tight">
          {movie.title}{' '}
          <span className="font-normal text-muted-foreground">{movie.year}</span>
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {movie.genres.map((g) => (
            <span
              key={g}
              className="rounded-full bg-secondary/80 px-2.5 py-0.5 text-xs font-medium"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

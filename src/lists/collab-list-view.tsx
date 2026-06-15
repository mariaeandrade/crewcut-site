'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronUp, ChevronDown, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AvatarInitials } from '@/components/avatar-initials'
import { Stars } from '@/components/stars'
import type { CollabList } from '@/lib/mock-data'
import { listsAdapter } from '@/lib/supabase-adapter'

type Item = CollabList['items'][number]

export function CollabListView({ list }: { list: CollabList }) {
  const [items, setItems] = useState<Item[]>(list.items)

  const ranked = useMemo(
    () => [...items].sort((a, b) => b.votes - a.votes),
    [items],
  )

  function vote(movieId: string, dir: 1 | -1) {
    let targetVotes = 0
    let delta = 0

    setItems((prev) =>
      prev.map((it) => {
        if (it.movie.id !== movieId) return it
        // alterna o voto: clicar de novo na mesma direção remove
        const newVote = it.youVoted === dir ? 0 : dir
        delta = newVote - it.youVoted
        targetVotes = it.votes + delta
        return { ...it, votes: targetVotes, youVoted: newVote as Item['youVoted'] }
      }),
    )

    // =====================================================================
    // INTEGRAÇÃO COM O SUPABASE
    // =====================================================================
    if (delta !== 0) {
      // 💡 MUDANÇA REQUERIDA: 
      // 1. Substitua list.id pelo UUID da lista gerada no seu banco de dados Supabase
      // 2. Substitua o mapeamento abaixo para obter o ID numérico real do filme
      const listUuid = '00000000-0000-0000-0000-000000000000' // TODO: usar list.id (UUID)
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
      const numericTmdbId = movieMapping[movieId] || 999

      listsAdapter.voteEntry(listUuid, numericTmdbId, targetVotes - delta, delta)
        .then(({ error }) => {
          if (error) {
            console.error('Erro ao sincronizar voto no Supabase:', error.message)
          } else {
            console.log('Voto sincronizado no Supabase!')
          }
        })
        .catch((err) => console.error('Erro inesperado ao votar:', err))
    }
  }

  return (
    <div>
      {/* Cabeçalho da lista */}
      <header className="rounded-2xl border border-border bg-card p-6">
        <span className="text-xs font-medium uppercase tracking-wide text-primary">
          Lista colaborativa
        </span>
        <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          {list.title}
        </h1>
        <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
          {list.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <AvatarInitials user={list.creator} size="md" />
              {list.collaborators.map((u) => (
                <AvatarInitials key={u.id} user={u} size="md" />
              ))}
            </div>
            <div className="text-sm">
              <p className="font-medium">
                Criada por {list.creator.name.split(' ')[0]}
              </p>
              <p className="text-xs text-muted-foreground">
                + {list.collaborators.length} colaboradores · {items.length} filmes
              </p>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            <Plus size={16} />
            Adicionar filme
          </button>
        </div>
      </header>

      {/* Lista votável */}
      <ol className="mt-6 flex flex-col gap-3">
        {ranked.map((item, i) => (
          <li
            key={item.movie.id}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-primary/30 sm:gap-4 sm:p-4"
          >
            {/* Votação */}
            <div className="flex flex-col items-center gap-0.5">
              <button
                onClick={() => vote(item.movie.id, 1)}
                aria-label="Votar a favor"
                className={cn(
                  'flex size-8 items-center justify-center rounded-md transition-colors hover:bg-secondary',
                  item.youVoted === 1 ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <ChevronUp size={20} strokeWidth={2.5} />
              </button>
              <span className="text-sm font-semibold tabular-nums">{item.votes}</span>
              <button
                onClick={() => vote(item.movie.id, -1)}
                aria-label="Votar contra"
                className={cn(
                  'flex size-8 items-center justify-center rounded-md transition-colors hover:bg-secondary',
                  item.youVoted === -1 ? 'text-destructive' : 'text-muted-foreground',
                )}
              >
                <ChevronDown size={20} strokeWidth={2.5} />
              </button>
            </div>

            {/* Posição */}
            <span className="w-5 text-center text-lg font-semibold text-muted-foreground/50 tabular-nums">
              {i + 1}
            </span>

            {/* Pôster */}
            <Link
              href={`/filme/${item.movie.id}`}
              className="relative aspect-[2/3] w-12 shrink-0 overflow-hidden rounded-md sm:w-14"
            >
              <Image
                src={item.movie.poster || '/placeholder.svg'}
                alt={`Pôster de ${item.movie.title}`}
                fill
                sizes="56px"
                className="object-cover"
              />
            </Link>

            {/* Infos */}
            <div className="min-w-0 flex-1">
              <Link href={`/filme/${item.movie.id}`}>
                <h3 className="truncate font-medium hover:text-primary">
                  {item.movie.title}{' '}
                  <span className="font-normal text-muted-foreground">
                    {item.movie.year}
                  </span>
                </h3>
              </Link>
              <div className="mt-1 flex items-center gap-2">
                <Stars value={item.movie.rating} size={13} />
                <span className="hidden text-xs text-muted-foreground sm:inline">
                  {item.movie.genres[0]}
                </span>
              </div>
            </div>

            {/* Quem adicionou */}
            <div className="hidden items-center gap-2 sm:flex">
              <AvatarInitials user={item.addedBy} size="sm" />
              <div className="text-xs">
                <p className="text-muted-foreground">adicionado por</p>
                <p className="font-medium">{item.addedBy.name.split(' ')[0]}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

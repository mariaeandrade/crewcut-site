'use client'

import { useState } from 'react'
import { Star, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Movie } from '@/lib/mock-data'
import { reviewsAdapter, authAdapter } from '@/lib/supabase-adapter'

const criteriaLabels: { key: keyof Movie['criteria']; label: string }[] = [
  { key: 'roteiro', label: 'Roteiro' },
  { key: 'atuacao', label: 'Atuação' },
  { key: 'fotografia', label: 'Fotografia' },
  { key: 'trilha', label: 'Trilha' },
]

export function RatingWidget({ movie }: { movie: Movie }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [liked, setLiked] = useState(false)
  const [reviewText, setReviewText] = useState('') // Adicionado estado para o texto da review
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [criteria, setCriteria] = useState({
    roteiro: 3,
    atuacao: 3,
    fotografia: 3,
    trilha: 3,
  })

  // =====================================================================
  // INTEGRAÇÃO COM O SUPABASE
  // =====================================================================
  async function handlePublish() {
    if (rating === 0) {
      alert('Por favor, dê uma nota em estrelas antes de publicar.')
      return
    }

    setIsSubmitting(true)
    try {
      // 1. Obtém o usuário logado no Supabase
      // 💡 MUDANÇA REQUERIDA: Garanta que o usuário esteja autenticado no seu app
      const { user, error: userError } = await authAdapter.getCurrentUser()
      
      if (userError || !user) {
        alert('Você precisa estar logado para publicar uma avaliação! Verifique sua conexão com o Supabase.')
        setIsSubmitting(false)
        return
      }

      // 2. Mapeamento do ID do filme
      // 💡 MUDANÇA REQUERIDA: O banco usa IDs numéricos (do TMDB).
      // Se seu mockup usa strings (ex: 'neon-drift'), mude para IDs numéricos reais na API.
      // Aqui usamos um ID numérico temporário (550 = Clube da Luta) como exemplo.
      const numericTmdbId = 550 

      // 3. Salva no banco de dados do Supabase
      const { data, error } = await reviewsAdapter.create({
        user_id: user.id,
        tmdb_id: numericTmdbId,
        rating: rating,
        review_text: reviewText || undefined,
        is_spoiler: false,
        has_like: liked,
        score_script: criteria.roteiro,
        score_acting: criteria.atuacao,
        score_cinematography: criteria.fotografia,
        score_soundtrack: criteria.trilha,
      })

      if (error) {
        alert(`Erro do Supabase: ${error.message}`)
      } else {
        alert('Avaliação publicada com sucesso no Supabase!')
        setReviewText('')
      }
    } catch (err: any) {
      alert(`Erro inesperado: ${err.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="font-semibold">Sua avaliação</h2>

      {/* Estrelas + favorito */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-1"
          onMouseLeave={() => setHover(0)}
          role="radiogroup"
          aria-label="Nota de 1 a 5 estrelas"
        >
          {[1, 2, 3, 4, 5].map((n) => {
            const filled = (hover || rating) >= n
            return (
              <button
                key={n}
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} estrela${n > 1 ? 's' : ''}`}
                onMouseEnter={() => setHover(n)}
                onClick={() => setRating(n)}
                className="p-0.5 transition-transform hover:scale-110"
              >
                <Star
                  size={30}
                  className={cn(
                    'transition-colors',
                    filled ? 'fill-star text-star' : 'text-muted-foreground/40',
                  )}
                />
              </button>
            )
          })}
        </div>

        <button
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}
          aria-label="Favoritar filme"
          className={cn(
            'flex size-12 items-center justify-center rounded-full border transition-colors',
            liked
              ? 'border-heart bg-heart/15 text-heart'
              : 'border-border text-muted-foreground hover:border-heart hover:text-heart',
          )}
        >
          <Heart size={22} className={cn(liked && 'fill-heart')} />
        </button>
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        {rating > 0
          ? `Você deu ${rating} de 5 estrelas`
          : 'Toque nas estrelas para avaliar'}
      </p>

      {/* Caixa de Texto para a Resenha */}
      <div className="mt-4">
        <label htmlFor="review-text" className="text-xs font-medium text-muted-foreground">
          Escreva um comentário (opcional)
        </label>
        <textarea
          id="review-text"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="O que você achou do filme? Adicione uma resenha..."
          className="mt-1 w-full rounded-lg border border-border bg-transparent p-2.5 text-sm outline-none focus:border-primary min-h-[80px] resize-none"
        />
      </div>

      {/* Critérios específicos */}
      <div className="mt-6 border-t border-border pt-5">
        <h3 className="mb-4 text-sm font-medium">Critérios específicos</h3>
        <div className="flex flex-col gap-4">
          {criteriaLabels.map(({ key, label }) => (
            <div key={key}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor={`crit-${key}`} className="text-muted-foreground">
                  {label}
                </label>
                <span className="font-medium tabular-nums">
                  {criteria[key].toFixed(1)}
                </span>
              </div>
              <input
                id={`crit-${key}`}
                type="range"
                min={0}
                max={5}
                step={0.5}
                value={criteria[key]}
                onChange={(e) =>
                  setCriteria((c) => ({ ...c, [key]: Number(e.target.value) }))
                }
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
                style={{ accentColor: 'var(--primary)' }}
              />
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handlePublish}
        disabled={isSubmitting}
        className="mt-6 w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {isSubmitting ? 'Publicando...' : 'Publicar avaliação'}
      </button>
    </div>
  )
}

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// =====================================================================
// INTERFACES & TYPES (Mapped from database structure)
// =====================================================================

export interface Profile {
  id: string
  username: string
  avatar_url?: string
  badges: string[]
  created_at?: string
}

export interface Review {
  id?: string
  user_id: string
  tmdb_id: number
  rating: number
  review_text?: string
  is_spoiler: boolean
  has_like: boolean
  score_script?: number
  score_acting?: number
  score_cinematography?: number
  score_soundtrack?: number
  created_at?: string
  profiles?: Profile // Para joins de consulta
}

export interface WatchlistEntry {
  user_id: string
  tmdb_id: number
  created_at?: string
}

export interface MovieSwipe {
  user_id: string
  tmdb_id: number
  swipe_type: 'like' | 'dislike'
  created_at?: string
}

export interface CollabList {
  id?: string
  title: string
  description?: string
  owner_id: string
  is_public: boolean
  created_at?: string
  profiles?: Profile // Dono da lista
}

export interface ListMember {
  list_id: string
  user_id: string
  created_at?: string
  profiles?: Profile // Perfil do membro
}

export interface ListEntry {
  list_id: string
  tmdb_id: number
  added_by: string
  votes: number
  created_at?: string
  profiles?: Profile // Quem adicionou
}

// =====================================================================
// AUTENTICAÇÃO E PERFIL (profiles)
// =====================================================================

export const authAdapter = {
  /**
   * Realiza o cadastro de um novo usuário enviando metadados que populam o profile automático
   */
  async signUp(email: string, password: string, username: string, avatarUrl?: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
          avatar_url: avatarUrl,
        },
      },
    })
    return { data, error }
  },

  /**
   * Realiza o login do usuário
   */
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  },

  /**
   * Faz logout do usuário atual
   */
  async signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  /**
   * Obtém o perfil do usuário logado
   */
  async getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { user: null, profile: null, error: null }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    return { user, profile: profile as Profile | null, error }
  },
}

// =====================================================================
// AVALIAÇÕES (reviews)
// =====================================================================

export const reviewsAdapter = {
  /**
   * Obtém todas as avaliações de um filme específico (incluindo dados do autor)
   */
  async getByMovie(tmdbId: number) {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        profiles (
          id,
          username,
          avatar_url,
          badges
        )
      `)
      .eq('tmdb_id', tmdbId)
      .order('created_at', { ascending: false })

    return { data: data as Review[] | null, error }
  },

  /**
   * Obtém o diário/feed de reviews de forma global (ou de um usuário específico)
   */
  async getFeed(userId?: string) {
    let query = supabase
      .from('reviews')
      .select(`
        *,
        profiles (
          id,
          username,
          avatar_url,
          badges
        )
      `)
      .order('created_at', { ascending: false })

    if (userId) {
      query = query.eq('user_id', userId)
    }

    const { data, error } = await query
    return { data: data as Review[] | null, error }
  },

  /**
   * Cria uma nova avaliação para um filme
   */
  async create(review: Omit<Review, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('reviews')
      .insert([review])
      .select()
      .single()

    return { data: data as Review | null, error }
  },
}

// =====================================================================
// LISTA DE DESEJOS (watchlist)
// =====================================================================

export const watchlistAdapter = {
  /**
   * Obtém a lista de desejos de um usuário
   */
  async getByUser(userId: string) {
    const { data, error } = await supabase
      .from('watchlist')
      .select('tmdb_id, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    return { data: data as { tmdb_id: number; created_at: string }[] | null, error }
  },

  /**
   * Adiciona um filme à lista de desejos
   */
  async add(userId: string, tmdbId: number) {
    const { data, error } = await supabase
      .from('watchlist')
      .insert([{ user_id: userId, tmdb_id: tmdbId }])

    return { data, error }
  },

  /**
   * Remove um filme da lista de desejos
   */
  async remove(userId: string, tmdbId: number) {
    const { data, error } = await supabase
      .from('watchlist')
      .delete()
      .eq('user_id', userId)
      .eq('tmdb_id', tmdbId)

    return { data, error }
  },
}

// =====================================================================
// TINDER DE FILMES (movie_swipes)
// =====================================================================

export const swipesAdapter = {
  /**
   * Registra um swipe ('like' ou 'dislike')
   */
  async swipe(userId: string, tmdbId: number, swipeType: 'like' | 'dislike') {
    const { data, error } = await supabase
      .from('movie_swipes')
      .upsert({
        user_id: userId,
        tmdb_id: tmdbId,
        swipe_type: swipeType,
      })
      .select()
      .single()

    return { data: data as MovieSwipe | null, error }
  },

  /**
   * Busca por afinidades (matches) com outros usuários baseado em curtidas compartilhadas
   */
  async getAffinities(userId: string) {
    // 1. Busca os IDs de filmes curtidos pelo usuário atual
    const { data: myLikes } = await supabase
      .from('movie_swipes')
      .select('tmdb_id')
      .eq('user_id', userId)
      .eq('swipe_type', 'like')

    if (!myLikes || myLikes.length === 0) {
      return { data: [], error: null }
    }

    const movieIds = myLikes.map(like => like.tmdb_id)

    // 2. Busca outros perfis que deram 'like' nesses mesmos filmes
    const { data, error } = await supabase
      .from('movie_swipes')
      .select(`
        user_id,
        profiles (
          id,
          username,
          avatar_url,
          badges
        )
      `)
      .in('tmdb_id', movieIds)
      .eq('swipe_type', 'like')
      .neq('user_id', userId)

    if (error) return { data: null, error }

    // 3. Agrupa por usuário para contar os matches e calcular porcentagem/grau de afinidade
    const counts: { [key: string]: { profile: Profile; count: number } } = {}
    data.forEach((swipe: any) => {
      const uId = swipe.user_id
      if (!counts[uId]) {
        counts[uId] = {
          profile: swipe.profiles as Profile,
          count: 0,
        }
      }
      counts[uId].count++
    })

    // Retorna uma lista ordenada por quantidade de curtidas em comum
    const result = Object.values(counts)
      .map(item => ({
        profile: item.profile,
        commonLikes: item.count,
        affinityScore: Math.round((item.count / movieIds.length) * 100),
      }))
      .sort((a, b) => b.commonLikes - a.commonLikes)

    return { data: result, error: null }
  },
}

// =====================================================================
// LISTAS COLABORATIVAS
// =====================================================================

export const listsAdapter = {
  /**
   * Retorna as listas públicas e as que o usuário faz parte (dono ou membro)
   */
  async getAll() {
    const { data, error } = await supabase
      .from('lists')
      .select(`
        *,
        profiles (
          id,
          username,
          avatar_url
        )
      `)
      .order('created_at', { ascending: false })

    return { data: data as CollabList[] | null, error }
  },

  /**
   * Cria uma nova lista
   */
  async create(title: string, description: string, ownerId: string, isPublic = true) {
    const { data, error } = await supabase
      .from('lists')
      .insert([{ title, description, owner_id: ownerId, is_public: isPublic }])
      .select()
      .single()

    return { data: data as CollabList | null, error }
  },

  /**
   * Adiciona um novo colaborador/membro à lista
   */
  async addMember(listId: string, userId: string) {
    const { data, error } = await supabase
      .from('list_members')
      .insert([{ list_id: listId, user_id: userId }])

    return { data, error }
  },

  /**
   * Remove um colaborador da lista
   */
  async removeMember(listId: string, userId: string) {
    const { data, error } = await supabase
      .from('list_members')
      .delete()
      .eq('list_id', listId)
      .eq('user_id', userId)

    return { data, error }
  },

  /**
   * Retorna os membros colaboradores da lista
   */
  async getMembers(listId: string) {
    const { data, error } = await supabase
      .from('list_members')
      .select(`
        user_id,
        profiles (
          id,
          username,
          avatar_url
        )
      `)
      .eq('list_id', listId)

    return { data, error }
  },

  /**
   * Obtém todas as entradas (filmes) de uma lista colaborativa (ordenados por votos)
   */
  async getEntries(listId: string) {
    const { data, error } = await supabase
      .from('list_entries')
      .select(`
        *,
        profiles (
          id,
          username,
          avatar_url
        )
      `)
      .eq('list_id', listId)
      .order('votes', { ascending: false })

    return { data: data as ListEntry[] | null, error }
  },

  /**
   * Adiciona um filme na lista colaborativa
   */
  async addEntry(listId: string, tmdbId: number, addedBy: string) {
    const { data, error } = await supabase
      .from('list_entries')
      .insert([{ list_id: listId, tmdb_id: tmdbId, added_by: addedBy }])

    return { data, error }
  },

  /**
   * Vota (upvote/downvote) em uma entrada da lista
   */
  async voteEntry(listId: string, tmdbId: number, currentVotes: number, increment: number) {
    const { data, error } = await supabase
      .from('list_entries')
      .update({ votes: currentVotes + increment })
      .eq('list_id', listId)
      .eq('tmdb_id', tmdbId)

    return { data, error }
  },
}

export type Movie = {
  id: string
  title: string
  year: number
  director: string
  genres: string[]
  runtime: number
  rating: number // média da comunidade (0-5)
  votes: number
  poster: string
  synopsis: string
  platforms: string[]
  criteria: { roteiro: number; atuacao: number; fotografia: number; trilha: number }
}

export type User = {
  id: string
  name: string
  handle: string
  color: string
}

export type Activity = {
  id: string
  user: User
  movie: Movie
  rating: number
  liked: boolean
  review?: string
  spoiler?: boolean
  timeAgo: string
}

export const users: User[] = [
  { id: 'u1', name: 'Marina Alves', handle: 'marina', color: 'oklch(0.74 0.11 195)' },
  { id: 'u2', name: 'Caio Ferreira', handle: 'caiof', color: 'oklch(0.7 0.12 150)' },
  { id: 'u3', name: 'Bia Nunes', handle: 'bia.cine', color: 'oklch(0.82 0.14 80)' },
  { id: 'u4', name: 'Rafael Lima', handle: 'rafa', color: 'oklch(0.66 0.16 30)' },
  { id: 'u5', name: 'Júlia Costa', handle: 'jucosta', color: 'oklch(0.62 0.13 260)' },
  { id: 'u6', name: 'Pedro Rocha', handle: 'pedror', color: 'oklch(0.7 0.13 320)' },
]

export const movies: Movie[] = [
  {
    id: 'neon-drift',
    title: 'Neon Drift',
    year: 2024,
    director: 'Lana Okafor',
    genres: ['Ficção Científica', 'Suspense'],
    runtime: 128,
    rating: 4.3,
    votes: 12840,
    poster: '/posters/neon-drift.png',
    synopsis:
      'Em uma metrópole movida a luz e dados, uma mensageira descobre um sinal capaz de reescrever a memória da cidade — e precisa decidir o que vale a pena lembrar.',
    platforms: ['Netflix', 'Max', 'Prime Video'],
    criteria: { roteiro: 4.2, atuacao: 4.5, fotografia: 4.8, trilha: 4.6 },
  },
  {
    id: 'ultimo-inverno',
    title: 'O Último Inverno',
    year: 2023,
    director: 'Henrik Sól',
    genres: ['Drama'],
    runtime: 112,
    rating: 4.6,
    votes: 8210,
    poster: '/posters/ultimo-inverno.png',
    synopsis:
      'Após uma perda, uma mulher retorna à casa da infância nas montanhas e reencontra fantasmas afetivos enquanto a neve isola o vilarejo.',
    platforms: ['Mubi', 'Prime Video'],
    criteria: { roteiro: 4.7, atuacao: 4.8, fotografia: 4.5, trilha: 4.3 },
  },
  {
    id: 'mares-profundas',
    title: 'Marés Profundas',
    year: 2025,
    director: 'Yuki Tanaka',
    genres: ['Suspense', 'Aventura'],
    runtime: 134,
    rating: 4.1,
    votes: 5430,
    poster: '/posters/mares-profundas.png',
    synopsis:
      'Uma equipe de mergulhadores investiga um eco vindo das profundezas e descobre que algo lá embaixo está respondendo.',
    platforms: ['Disney+', 'Max'],
    criteria: { roteiro: 3.9, atuacao: 4.0, fotografia: 4.7, trilha: 4.4 },
  },
  {
    id: 'cidade-de-vidro',
    title: 'Cidade de Vidro',
    year: 2022,
    director: 'Marco Vélez',
    genres: ['Noir', 'Crime'],
    runtime: 121,
    rating: 4.4,
    votes: 9980,
    poster: '/posters/cidade-de-vidro.png',
    synopsis:
      'Um detetive insone persegue um caso impossível por uma cidade que nunca para de chover, onde cada reflexo esconde uma verdade.',
    platforms: ['Max', 'Apple TV+'],
    criteria: { roteiro: 4.5, atuacao: 4.3, fotografia: 4.6, trilha: 4.2 },
  },
  {
    id: 'heranca',
    title: 'Herança',
    year: 2024,
    director: 'Sofia Renault',
    genres: ['Drama', 'Família'],
    runtime: 105,
    rating: 4.0,
    votes: 4120,
    poster: '/posters/heranca.png',
    synopsis:
      'Dois irmãos se reencontram para dividir a casa dos pais e acabam dividindo, também, tudo que nunca conseguiram dizer.',
    platforms: ['Netflix', 'Globoplay'],
    criteria: { roteiro: 4.3, atuacao: 4.4, fotografia: 3.9, trilha: 3.8 },
  },
  {
    id: 'velocidade-maxima',
    title: 'Velocidade Máxima',
    year: 2025,
    director: 'Drew Halston',
    genres: ['Ação'],
    runtime: 118,
    rating: 3.8,
    votes: 15300,
    poster: '/posters/velocidade-maxima.png',
    synopsis:
      'Uma pilota aposentada volta às pistas clandestinas para pagar uma dívida — e descobre que a corrida mais perigosa é contra o próprio passado.',
    platforms: ['Prime Video', 'Netflix'],
    criteria: { roteiro: 3.5, atuacao: 3.7, fotografia: 4.2, trilha: 4.5 },
  },
  {
    id: 'floresta-silenciosa',
    title: 'A Floresta Silenciosa',
    year: 2023,
    director: 'Greta Møller',
    genres: ['Terror', 'Suspense'],
    runtime: 99,
    rating: 4.2,
    votes: 6700,
    poster: '/posters/floresta-silenciosa.png',
    synopsis:
      'Um grupo de amigos acampa numa floresta onde os sons desaparecem ao anoitecer. No silêncio absoluto, algo começa a se aproximar.',
    platforms: ['Shudder', 'Max'],
    criteria: { roteiro: 4.0, atuacao: 4.1, fotografia: 4.5, trilha: 4.7 },
  },
  {
    id: 'coracao-de-aco',
    title: 'Coração de Aço',
    year: 2021,
    director: 'Amir Haddad',
    genres: ['Drama', 'Guerra'],
    runtime: 142,
    rating: 4.5,
    votes: 11200,
    poster: '/posters/coracao-de-aco.png',
    synopsis:
      'Na linha de frente de um conflito esquecido, um jovem soldado escreve cartas que talvez nunca cheguem — e encontra humanidade onde menos esperava.',
    platforms: ['Apple TV+', 'Prime Video'],
    criteria: { roteiro: 4.6, atuacao: 4.7, fotografia: 4.4, trilha: 4.5 },
  },
]

export function getMovie(id: string): Movie {
  return movies.find((m) => m.id === id) ?? movies[0]
}

export const activities: Activity[] = [
  {
    id: 'a1',
    user: users[0],
    movie: movies[1],
    rating: 5,
    liked: true,
    review:
      'Um soco no estômago da forma mais bonita possível. A fotografia da neve dialoga com o luto de um jeito que ainda não consigo descrever.',
    timeAgo: 'há 2h',
  },
  {
    id: 'a2',
    user: users[1],
    movie: movies[0],
    rating: 4,
    liked: true,
    review:
      'A reviravolta do terceiro ato muda completamente a relação da protagonista com a cidade — eu não vi vindo de jeito nenhum.',
    spoiler: true,
    timeAgo: 'há 4h',
  },
  {
    id: 'a3',
    user: users[2],
    movie: movies[3],
    rating: 4,
    liked: false,
    review: 'Noir impecável de clima, mesmo quando o roteiro se perde um pouco no meio.',
    timeAgo: 'há 6h',
  },
  {
    id: 'a4',
    user: users[3],
    movie: movies[5],
    rating: 3,
    liked: false,
    review: 'Adrenalina garantida, história esquecível. Mas a trilha sonora é absurda.',
    timeAgo: 'há 8h',
  },
  {
    id: 'a5',
    user: users[4],
    movie: movies[7],
    rating: 5,
    liked: true,
    review:
      'Saí do cinema em silêncio. Poucas vezes um filme de guerra me lembrou tanto da delicadeza humana.',
    timeAgo: 'há 12h',
  },
  {
    id: 'a6',
    user: users[5],
    movie: movies[6],
    rating: 4,
    liked: true,
    timeAgo: 'há 1 dia',
  },
]

export type Challenge = {
  id: string
  title: string
  description: string
  progress: number
  total: number
  icon: 'trophy' | 'flame' | 'compass' | 'medal'
}

export const challenges: Challenge[] = [
  {
    id: 'c1',
    title: 'Maratona de Junho',
    description: 'Assista 10 filmes este mês',
    progress: 7,
    total: 10,
    icon: 'flame',
  },
  {
    id: 'c2',
    title: 'Volta ao Mundo',
    description: 'Filmes de 5 países diferentes',
    progress: 3,
    total: 5,
    icon: 'compass',
  },
  {
    id: 'c3',
    title: 'Crítico do Mês',
    description: 'Escreva 8 resenhas',
    progress: 8,
    total: 8,
    icon: 'medal',
  },
]

export type CollabList = {
  id: string
  title: string
  description: string
  creator: User
  collaborators: User[]
  items: {
    movie: Movie
    addedBy: User
    votes: number
    youVoted: 0 | 1 | -1
  }[]
}

export const collabList: CollabList = {
  id: 'l1',
  title: 'Sessões de Sexta',
  description: 'A fila democrática do nosso cineclube. Suba o que você quer ver primeiro.',
  creator: users[0],
  collaborators: [users[1], users[2], users[3], users[4]],
  items: [
    { movie: movies[7], addedBy: users[2], votes: 42, youVoted: 1 },
    { movie: movies[1], addedBy: users[0], votes: 38, youVoted: 0 },
    { movie: movies[3], addedBy: users[4], votes: 31, youVoted: 0 },
    { movie: movies[0], addedBy: users[1], votes: 27, youVoted: -1 },
    { movie: movies[6], addedBy: users[3], votes: 19, youVoted: 0 },
    { movie: movies[2], addedBy: users[2], votes: 12, youVoted: 0 },
  ],
}

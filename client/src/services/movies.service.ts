import type { Movie, MovieDetails, PaginatedResponse } from '../models'
import { mockMovies, mockReviews } from '../lib/mockData'

export interface MovieQueryParams {
  page?: number
  pageSize?: number
  genre?: number
  year?: number
  language?: string
  sortBy?: string
  query?: string
}

function paginate<T>(items: T[], page = 1, pageSize = 20): PaginatedResponse<T> {
  const start = (page - 1) * pageSize
  const data = items.slice(start, start + pageSize)
  return { data, page, pageSize, total: items.length, totalPages: Math.ceil(items.length / pageSize) }
}

function delay(ms = 400) {
  return new Promise(r => setTimeout(r, ms))
}

const moviesService = {
  getTrending: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay()
    const sorted = [...mockMovies].sort((a, b) => b.popularity - a.popularity)
    return paginate(sorted, params?.page, params?.pageSize)
  },

  getPopular: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay()
    const sorted = [...mockMovies].sort((a, b) => b.voteCount - a.voteCount)
    return paginate(sorted, params?.page, params?.pageSize)
  },

  getTopRated: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay()
    const sorted = [...mockMovies].sort((a, b) => b.voteAverage - a.voteAverage)
    return paginate(sorted, params?.page, params?.pageSize)
  },

  getUpcoming: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay()
    const upcoming = [...mockMovies].sort(() => Math.random() - 0.5)
    return paginate(upcoming, params?.page, params?.pageSize)
  },

  getRecentlyReleased: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay()
    const recent = [...mockMovies].sort((a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    )
    return paginate(recent, params?.page, params?.pageSize)
  },

  getById: async (id: string): Promise<MovieDetails> => {
    await delay(600)
    const movie = mockMovies.find(m => m.id === id) || mockMovies[0]
    const similar = mockMovies.filter(m => m.id !== id && m.genres.some(g => movie.genres.some(mg => mg.id === g.id))).slice(0, 6)
    return {
      ...movie,
      cast: [
        { id: 1, name: 'Timothée Chalamet', character: 'Paul Atreides', profilePath: null, order: 0 },
        { id: 2, name: 'Zendaya', character: 'Chani', profilePath: null, order: 1 },
        { id: 3, name: 'Rebecca Ferguson', character: 'Lady Jessica', profilePath: null, order: 2 },
        { id: 4, name: 'Josh Brolin', character: 'Gurney Halleck', profilePath: null, order: 3 },
        { id: 5, name: 'Austin Butler', character: 'Feyd-Rautha', profilePath: null, order: 4 },
        { id: 6, name: 'Florence Pugh', character: 'Princess Irulan', profilePath: null, order: 5 },
      ],
      crew: [],
      trailers: [],
      similarMovies: similar,
      reviewsPreview: mockReviews.slice(0, 3),
    }
  },

  search: async (query: string, params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay(300)
    const q = query.toLowerCase()
    const results = mockMovies.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.genres.some(g => g.name.toLowerCase().includes(q)) ||
      (m.director?.toLowerCase().includes(q))
    )
    return paginate(results, params?.page, params?.pageSize)
  },

  getByGenre: async (genreId: number, params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    await delay()
    const filtered = mockMovies.filter(m => m.genres.some(g => g.id === genreId))
    return paginate(filtered, params?.page, params?.pageSize)
  },

  getGenres: async (): Promise<{ id: number; name: string }[]> => {
    await delay(200)
    const genres = new Map<number, string>()
    mockMovies.forEach(m => m.genres.forEach(g => genres.set(g.id, g.name)))
    return Array.from(genres.entries()).map(([id, name]) => ({ id, name }))
  },

  rateMovie: async (_movieId: string, _rating: number): Promise<void> => {
    await delay(300)
  },

  removeRating: async (_movieId: string): Promise<void> => {
    await delay(300)
  },

  markWatched: async (_movieId: string): Promise<void> => {
    await delay(300)
  },

  unmarkWatched: async (_movieId: string): Promise<void> => {
    await delay(300)
  },

  addFavorite: async (_movieId: string): Promise<void> => {
    await delay(300)
  },

  removeFavorite: async (_movieId: string): Promise<void> => {
    await delay(300)
  },

  addToWatchlist: async (_movieId: string): Promise<void> => {
    await delay(300)
  },

  removeFromWatchlist: async (_movieId: string): Promise<void> => {
    await delay(300)
  },
}

export default moviesService

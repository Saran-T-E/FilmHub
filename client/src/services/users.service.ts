import type { User, Movie, ActivityItem, WatchlistItem, UserStats, PaginatedResponse } from '../models'
import { mockUsers, mockMovies, mockActivity } from '../lib/mockData'

function delay(ms = 400) { return new Promise(r => setTimeout(r, ms)) }
function paginate<T>(items: T[], page = 1, size = 20): PaginatedResponse<T> {
  const data = items.slice((page - 1) * size, page * size)
  return { data, page, pageSize: size, total: items.length, totalPages: Math.ceil(items.length / size) }
}

export interface UpdateProfilePayload {
  displayName?: string
  username?: string
  bio?: string
  avatar?: string
  coverImage?: string
}

const usersService = {
  getProfile: async (userId: string): Promise<User> => {
    await delay()
    return mockUsers.find(u => u.id === userId) || mockUsers[0]
  },

  getMe: async (): Promise<User> => {
    await delay(200)
    return mockUsers[0]
  },

  updateProfile: async (_userId: string, payload: UpdateProfilePayload): Promise<User> => {
    await delay(600)
    return { ...mockUsers[0], ...payload }
  },

  follow: async (_userId: string): Promise<void> => { await delay(300) },
  unfollow: async (_userId: string): Promise<void> => { await delay(300) },

  getFollowers: async (userId: string, page = 1): Promise<PaginatedResponse<User>> => {
    await delay()
    const followers = mockUsers.filter(u => u.id !== userId)
    return paginate(followers, page)
  },

  getFollowing: async (userId: string, page = 1): Promise<PaginatedResponse<User>> => {
    await delay()
    const following = mockUsers.filter(u => u.id !== userId)
    return paginate(following, page)
  },

  getWatchlist: async (_userId: string, page = 1): Promise<PaginatedResponse<WatchlistItem>> => {
    await delay()
    const items: WatchlistItem[] = mockMovies
      .filter(m => m.isInWatchlist)
      .map((m, i) => ({
        id: `wl${i}`,
        userId: _userId,
        movieId: m.id,
        movie: m,
        addedAt: new Date(Date.now() - 86400000 * i).toISOString(),
      }))
    return paginate(items, page)
  },

  getFavorites: async (_userId: string, page = 1): Promise<PaginatedResponse<Movie>> => {
    await delay()
    return paginate(mockMovies.filter(m => m.isFavorite), page)
  },

  getWatched: async (_userId: string, page = 1): Promise<PaginatedResponse<Movie>> => {
    await delay()
    return paginate(mockMovies.filter(m => m.isWatched), page)
  },

  getActivity: async (_userId: string, page = 1): Promise<PaginatedResponse<ActivityItem>> => {
    await delay()
    return paginate(mockActivity, page)
  },

  getStats: async (_userId: string): Promise<UserStats> => {
    await delay(300)
    return {
      totalWatched: 304,
      totalReviews: 45,
      totalRatings: 189,
      averageRating: 7.4,
      favoriteGenres: [
        { genre: { id: 878, name: 'Science Fiction' }, count: 42 },
        { genre: { id: 18, name: 'Drama' }, count: 38 },
        { genre: { id: 28, name: 'Action' }, count: 25 },
      ],
      watchedThisYear: 48,
      watchedThisMonth: 6,
    }
  },

  searchUsers: async (query: string): Promise<User[]> => {
    await delay(300)
    const q = query.toLowerCase()
    return mockUsers.filter(u =>
      u.username.toLowerCase().includes(q) ||
      u.displayName.toLowerCase().includes(q)
    )
  },
}

export default usersService

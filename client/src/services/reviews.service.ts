import type { Review, Comment, PaginatedResponse } from '../models'
import { mockReviews, mockUsers } from '../lib/mockData'

function delay(ms = 400) { return new Promise(r => setTimeout(r, ms)) }
function paginate<T>(items: T[], page = 1, size = 20): PaginatedResponse<T> {
  const data = items.slice((page - 1) * size, page * size)
  return { data, page, pageSize: size, total: items.length, totalPages: Math.ceil(items.length / size) }
}

export interface CreateReviewPayload {
  movieId: string
  rating: number | null
  content: string
  hasSpoilers: boolean
}

const reviewsService = {
  getByMovie: async (movieId: string, page = 1): Promise<PaginatedResponse<Review>> => {
    await delay()
    return paginate(mockReviews.filter(r => r.movieId === movieId), page)
  },

  getByUser: async (userId: string, page = 1): Promise<PaginatedResponse<Review>> => {
    await delay()
    return paginate(mockReviews.filter(r => r.userId === userId), page)
  },

  getById: async (id: string): Promise<Review> => {
    await delay()
    return mockReviews.find(r => r.id === id) || mockReviews[0]
  },

  getFeed: async (page = 1): Promise<PaginatedResponse<Review>> => {
    await delay()
    return paginate([...mockReviews].reverse(), page)
  },

  create: async (payload: CreateReviewPayload): Promise<Review> => {
    await delay(600)
    return {
      id: `r${Date.now()}`,
      movieId: payload.movieId,
      userId: 'u1',
      user: mockUsers[0],
      rating: payload.rating,
      content: payload.content,
      hasSpoilers: payload.hasSpoilers,
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  },

  update: async (id: string, data: Partial<Review>): Promise<Review> => {
    await delay(500)
    const existing = mockReviews.find(r => r.id === id) || mockReviews[0]
    return { ...existing, ...data, updatedAt: new Date().toISOString() }
  },

  delete: async (_id: string): Promise<void> => { await delay(400) },
  like: async (_id: string): Promise<void> => { await delay(200) },
  unlike: async (_id: string): Promise<void> => { await delay(200) },

  getComments: async (reviewId: string): Promise<Comment[]> => {
    await delay()
    return [
      {
        id: 'cmt1', reviewId, userId: 'u2', user: mockUsers[1],
        content: 'Totally agree with your take on this!',
        createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]
  },

  addComment: async (reviewId: string, content: string): Promise<Comment> => {
    await delay(500)
    return {
      id: `cmt${Date.now()}`, reviewId, userId: 'u1', user: mockUsers[0],
      content, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    }
  },
}

export default reviewsService

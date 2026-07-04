import apiClient from './api'
import type { Review, Comment, PaginatedResponse } from '../models'

export interface CreateReviewPayload {
  movieId: string
  content: string
  rating?: number
  hasSpoilers?: boolean
}

export interface UpdateReviewPayload {
  content?: string
  rating?: number
  hasSpoilers?: boolean
}

const reviewsService = {
  getMovieReviews: async (movieId: string, params?: { page?: number; pageSize?: number }): Promise<PaginatedResponse<Review>> => {
    const { data } = await apiClient.get<PaginatedResponse<Review>>(`/movies/${movieId}/reviews`, { params })
    return data
  },

  getUserReviews: async (userId: string, params?: { page?: number; pageSize?: number }): Promise<PaginatedResponse<Review>> => {
    const { data } = await apiClient.get<PaginatedResponse<Review>>(`/users/${userId}/reviews`, { params })
    return data
  },

  getById: async (id: string): Promise<Review> => {
    const { data } = await apiClient.get<Review>(`/reviews/${id}`)
    return data
  },

  create: async (payload: CreateReviewPayload): Promise<Review> => {
    const { data } = await apiClient.post<Review>('/reviews', payload)
    return data
  },

  update: async (id: string, payload: UpdateReviewPayload): Promise<Review> => {
    const { data } = await apiClient.patch<Review>(`/reviews/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/reviews/${id}`)
  },

  like: async (id: string): Promise<void> => {
    await apiClient.post(`/reviews/${id}/like`)
  },

  unlike: async (id: string): Promise<void> => {
    await apiClient.delete(`/reviews/${id}/like`)
  },

  getComments: async (reviewId: string): Promise<Comment[]> => {
    const { data } = await apiClient.get<Comment[]>(`/reviews/${reviewId}/comments`)
    return data
  },

  addComment: async (reviewId: string, content: string): Promise<Comment> => {
    const { data } = await apiClient.post<Comment>(`/reviews/${reviewId}/comments`, { content })
    return data
  },

  deleteComment: async (reviewId: string, commentId: string): Promise<void> => {
    await apiClient.delete(`/reviews/${reviewId}/comments/${commentId}`)
  },
}

export default reviewsService

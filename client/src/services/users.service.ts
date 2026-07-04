import apiClient from './api'
import type { User, Movie, ActivityItem, WatchlistItem, UserStats, PaginatedResponse } from '../models'

export interface UpdateProfilePayload {
  displayName?: string
  bio?: string
  avatar?: string
  coverImage?: string
}

const usersService = {
  getProfile: async (userId: string): Promise<User> => {
    const { data } = await apiClient.get<User>(`/users/${userId}`)
    return data
  },

  getUserByUsername: async (username: string): Promise<User> => {
    const { data } = await apiClient.get<User>(`/users/by-username/${username}`)
    return data
  },

  updateProfile: async (payload: UpdateProfilePayload): Promise<User> => {
    const { data } = await apiClient.patch<User>('/users/me', payload)
    return data
  },

  follow: async (userId: string): Promise<void> => {
    await apiClient.post(`/users/${userId}/follow`)
  },

  unfollow: async (userId: string): Promise<void> => {
    await apiClient.delete(`/users/${userId}/follow`)
  },

  getFollowers: async (userId: string, params?: { page?: number }): Promise<PaginatedResponse<User>> => {
    const { data } = await apiClient.get<PaginatedResponse<User>>(`/users/${userId}/followers`, { params })
    return data
  },

  getFollowing: async (userId: string, params?: { page?: number }): Promise<PaginatedResponse<User>> => {
    const { data } = await apiClient.get<PaginatedResponse<User>>(`/users/${userId}/following`, { params })
    return data
  },

  getFavoriteMovies: async (userId: string): Promise<Movie[]> => {
    const { data } = await apiClient.get<Movie[]>(`/users/${userId}/favorites`)
    return data
  },

  getWatchedMovies: async (userId: string, params?: { page?: number }): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>(`/users/${userId}/watched`, { params })
    return data
  },

  getWatchlist: async (userId: string, params?: { page?: number }): Promise<PaginatedResponse<WatchlistItem>> => {
    const { data } = await apiClient.get<PaginatedResponse<WatchlistItem>>(`/users/${userId}/watchlist`, { params })
    return data
  },

  getActivity: async (userId: string, params?: { page?: number }): Promise<PaginatedResponse<ActivityItem>> => {
    const { data } = await apiClient.get<PaginatedResponse<ActivityItem>>(`/users/${userId}/activity`, { params })
    return data
  },

  getStats: async (userId: string): Promise<UserStats> => {
    const { data } = await apiClient.get<UserStats>(`/users/${userId}/stats`)
    return data
  },

  searchUsers: async (query: string): Promise<User[]> => {
    const { data } = await apiClient.get<User[]>('/users/search', { params: { query } })
    return data
  },
}

export default usersService

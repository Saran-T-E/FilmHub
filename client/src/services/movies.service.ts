import apiClient from './api'
import type { Movie, MovieDetails, PaginatedResponse } from '../models'

export interface MovieQueryParams {
  page?: number
  pageSize?: number
  genre?: number
  year?: number
  language?: string
  sortBy?: string
  query?: string
}

const moviesService = {
  getTrending: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>('/movies/trending', { params })
    return data
  },

  getPopular: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>('/movies/popular', { params })
    return data
  },

  getTopRated: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>('/movies/top-rated', { params })
    return data
  },

  getUpcoming: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>('/movies/upcoming', { params })
    return data
  },

  getRecentlyReleased: async (params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>('/movies/recent', { params })
    return data
  },

  getById: async (id: string): Promise<MovieDetails> => {
    const { data } = await apiClient.get<MovieDetails>(`/movies/${id}`)
    return data
  },

  search: async (query: string, params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>('/movies/search', {
      params: { query, ...params },
    })
    return data
  },

  getByGenre: async (genreId: number, params?: MovieQueryParams): Promise<PaginatedResponse<Movie>> => {
    const { data } = await apiClient.get<PaginatedResponse<Movie>>(`/movies/genre/${genreId}`, { params })
    return data
  },

  getGenres: async (): Promise<{ id: number; name: string }[]> => {
    const { data } = await apiClient.get<{ id: number; name: string }[]>('/movies/genres')
    return data
  },

  rateMovie: async (movieId: string, rating: number): Promise<void> => {
    await apiClient.post(`/movies/${movieId}/rate`, { rating })
  },

  removeRating: async (movieId: string): Promise<void> => {
    await apiClient.delete(`/movies/${movieId}/rate`)
  },

  markWatched: async (movieId: string): Promise<void> => {
    await apiClient.post(`/movies/${movieId}/watched`)
  },

  unmarkWatched: async (movieId: string): Promise<void> => {
    await apiClient.delete(`/movies/${movieId}/watched`)
  },

  addFavorite: async (movieId: string): Promise<void> => {
    await apiClient.post(`/movies/${movieId}/favorite`)
  },

  removeFavorite: async (movieId: string): Promise<void> => {
    await apiClient.delete(`/movies/${movieId}/favorite`)
  },

  addToWatchlist: async (movieId: string): Promise<void> => {
    await apiClient.post(`/movies/${movieId}/watchlist`)
  },

  removeFromWatchlist: async (movieId: string): Promise<void> => {
    await apiClient.delete(`/movies/${movieId}/watchlist`)
  },
}

export default moviesService

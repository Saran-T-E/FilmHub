import apiClient from './api'
import type { ChatMessage, PaginatedResponse } from '../models'

const chatService = {
  getMessages: async (movieId: string, params?: { page?: number; pageSize?: number; before?: string }): Promise<PaginatedResponse<ChatMessage>> => {
    const { data } = await apiClient.get<PaginatedResponse<ChatMessage>>(`/movies/${movieId}/chat`, { params })
    return data
  },

  sendMessage: async (movieId: string, content: string, imageUrl?: string): Promise<ChatMessage> => {
    const { data } = await apiClient.post<ChatMessage>(`/movies/${movieId}/chat`, { content, imageUrl })
    return data
  },

  deleteMessage: async (movieId: string, messageId: string): Promise<void> => {
    await apiClient.delete(`/movies/${movieId}/chat/${messageId}`)
  },

  getOnlineCount: async (movieId: string): Promise<{ count: number }> => {
    const { data } = await apiClient.get<{ count: number }>(`/movies/${movieId}/chat/online`)
    return data
  },
}

export default chatService

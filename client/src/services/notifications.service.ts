import apiClient from './api'
import type { Notification, PaginatedResponse } from '../models'

const notificationsService = {
  getAll: async (params?: { page?: number; pageSize?: number; unreadOnly?: boolean }): Promise<PaginatedResponse<Notification>> => {
    const { data } = await apiClient.get<PaginatedResponse<Notification>>('/notifications', { params })
    return data
  },

  getUnreadCount: async (): Promise<{ count: number }> => {
    const { data } = await apiClient.get<{ count: number }>('/notifications/unread-count')
    return data
  },

  markRead: async (id: string): Promise<void> => {
    await apiClient.patch(`/notifications/${id}/read`)
  },

  markAllRead: async (): Promise<void> => {
    await apiClient.patch('/notifications/read-all')
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/notifications/${id}`)
  },
}

export default notificationsService

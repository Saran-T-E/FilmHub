import type { Notification, PaginatedResponse } from '../models'
import { mockNotifications, mockUsers } from '../lib/mockData'

function delay(ms = 300) { return new Promise(r => setTimeout(r, ms)) }

const extraNotifications: Notification[] = [
  {
    id: 'n2', type: 'follow', actorId: 'u2', actor: mockUsers[1],
    targetId: 'u1', targetType: 'user',
    message: 'started following you', isRead: false,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'n3', type: 'comment', actorId: 'u2', actor: mockUsers[1],
    targetId: 'r1', targetType: 'review',
    message: 'commented on your review of Dune: Part Two', isRead: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'n4', type: 'like', actorId: 'u2', actor: mockUsers[1],
    targetId: 'r2', targetType: 'review',
    message: 'liked your review of Oppenheimer', isRead: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'n5', type: 'review', actorId: 'u2', actor: mockUsers[1],
    targetId: 'm12', targetType: 'movie',
    message: 'reviewed Spider-Man: Across the Spider-Verse — you might enjoy it', isRead: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
]

const allNotifications = [...mockNotifications, ...extraNotifications]

const notificationsService = {
  getAll: async (params?: { page?: number; pageSize?: number; unreadOnly?: boolean }): Promise<PaginatedResponse<Notification>> => {
    await delay()
    const items = params?.unreadOnly ? allNotifications.filter(n => !n.isRead) : allNotifications
    const page = params?.page || 1
    const size = params?.pageSize || 20
    return {
      data: items.slice((page - 1) * size, page * size),
      page, pageSize: size, total: items.length,
      totalPages: Math.ceil(items.length / size),
    }
  },

  getUnreadCount: async (): Promise<number> => {
    await delay(100)
    return allNotifications.filter(n => !n.isRead).length
  },

  markRead: async (_id: string): Promise<void> => { await delay(200) },
  markAllRead: async (): Promise<void> => { await delay(300) },
  delete: async (_id: string): Promise<void> => { await delay(200) },
}

export default notificationsService

import type { ChatMessage, PaginatedResponse } from '../models'
import { mockChatMessages, mockUsers } from '../lib/mockData'

function delay(ms = 300) { return new Promise(r => setTimeout(r, ms)) }

const chatService = {
  getMessages: async (movieId: string, params?: { page?: number; pageSize?: number }): Promise<PaginatedResponse<ChatMessage>> => {
    await delay()
    const page = params?.page || 1
    const size = params?.pageSize || 30
    const all = mockChatMessages.filter(m => m.movieId === movieId)
    return { data: all, page, pageSize: size, total: all.length, totalPages: Math.ceil(all.length / size) }
  },

  sendMessage: async (movieId: string, content: string, _imageUrl?: string): Promise<ChatMessage> => {
    await delay(300)
    return {
      id: `msg${Date.now()}`,
      movieId,
      userId: 'u1',
      user: mockUsers[0],
      content,
      imageUrl: null,
      createdAt: new Date().toISOString(),
      isOwn: true,
    }
  },

  deleteMessage: async (_messageId: string): Promise<void> => { await delay(200) },

  getOnlineCount: async (_movieId: string): Promise<number> => {
    await delay(100)
    return Math.floor(Math.random() * 30) + 5
  },
}

export default chatService

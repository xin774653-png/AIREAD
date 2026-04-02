import { apiClient } from '@/api/client'
import type { User } from '@/features/users/types/user'

interface SessionResponse {
  user: User
}

export const authClientService = {
  async login(username: string, password: string): Promise<User> {
    const response = await apiClient.post<SessionResponse>('/auth/login', { username, password })
    return response.data.user
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout')
  },

  async refresh(): Promise<void> {
    await apiClient.post('/auth/refresh')
  },

  async getSessionUser(): Promise<User> {
    const response = await apiClient.get<SessionResponse>('/auth/session')
    return response.data.user
  },
}


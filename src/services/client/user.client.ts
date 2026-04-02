import { apiClient } from '@/api/client'
import type { User } from '@/features/users/types/user'

export const userClientService = {
  async getUserList(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users')
    return response.data
  },

  async getUserById(id: number): Promise<User | null> {
    const users = await userClientService.getUserList()
    return users.find((user) => user.id === id) ?? null
  },
}


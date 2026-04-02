export type UserRole = 'admin' | 'user'
export type UserStatus = 'active' | 'inactive'

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: UserRole
  status: UserStatus
}


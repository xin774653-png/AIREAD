export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user'
  status: 'active' | 'inactive'
}

export const userService = {
  /** 获取用户列表 */
  async fetchUsers(): Promise<User[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, name: '小疯yu', email: 'xfy@example.com', role: 'admin', status: 'active' },
          { id: 2, name: 'Gemini CLI', email: 'bot@google.com', role: 'user', status: 'active' },
          { id: 3, name: '张三', email: 'zhangsan@example.com', role: 'user', status: 'inactive' },
          { id: 4, name: '李四', email: 'lisi@example.com', role: 'user', status: 'active' },
        ])
      }, 800)
    })
  },

  /** 获取单个用户详情 */
  async getUserById(id: number): Promise<User | null> {
    const users = await this.fetchUsers()
    return users.find((u) => u.id === id) || null
  },
}

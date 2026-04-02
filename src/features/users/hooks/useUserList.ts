'use client'

import { useState, useEffect, useCallback } from 'react'
import type { User } from '@/features/users/types/user'
import { userClientService } from '@/services/client/user.client'

export function useUserList() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await userClientService.getUserList()
      setUsers(data)
    } catch (err) {
      setError('获取用户列表失败，请稍后重试')
      console.error('Failed to fetch users:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  return {
    users,
    loading,
    error,
    refresh: loadData,
  }
}

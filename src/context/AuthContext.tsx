import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { User } from '../services/userService'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthContextType extends AuthState {
  login: (user: User, token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  })

  // 1. 初始化鉴权状态：从存储中读取
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    const userInfo = localStorage.getItem('user_info')

    if (token && userInfo) {
      try {
        const user = JSON.parse(userInfo)
        setState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        })
      } catch (e) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user_info')
        setState((s) => ({ ...s, isLoading: false }))
      }
    } else {
      setState((s) => ({ ...s, isLoading: false }))
    }
  }, [])

  // 2. 登录操作
  const login = (user: User, token: string) => {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('user_info', JSON.stringify(user))
    setState({
      user,
      token,
      isAuthenticated: true,
      isLoading: false,
    })
  }

  // 3. 登出操作
  const logout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_info')
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// 4. 自定义 Hook 方便调用
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  // 1. 如果还在加载（比如正在从 localStorage 初始化），显示加载状态
  if (isLoading) {
    return <div className="loading-overlay">正在验证身份...</div>
  }

  // 2. 如果未登录，重定向到登录页，并带上当前路径
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // 3. 验证通过，渲染子组件
  return <>{children}</>
}

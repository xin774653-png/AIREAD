import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../../components/common/Button/Button'
import { usePageTitle } from '../../hooks/usePageTitle'
import './LoginPage.css'

const LoginPage: React.FC = () => {
  usePageTitle('登录 - React Demo')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const usernameRef = useRef<HTMLInputElement>(null)

  // 1. 获取登录后需要跳回的路径
  const from = location.state?.from?.pathname || '/'

  // 如果页面出现错误，自动聚焦回用户名
  useEffect(() => {
    if (error && usernameRef.current) {
      usernameRef.current.focus()
    }
  }, [error])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError('请输入用户名和密码')
      return
    }
    
    setIsLoading(true)
    setError(null)

    // 2. 模拟真实体验的登录逻辑
    setTimeout(() => {
      if (username === 'admin' && password === '123456') {
        const mockUser = {
          id: 1,
          name: '小疯yu',
          email: 'xfy@example.com',
          role: 'admin' as const,
          status: 'active' as const,
        }
        const mockToken = 'mock_jwt_token_123456'
        
        login(mockUser, mockToken)
        navigate(from, { replace: true })
      } else {
        setError('用户名或密码错误 (试一下 admin / 123456)')
      }
      setIsLoading(false)
    }, 800)
  }

  return (
    <div className="login-container">
      {/* 高级质感动态背景装饰 */}
      <div className="bg-blob bg-blob--1" aria-hidden="true"></div>
      <div className="bg-blob bg-blob--2" aria-hidden="true"></div>
      <div className="bg-blob bg-blob--3" aria-hidden="true"></div>

      <div className="login-card">
        <header className="login-header">
          <div className="login-logo" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <h1 className="login-title">欢迎回来</h1>
          <p className="login-subtitle">很高兴再次见到您，请登录您的账户</p>
        </header>

        {error && (
          <div className="login-error" role="alert" aria-live="assertive">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="form-group">
            <label htmlFor="username">用户名</label>
            <div className="input-wrapper">
              <span className="input-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </span>
              <input
                id="username"
                ref={usernameRef}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="输入用户名"
                required
                autoFocus
                autoComplete="username"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">密码</label>
            <div className="input-wrapper">
              <span className="input-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="输入密码"
                required
                autoComplete="current-password"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-label" htmlFor="remember_me">
              <input type="checkbox" id="remember_me" disabled={isLoading} /> 
              <span>记住我</span>
            </label>
            <a href="#" className="forgot-link" onClick={(e) => { e.preventDefault(); setError('演示模式不支持找回密码') }}>
              忘记密码？
            </a>
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="login-submit"
            aria-busy={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="2" x2="12" y2="6"></line>
                  <line x1="12" y1="18" x2="12" y2="22"></line>
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                  <line x1="2" y1="12" x2="6" y2="12"></line>
                  <line x1="18" y1="12" x2="22" y2="12"></line>
                  <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                  <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                </svg>
                正在登录...
              </>
            ) : (
              '立即登录'
            )}
          </Button>
        </form>

        <footer className="login-footer">
          <p>演示账号: <strong>admin</strong></p>
          <p>密码: <strong>123456</strong></p>
        </footer>
      </div>
    </div>
  )
}

export default LoginPage

import React from 'react'
import { useUserList } from '../../hooks/useUserList'
import { usePageTitle } from '../../hooks/usePageTitle'
import { Button } from '../../components/common/Button/Button'
import './UserPage.css'

const UserPage: React.FC = () => {
  usePageTitle('用户管理 - React Demo')
  const { users, loading, error, refresh } = useUserList()

  if (loading) {
    return (
      <div className="user-page--loading">
        <div className="skeleton-list">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-item" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="user-page--error">
        <p className="error-message">{error}</p>
        <Button onClick={refresh} variant="primary">
          重试
        </Button>
      </div>
    )
  }

  return (
    <div className="user-page">
      <header className="user-page__header">
        <div>
          <h1 className="user-page__title">用户管理</h1>
          <p className="user-page__subtitle">查看和管理系统内的所有用户信息</p>
        </div>
        <Button onClick={refresh} variant="outline" loading={loading}>
          刷新数据
        </Button>
      </header>

      {users.length === 0 ? (
        <div className="user-page--empty">暂无用户数据</div>
      ) : (
        <div className="user-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-card__info">
                <h3 className="user-card__name">{user.name}</h3>
                <p className="user-card__email">{user.email}</p>
              </div>
              <div className="user-card__footer">
                <span className={`badge badge--${user.role}`}>{user.role}</span>
                <span className={`status-dot status-dot--${user.status}`} title={user.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UserPage

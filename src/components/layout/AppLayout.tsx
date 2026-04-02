import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { classNames } from '../../utils/classNames'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../common/Button/Button'
import './AppLayout.css'

const navItems = [
  { to: '/', label: '首页', end: true },
  { to: '/users', label: '用户管理' },
  { to: '/about', label: '关于' },
]

function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">React Demo</div>
        <nav className="nav-menu" aria-label="主导航">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => classNames('nav-link', isActive && 'nav-link--active')}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="user-actions">
          {isAuthenticated ? (
            <div className="user-profile">
              <span className="user-name">你好, {user?.name}</span>
              <Button variant="outline" onClick={handleLogout}>退出</Button>
            </div>
          ) : (
            <Button variant="primary" onClick={() => navigate('/login')}>登录</Button>
          )}
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout

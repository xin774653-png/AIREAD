import { Link } from 'react-router-dom'
import { usePageTitle } from '../../hooks/usePageTitle'

function NotFoundPage() {
  usePageTitle('404 - React Demo')

  return (
    <section>
      <h1 className="page-title">404</h1>
      <p className="page-desc">
        页面不存在，请返回 <Link to="/">首页</Link>。
      </p>
    </section>
  )
}

export default NotFoundPage

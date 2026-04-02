import { useMemo } from 'react'
import { usePageTitle } from '../../hooks/usePageTitle'
import { getAppMeta } from '../../services/appMetaService'

function HomePage() {
  const appMeta = useMemo(() => getAppMeta(), [])
  usePageTitle('首页 - React Demo')

  return (
    <section>
      <h1 className="page-title">首页</h1>
      <p className="page-desc">
        当前项目名称为 {appMeta.projectName}，基础技术栈为 {appMeta.techStack.join(' + ')}。
      </p>
    </section>
  )
}

export default HomePage

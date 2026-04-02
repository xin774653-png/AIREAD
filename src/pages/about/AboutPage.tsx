import { usePageTitle } from '../../hooks/usePageTitle'

function AboutPage() {
  usePageTitle('关于 - React Demo')

  return (
    <section>
      <h1 className="page-title">关于</h1>
      <p className="page-desc">
        项目已完成基础分层结构，你可以继续扩展组件库、业务模块和接口调用逻辑。
      </p>
    </section>
  )
}

export default AboutPage

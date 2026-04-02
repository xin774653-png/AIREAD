import Link from 'next/link'

function NotFoundView() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-medium text-slate-500">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">页面不存在</h1>
      <p className="mt-3 text-sm text-slate-600">请检查地址是否正确，或返回首页继续操作。</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-9 items-center rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800"
      >
        返回首页
      </Link>
    </section>
  )
}

export default NotFoundView

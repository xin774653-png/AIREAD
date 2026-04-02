import { Suspense } from 'react'
import LoginView from '@/features/auth/views/LoginView'

export default function LoginRoutePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
          正在加载登录页...
        </div>
      }
    >
      <LoginView />
    </Suspense>
  )
}

'use client'

import { type FormEvent, useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AlertCircle, Lock, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/useAuth'

function LoginView() {
  const { login } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const usernameRef = useRef<HTMLInputElement>(null)
  const from = searchParams?.get('from') || '/'

  useEffect(() => {
    if (error) {
      usernameRef.current?.focus()
    }
  }, [error])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!username.trim() || !password.trim()) {
      setError('请输入用户名和密码')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      await login(username, password)
      router.replace(from)
    } catch (submissionError) {
      const message =
        submissionError instanceof Error ? submissionError.message : '登录失败，请稍后重试'
      setError(message)
      usernameRef.current?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8">
      <div className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <Card className="relative z-10 w-full max-w-md border-white/10 bg-slate-900/85 text-slate-100 shadow-2xl">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl tracking-tight">后台登录</CardTitle>
          <CardDescription className="text-slate-300">
            请输入账号信息进入管理系统
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            {error ? (
              <div
                className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200"
                role="alert"
              >
                <AlertCircle className="size-4" />
                <span>{error}</span>
              </div>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="username" className="text-slate-200">
                用户名
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="username"
                  ref={usernameRef}
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="请输入用户名"
                  autoComplete="username"
                  disabled={isLoading}
                  className="h-10 border-slate-700 bg-slate-900 pl-9 text-slate-100"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-slate-200">
                密码
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="请输入密码"
                  autoComplete="current-password"
                  disabled={isLoading}
                  className="h-10 border-slate-700 bg-slate-900 pl-9 text-slate-100"
                />
              </div>
            </div>

            <Button type="submit" className="h-10 w-full" disabled={isLoading}>
              {isLoading ? '登录中...' : '登录'}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center text-xs text-slate-300">
          演示账号：admin / 123456（由 `/api/auth/login` 校验）
        </CardFooter>
      </Card>
    </div>
  )
}

export default LoginView

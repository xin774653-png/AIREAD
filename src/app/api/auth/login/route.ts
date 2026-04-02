import { NextResponse } from 'next/server'
import { setAuthCookies } from '@/features/auth/server/cookies'
import { authenticateByPassword } from '@/services/server/auth.service'

interface LoginRequestBody {
  username?: string
  password?: string
}

export async function POST(request: Request) {
  let body: LoginRequestBody

  try {
    body = (await request.json()) as LoginRequestBody
  } catch {
    return NextResponse.json({ message: '请求参数格式不正确' }, { status: 400 })
  }

  const username = body.username?.trim()
  const password = body.password?.trim()

  if (!username || !password) {
    return NextResponse.json({ message: '请输入用户名和密码' }, { status: 400 })
  }

  const authResult = await authenticateByPassword(username, password)
  if (!authResult) {
    return NextResponse.json({ message: '用户名或密码错误' }, { status: 401 })
  }

  const response = NextResponse.json({
    user: authResult.user,
    accessExpiresAt: authResult.accessExpiresAt,
  })

  setAuthCookies(response, {
    accessToken: authResult.accessToken,
    refreshToken: authResult.refreshToken,
  })

  return response
}

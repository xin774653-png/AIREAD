import { NextResponse } from 'next/server'
import { AUTH_COOKIE_NAMES } from '@/features/auth/constants'
import { getCookieValue } from '@/features/auth/server/cookieValue'
import { clearAuthCookies, setAuthCookies } from '@/features/auth/server/cookies'
import { verifyRefreshToken } from '@/features/auth/server/tokens'
import { refreshByPayload } from '@/services/server/auth.service'

export async function POST(request: Request) {
  const cookieStore = request.headers.get('cookie') ?? ''
  const refreshToken = getCookieValue(cookieStore, AUTH_COOKIE_NAMES.refreshToken)
  const refreshResult = verifyRefreshToken(refreshToken)

  if (!refreshResult.ok) {
    const unauthorizedResponse = NextResponse.json({ message: '登录状态已过期' }, { status: 401 })
    clearAuthCookies(unauthorizedResponse)
    return unauthorizedResponse
  }

  const authResult = await refreshByPayload(refreshResult.payload)
  if (!authResult) {
    const unauthorizedResponse = NextResponse.json({ message: '用户不存在或已被禁用' }, { status: 401 })
    clearAuthCookies(unauthorizedResponse)
    return unauthorizedResponse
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

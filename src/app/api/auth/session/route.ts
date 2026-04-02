import { NextResponse } from 'next/server'
import { AUTH_COOKIE_NAMES } from '@/features/auth/constants'
import { getCookieValue } from '@/features/auth/server/cookieValue'
import { clearAuthCookies, setAuthCookies } from '@/features/auth/server/cookies'
import { verifyAccessToken, verifyRefreshToken } from '@/features/auth/server/tokens'
import { getSessionUserByAccessPayload, refreshByPayload } from '@/services/server/auth.service'
import { revokeExpiredSessions } from '@/services/server/session.service'

export async function GET(request: Request) {
  await revokeExpiredSessions()

  const cookieStore = request.headers.get('cookie') ?? ''
  const accessToken = getCookieValue(cookieStore, AUTH_COOKIE_NAMES.accessToken)
  const accessResult = verifyAccessToken(accessToken)

  if (accessResult.ok) {
    const user = await getSessionUserByAccessPayload(accessResult.payload)
    if (!user) {
      const unauthorizedResponse = NextResponse.json({ message: '未登录' }, { status: 401 })
      clearAuthCookies(unauthorizedResponse)
      return unauthorizedResponse
    }

    return NextResponse.json({ user })
  }

  const refreshToken = getCookieValue(cookieStore, AUTH_COOKIE_NAMES.refreshToken)
  const refreshResult = verifyRefreshToken(refreshToken)

  if (!refreshResult.ok) {
    const unauthorizedResponse = NextResponse.json({ message: '未登录' }, { status: 401 })
    clearAuthCookies(unauthorizedResponse)
    return unauthorizedResponse
  }

  const authResult = await refreshByPayload(refreshResult.payload)
  if (!authResult) {
    const unauthorizedResponse = NextResponse.json({ message: '未登录' }, { status: 401 })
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

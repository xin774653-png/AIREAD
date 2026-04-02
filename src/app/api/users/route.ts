import { NextResponse } from 'next/server'
import { AUTH_COOKIE_NAMES } from '@/features/auth/constants'
import { getCookieValue } from '@/features/auth/server/cookieValue'
import { verifyAccessToken, verifyRefreshToken } from '@/features/auth/server/tokens'
import { getRefreshSessionById, revokeExpiredSessions } from '@/services/server/session.service'
import { getUserList } from '@/services/server/user.service'

export async function GET(request: Request) {
  await revokeExpiredSessions()

  const cookieStore = request.headers.get('cookie') ?? ''
  const accessToken = getCookieValue(cookieStore, AUTH_COOKIE_NAMES.accessToken)
  const accessResult = verifyAccessToken(accessToken)

  if (accessResult.ok) {
    const users = await getUserList()
    return NextResponse.json(users)
  }

  const refreshToken = getCookieValue(cookieStore, AUTH_COOKIE_NAMES.refreshToken)
  const refreshResult = verifyRefreshToken(refreshToken)

  if (accessResult.reason === 'expired' && refreshResult.ok) {
    const refreshSession = await getRefreshSessionById(refreshResult.payload.sid)
    if (refreshSession && refreshSession.expiresAt.getTime() > Date.now()) {
      return NextResponse.json(
        { code: 'TOKEN_EXPIRED', message: '访问令牌已过期，请刷新后重试' },
        { status: 401 }
      )
    }
  }

  return NextResponse.json({ code: 'UNAUTHORIZED', message: '未授权访问' }, { status: 401 })
}

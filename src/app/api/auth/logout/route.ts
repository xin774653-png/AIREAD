import { NextResponse } from 'next/server'
import { AUTH_COOKIE_NAMES } from '@/features/auth/constants'
import { getCookieValue } from '@/features/auth/server/cookieValue'
import { clearAuthCookies } from '@/features/auth/server/cookies'
import { verifyRefreshToken } from '@/features/auth/server/tokens'
import { logoutByPayload } from '@/services/server/auth.service'

export async function POST(request: Request) {
  const cookieStore = request.headers.get('cookie') ?? ''
  const refreshToken = getCookieValue(cookieStore, AUTH_COOKIE_NAMES.refreshToken)
  const refreshResult = verifyRefreshToken(refreshToken)

  if (refreshResult.ok) {
    await logoutByPayload(refreshResult.payload)
  }

  const response = NextResponse.json({ success: true })
  clearAuthCookies(response)
  return response
}

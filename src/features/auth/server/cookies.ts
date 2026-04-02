import { NextResponse } from 'next/server'
import {
  ACCESS_TOKEN_TTL_SECONDS,
  AUTH_COOKIE_NAMES,
  REFRESH_TOKEN_TTL_SECONDS,
} from '@/features/auth/constants'

const sharedCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
}

interface TokenCookieValue {
  accessToken: string
  refreshToken: string
}

export function setAuthCookies(response: NextResponse, tokenValue: TokenCookieValue): void {
  response.cookies.set(AUTH_COOKIE_NAMES.accessToken, tokenValue.accessToken, {
    ...sharedCookieOptions,
    maxAge: ACCESS_TOKEN_TTL_SECONDS,
  })

  response.cookies.set(AUTH_COOKIE_NAMES.refreshToken, tokenValue.refreshToken, {
    ...sharedCookieOptions,
    maxAge: REFRESH_TOKEN_TTL_SECONDS,
  })
}

export function clearAuthCookies(response: NextResponse): void {
  response.cookies.set(AUTH_COOKIE_NAMES.accessToken, '', {
    ...sharedCookieOptions,
    maxAge: 0,
  })
  response.cookies.set(AUTH_COOKIE_NAMES.refreshToken, '', {
    ...sharedCookieOptions,
    maxAge: 0,
  })
}


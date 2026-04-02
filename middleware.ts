import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { AUTH_COOKIE_NAMES } from '@/features/auth/constants'

const PUBLIC_PATHS = new Set(['/login'])

function decodeBase64Url(value: string): string {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=')
  return atob(padded)
}

function isTokenUsable(rawToken: string | undefined): boolean {
  if (!rawToken) {
    return false
  }

  const [encodedPayload] = rawToken.split('.')
  if (!encodedPayload) {
    return false
  }

  try {
    const payload = JSON.parse(decodeBase64Url(encodedPayload)) as { exp?: number }
    return typeof payload.exp === 'number' && payload.exp > Date.now() / 1000
  } catch {
    return false
  }
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const accessToken = request.cookies.get(AUTH_COOKIE_NAMES.accessToken)?.value
  const refreshToken = request.cookies.get(AUTH_COOKIE_NAMES.refreshToken)?.value

  const hasActiveAccessToken = isTokenUsable(accessToken)
  const hasActiveRefreshToken = isTokenUsable(refreshToken)
  const isAuthenticated = hasActiveAccessToken || hasActiveRefreshToken
  const isPublicPath = PUBLIC_PATHS.has(pathname)

  if (isPublicPath && isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (!isPublicPath && !isAuthenticated) {
    const redirectTarget = `${pathname}${search}`
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', redirectTarget)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}


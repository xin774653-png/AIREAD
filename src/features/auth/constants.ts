export const AUTH_COOKIE_NAMES = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
} as const

export const ACCESS_TOKEN_TTL_SECONDS = 60 * 15
export const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7

